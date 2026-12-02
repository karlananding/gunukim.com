import { ThinkingLevel } from "@google/genai";
import { ipAddress } from "@vercel/functions";
import { z } from "zod";
import { GEMINI_MODEL, getGemini } from "@/lib/gemini";
import { getSystemInstruction } from "@/lib/grounding";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 2_000;
const MAX_TOTAL_CHARS = 12_000;

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(MAX_MESSAGE_CHARS),
      }),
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
        temperature: 0.3,
        // Thinking tokens count toward maxOutputTokens, so keep thinking low
        // (fast, factual Q&A) and leave headroom for the visible answer.
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        maxOutputTokens: 4096,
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
