import { ThinkingLevel } from "@google/genai";
import { ipAddress } from "@vercel/functions";
import { z } from "zod";
import { GEMINI_MODEL, getGemini } from "@/lib/gemini";
import { getSystemInstruction } from "@/lib/grounding";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

// Abuse / token-cost caps (keep in sync with components/chat-panel.tsx).
const MAX_MESSAGES = 12;
const MAX_USER_CHARS = 500;
const MAX_ASSISTANT_CHARS = 4_000; // prior replies echoed back as history
const MAX_TOTAL_CHARS = 12_000;
/**
 * Hard ceiling on generated tokens per reply. Gemini counts thinking tokens
 * toward this cap and ignores a fixed thinking budget, so it must cover both:
 * measured replies use ~200–600 thinking + ~190–260 answer tokens (answers are
 * held to ~180 words by the system prompt). 1,200 leaves headroom while
 * bounding worst-case cost per request.
 */
const MAX_OUTPUT_TOKENS = 1_200;

/** Browser origins allowed to call this API in production. */
const ALLOWED_HOSTS = new Set(["gunukim.com", "www.gunukim.com"]);
/**
 * This project's own Vercel URLs only: gunukim-hub.vercel.app plus preview /
 * branch deployments like gunukim-hub-git-main-<team>.vercel.app or
 * gunukim-hub-<hash>-<team>.vercel.app. Single DNS label, so look-alikes such
 * as gunukim-hub.evil.vercel.app or other users' *.vercel.app sites are rejected.
 */
const VERCEL_PROJECT_HOST = /^gunukim-hub(?:-[a-z0-9-]+)?\.vercel\.app$/;
function isAllowedHost(host: string) {
  return ALLOWED_HOSTS.has(host) || VERCEL_PROJECT_HOST.test(host);
}

/**
 * Same-site guard: in production, reject requests whose Origin (or Referer
 * fallback) isn't gunukim.com or this project's Vercel URLs. Stops other websites from using
 * this endpoint from visitors' browsers. Non-browser clients can forge these
 * headers, so the IP rate limit remains the backstop.
 */
function isAllowedOrigin(request: Request): boolean {
  if (process.env.NODE_ENV !== "production") return true;
  const source = request.headers.get("origin") || request.headers.get("referer");
  if (!source) return false;
  try {
    const url = new URL(source);
    return url.protocol === "https:" && isAllowedHost(url.hostname);
  } catch {
    return false;
  }
}

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({ role: z.literal("user"), content: z.string().trim().min(1).max(MAX_USER_CHARS) }),
        z.object({ role: z.literal("assistant"), content: z.string().trim().min(1).max(MAX_ASSISTANT_CHARS) }),
      ]),
    )
    .min(1)
    .max(MAX_MESSAGES)
    .refine((msgs) => msgs[msgs.length - 1]?.role === "user", {
      message: "The last message must be from the user.",
    })
    .refine((msgs) => msgs.reduce((n, m) => n + m.content.length, 0) <= MAX_TOTAL_CHARS, {
      message: `Conversation exceeds ${MAX_TOTAL_CHARS} characters.`,
    }),
});

function getClientIp(request: Request): string {
  const ip = ipAddress(request);
  if (ip) return ip;
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || request.headers.get("x-real-ip") || "unknown";
}

function jsonError(status: number, error: string, headers: HeadersInit = {}) {
  return Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store", ...headers } },
  );
}

export async function POST(request: Request) {
  // 0. Origin allowlist (production only)
  if (!isAllowedOrigin(request)) {
    return jsonError(403, "Forbidden.");
  }

  // 1. Rate limit
  const rl = checkRateLimit(getClientIp(request));
  const rlHeaders = {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
  };
  if (!rl.allowed) {
    return jsonError(429, "Too many requests. Please wait a moment and try again.", {
      ...rlHeaders,
      "Retry-After": String(rl.retryAfter),
    });
  }

  // 2. Validate body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError(400, "Invalid JSON body.", rlHeaders);
  }
  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(400, parsed.error.issues[0]?.message ?? "Invalid request.", rlHeaders);
  }

  // 3. Call Gemini with grounded system instruction and stream the text back
  try {
    const ai = getGemini();
    const systemInstruction = await getSystemInstruction();
    const contents = parsed.data.messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const stream = await ai.models.generateContentStream({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction,
        // Low temperature keeps answers close to the grounding sources.
        temperature: 0.1,
        // Thinking tokens count toward maxOutputTokens; LOW keeps them bounded.
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        maxOutputTokens: MAX_OUTPUT_TOKENS,
      },
    });

    const encoder = new TextEncoder();
    const body = new ReadableStream<Uint8Array>({
      async start(controller) {
        let emitted = 0;
        let finishReason: string | undefined;
        let usage: unknown;
        try {
          for await (const chunk of stream) {
            const text = chunk.text;
            if (text) {
              emitted += text.length;
              controller.enqueue(encoder.encode(text));
            }
            finishReason = chunk.candidates?.[0]?.finishReason ?? finishReason;
            usage = chunk.usageMetadata ?? usage;
          }
          // Token usage per reply (no message content) for cost monitoring.
          const u = usage as { thoughtsTokenCount?: number; candidatesTokenCount?: number } | undefined;
          console.info("[chat] usage", { thoughts: u?.thoughtsTokenCount ?? 0, answer: u?.candidatesTokenCount ?? 0, finishReason });
          if (finishReason && finishReason !== "STOP") {
            console.warn("[chat] non-STOP finish", finishReason, JSON.stringify(usage));
          }
          if (emitted === 0) {
            controller.enqueue(
              encoder.encode("Sorry, I couldn't generate an answer to that. Could you rephrase your question?"),
            );
          }
        } catch (err) {
          console.error("[chat] stream error", err);
          controller.enqueue(encoder.encode("\n\n_(The response was interrupted. Please try again.)_"));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        ...rlHeaders,
      },
    });
  } catch (err) {
    console.error("[chat] request failed", err);
    const missingKey = err instanceof Error && err.message.includes("GEMINI_API_KEY");
    return jsonError(
      missingKey ? 503 : 502,
      missingKey
        ? "The assistant is not configured yet."
        : "The assistant is temporarily unavailable. Please try again shortly.",
      rlHeaders,
    );
  }
}
