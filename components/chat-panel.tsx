"use client";

import { Bot, LoaderCircle, RotateCcw, Send, Shuffle } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { SPOTLIGHT_EVENT } from "@/components/ProjectActions";
import starterPool from "@/data/starter-questions.json";

type Msg = { role: "user" | "assistant"; content: string };

const MAX_CHARS = 500; // matches the API's per-message cap
const MAX_HISTORY = 12; // matches the API's conversation cap
const SPOTLIGHT_MS = 1800;

/**
 * Starter questions: 4 categories, one chip per category. Short labels on the
 * buttons; clicking sends the full question.
 */
type Starter = { label: string; prompt: string };
const STARTER_POOL: { category: string; items: Starter[] }[] = starterPool;
/** Deterministic first pick so server and client render the same chips. */
const DEFAULT_PICK = STARTER_POOL.map(() => 0);

/** One random question per category, changing every category that can change. */
function pickStarters(prev?: number[]): number[] {
  return STARTER_POOL.map(({ items }, i) => {
    if (items.length < 2) return 0;
    let n = Math.floor(Math.random() * items.length);
    if (prev && n === prev[i]) n = (n + 1 + Math.floor(Math.random() * (items.length - 1))) % items.length;
    return n;
  });
}

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi! I'm Gunu Kim's AI Portfolio Assistant. Ask me about his experience, AI workflow projects (Statement Lens, PO Lens, Page2Sheet, Paradox Maker), or leadership principles. All responses are synthesized and trimmed by AI directly from Gunu's manually documented concepts, philosophy, values, and verified background—not generic AI-generated answers.",
};

/** Minimal, safe inline formatting: **bold**, `code`, and bare https links. */
function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i} className="font-semibold text-black">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const inner = part.slice(1, -1);
      // The model sometimes wraps URLs in backticks; keep them clickable.
      if (/^https?:\/\/\S+$/.test(inner)) return renderLink(inner, i);
      return (
        <code key={i} className="rounded border border-neutral-300 bg-stone-100 px-1 font-mono text-xs text-black">
          {inner}
        </code>
      );
    }
    if (/^https?:\/\//.test(part)) return renderLink(part, i);
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** External link for an http(s) URL; trailing punctuation stays outside the link. */
function renderLink(raw: string, key: number): ReactNode {
  const url = raw.replace(/[.,;:]+$/, "");
  const trail = raw.slice(url.length);
  return (
    <Fragment key={key}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all font-medium text-amber-900 underline underline-offset-2 hover:text-black"
      >
        {url}
      </a>
      {trail}
    </Fragment>
  );
}

function Formatted({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => {
        const bullet = line.match(/^\s*[-*•]\s+(.*)$/);
        const heading = line.match(/^#{1,6}\s+(.*)$/);
        if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) return <hr key={i} className="my-2 border-neutral-300" />;
        if (bullet) {
          return (
            <div key={i} className="flex gap-2 pl-1">
              <span aria-hidden className="text-accent">•</span>
              <span>{renderInline(bullet[1])}</span>
            </div>
          );
        }
        if (heading) return <p key={i} className="font-semibold">{renderInline(heading[1])}</p>;
        if (!line.trim()) return <div key={i} className="h-2" />;
        return <p key={i}>{renderInline(line)}</p>;
      })}
    </>
  );
}

/** Always-open AI assistant panel. Fills its container's height. */
export default function ChatPanel({ className = "" }: { className?: string }) {
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [spotlight, setSpotlight] = useState(false);
  const [starterPick, setStarterPick] = useState<number[]>(DEFAULT_PICK);
  const starters = STARTER_POOL.map(({ category, items }, i) => ({ category, ...items[starterPick[i]] }));

  // Shuffle after mount only, so the server-rendered HTML always matches the first client render.
  useEffect(() => {
    setStarterPick(pickStarters()); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // "Try in Sidebar →": bring the panel into view, focus the input, and spotlight it briefly.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    function onSpotlight() {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
      inputRef.current?.focus({ preventScroll: true });
      setSpotlight(true);
      clearTimeout(timer);
      timer = setTimeout(() => setSpotlight(false), SPOTLIGHT_MS);
    }
    window.addEventListener(SPOTLIGHT_EVENT, onSpotlight);
    return () => {
      window.removeEventListener(SPOTLIGHT_EVENT, onSpotlight);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages, error]);

  async function send(text: string) {
    const content = text.trim().slice(0, MAX_CHARS);
    if (!content || loading) return;

    setError(null);
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setLoading(true);

    // Send history without the static greeting, capped to the server limit.
    const payload = next
      .filter((m) => m !== GREETING)
      .slice(-MAX_HISTORY)
      .map((m) => (m.role === "assistant" ? { ...m, content: m.content.slice(0, 4000) } : m));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payload }),
      });

      if (!res.ok || !res.body) {
        let msg = "Something went wrong. Please try again.";
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) msg = data.error;
        } catch {}
        if (res.status === 429) {
          const wait = res.headers.get("Retry-After");
          msg = `You're sending messages quickly — please wait${wait ? ` ${wait}s` : " a moment"} and try again.`;
        }
        throw new Error(msg);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: acc }]);
      }
      if (!acc.trim()) throw new Error("The assistant returned an empty response. Please try again.");
    } catch (err) {
      setMessages(next);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setMessages([GREETING]);
    setError(null);
    setInput("");
  }

  return (
    <section
      ref={panelRef}
      id="assistant"
      data-spotlight={spotlight || undefined}
      aria-label="Gunu Kim AI portfolio assistant"
      className={`flex min-h-0 scroll-mt-32 scroll-mb-6 md:scroll-mt-20 flex-col overflow-hidden rounded-2xl border border-neutral-300 bg-card transition-all duration-300 ${
        spotlight ? "shadow-[0_0_30px_rgba(245,158,11,0.45)] ring-4 ring-amber-500" : "shadow-sm"
      } ${className}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-neutral-300 px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-full border border-neutral-300 bg-amber-100 text-black">
          <Bot className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-sm font-semibold text-neutral-950">
            AI Portfolio Assistant
            <span className="inline-flex items-center gap-1 rounded-full border border-neutral-300 bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-black">
              <span className="size-1.5 rounded-full bg-emerald-600" /> Online
            </span>
          </p>
          <p className="truncate text-xs text-neutral-800">Grounded in Gunu Kim&apos;s resume &amp; projects</p>
        </div>
        {messages.length > 1 && (
          <button
            type="button"
            onClick={reset}
            disabled={loading}
            aria-label="Start a new conversation"
            title="New conversation"
            className="rounded-lg border border-transparent p-2 text-black hover:border-neutral-300 hover:bg-stone-100 disabled:cursor-not-allowed"
          >
            <RotateCcw className="size-4" />
          </button>
        )}
      </div>

      {/* Scrollable history */}
      <div
        ref={scrollRef}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm"
        aria-live="polite"
      >
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className={`max-w-[88%] space-y-1 rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                m.role === "user"
                  ? "rounded-br-md border border-neutral-300 bg-amber-50/70 text-black"
                  : "rounded-bl-md border border-neutral-300 bg-white text-neutral-950"
              }`}
            >
              {m.content ? (
                m.role === "user" ? (
                  <p className="whitespace-pre-wrap">{m.content}</p>
                ) : (
                  <Formatted text={m.content} />
                )
              ) : (
                <LoaderCircle className="size-4 animate-spin text-accent" aria-label="Thinking" />
              )}
            </div>
          </div>
        ))}

        {error && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-medium text-red-950">
            {error}
          </p>
        )}
      </div>

      {/* Spotlight banner: shown only during the "Try in Sidebar" spotlight, then fades out */}
      <div
        aria-hidden={!spotlight}
        className={`grid shrink-0 transition-all duration-300 ease-out ${
          spotlight ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t border-amber-600 bg-neutral-950 px-4 py-2 text-center text-xs font-semibold text-white">
            Ready — type a question or click a starter prompt below
          </p>
        </div>
      </div>

      {/* Starter prompts: one per category, always visible, pinned above the input */}
      <div className="shrink-0 border-t border-neutral-300 bg-background px-4 pt-1.5 pb-2.5">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-neutral-800">Suggested questions</span>
          <button
            type="button"
            onClick={() => setStarterPick((prev) => pickStarters(prev))}
            aria-label="Shuffle suggested questions"
            title="Shuffle questions"
            className="inline-flex min-h-6 items-center gap-1 rounded-md px-1.5 text-[11px] font-semibold text-black hover:bg-stone-100"
          >
            <Shuffle className="size-3.5" aria-hidden /> Shuffle
          </button>
        </div>
        <div role="group" aria-label="Suggested questions" className="grid grid-cols-2 gap-2">
          {starters.map((s) => (
            <button
              key={s.category}
              type="button"
              title={s.prompt}
              onClick={() => send(s.prompt)}
              disabled={loading}
              className="min-w-0 rounded-lg border border-neutral-300 bg-white px-2.5 py-2 text-left text-xs leading-snug font-medium text-black transition hover:border-black hover:bg-stone-100 disabled:cursor-not-allowed disabled:bg-stone-100 disabled:hover:border-neutral-300"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pinned input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-end gap-2 border-t border-neutral-300 bg-card px-3 pt-3 pb-2"
      >
        <textarea
          ref={inputRef}
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={1}
          placeholder="Ask about experience, metrics, projects…"
          aria-label="Message"
          className={`max-h-32 min-h-10 flex-1 resize-none rounded-xl px-3 py-2 text-sm text-black placeholder:text-neutral-600 outline-none transition-all duration-300 ${
            spotlight
              ? "border-2 border-amber-600 bg-amber-50 ring-4 ring-amber-400/50"
              : "border border-neutral-300 bg-white focus:border-black focus:ring-2 focus:ring-amber-200"
          }`}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="inline-flex size-10 items-center justify-center rounded-xl bg-neutral-950 text-white shadow-sm hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-300 disabled:text-neutral-800"
        >
          {loading ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
        </button>
      </form>
      <p className="shrink-0 bg-card px-3 pb-2 text-[11px] leading-snug text-neutral-800">
        Please don&apos;t share personal or confidential information. Messages aren&apos;t stored by this site.
      </p>
    </section>
  );
}
