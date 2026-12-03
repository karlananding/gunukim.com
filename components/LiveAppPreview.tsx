"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  Lock,
  Mail,
  MonitorPlay,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";

const DESKTOP_W = 1280;
const DESKTOP_H = 800;
const LOAD_TIMEOUT_MS = 9_000;

type Mode = "embed" | "preview";
type Status = "idle" | "loading" | "loaded" | "blocked";

/* ------------------------------------------------------------------ */
/* Fallback UI mockups of each app's first page                        */
/* ------------------------------------------------------------------ */

function LaunchButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-3.5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-black"
    >
      Launch Live App <ArrowUpRight className="size-4" />
    </a>
  );
}

function Pill({ children, tone = "stone" }: { children: React.ReactNode; tone?: "stone" | "amber" | "emerald" }) {
  const bg = tone === "amber" ? "bg-amber-100" : tone === "emerald" ? "bg-emerald-100" : "bg-stone-100";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border border-neutral-300 ${bg} px-2 py-0.5 text-[11px] font-semibold text-black`}>
      {children}
    </span>
  );
}

function StatementLensMockup({ p }: { p: Project }) {
  const cats = [
    { label: "Dining", pct: 32, color: "#b45309" },
    { label: "Travel", pct: 24, color: "#0a0a0a" },
    { label: "Software", pct: 18, color: "#059669" },
    { label: "Other", pct: 26, color: "#d6d3d1" },
  ];
  let offset = 25;
  return (
    <div className="flex h-full flex-col gap-3 bg-[#faf9f6] p-4 text-black sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-sm font-bold">
          <ScanSearch className="size-4" /> Statement Lens
        </span>
        <Pill tone="emerald">
          <ShieldCheck className="size-3" /> Zero-storage
        </Pill>
      </div>
      <div>
        <p className="text-base font-bold leading-tight sm:text-lg">See where your money went.</p>
        <p className="mt-0.5 text-xs text-neutral-900">
          Analyze credit card statements with Gemini and get a standardized spending dashboard.
        </p>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
        <div className="col-span-2 flex flex-col items-center justify-center rounded-lg border border-neutral-300 bg-white p-2">
          <svg viewBox="0 0 42 42" className="size-16 sm:size-24 xl:size-32" aria-hidden>
            {cats.map((c) => {
              const el = (
                <circle
                  key={c.label}
                  cx="21" cy="21" r="15.9" fill="none"
                  stroke={c.color} strokeWidth="6"
                  strokeDasharray={`${c.pct} ${100 - c.pct}`}
                  strokeDashoffset={offset}
                />
              );
              offset -= c.pct;
              return el;
            })}
          </svg>
          <p className="mt-1 text-[10px] font-semibold">Spending by Category</p>
        </div>
        <div className="col-span-3 flex flex-col gap-1.5 rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
          <p className="flex items-center gap-1 font-semibold">
            <AlertTriangle className="size-3 text-amber-700" /> Flagged Transactions
          </p>
          <div className="flex items-center justify-between rounded border border-neutral-300 bg-amber-50 px-1.5 py-1">
            <span>High-value charge</span>
            <Pill tone="amber">$300+</Pill>
          </div>
          <div className="flex items-center justify-between rounded border border-neutral-300 bg-amber-50 px-1.5 py-1">
            <span>Same merchant &amp; amount</span>
            <Pill tone="amber">Duplicate</Pill>
          </div>
          <p className="mt-auto text-[10px] text-neutral-800">Illustrative sample layout</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <LaunchButton href={p.liveUrl} />
        <span className="inline-flex items-center gap-1 rounded-lg border border-neutral-400 bg-white px-2.5 py-1.5 text-xs font-semibold">
          <FileText className="size-3.5" /> Try Sample Statement
        </span>
        <span className="hidden items-center gap-1 rounded-lg border border-neutral-400 bg-white px-2.5 py-1.5 text-xs font-semibold sm:inline-flex">
          <Upload className="size-3.5" /> Upload PDF
        </span>
      </div>
    </div>
  );
}

function ParadoxMakerMockup({ p }: { p: Project }) {
  const cards = [
    { tag: "No Direct Match", tone: "emerald" as const },
    { tag: "No Direct Match", tone: "emerald" as const },
    { tag: "Direct / Similar Match", tone: "amber" as const },
  ];
  return (
    <div className="flex h-full flex-col gap-3 bg-[#faf9f6] p-4 text-black sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-sm font-bold">
          <Sparkles className="size-4" /> Paradox Maker
        </span>
        <Pill tone="amber">Search-grounded</Pill>
      </div>
      <div>
        <p className="text-2xl font-extrabold leading-none tracking-tight sm:text-3xl">Paradox Maker</p>
        <p className="mt-1 text-xs text-neutral-900">
          Collide any technology, theory, or industry with distant domains into 3 original paradoxes.
        </p>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-neutral-400 bg-white px-2.5 py-1.5 text-xs">
        <span className="flex-1 truncate text-neutral-800">Enter any technology, theory, or industry…</span>
        <span className="rounded-md bg-neutral-950 px-2 py-1 text-[11px] font-semibold text-white">Generate</span>
      </div>
      <div className="flex items-center gap-2 text-[11px] font-semibold">
        Creativity
        <span className="relative h-1.5 flex-1 rounded-full bg-stone-200">
          <span className="absolute inset-y-0 left-0 w-2/3 rounded-full bg-amber-600" />
          <span className="absolute top-1/2 left-2/3 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-black bg-white" />
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-2">
        {cards.map((c, i) => (
          <div key={i} className="flex flex-col gap-1 rounded-lg border border-neutral-300 bg-white p-2">
            <Pill tone={c.tone}>{c.tag}</Pill>
            <span className="mt-1 h-1.5 w-4/5 rounded bg-stone-200" />
            <span className="h-1.5 w-3/5 rounded bg-stone-200" />
          </div>
        ))}
      </div>
      <div>
        <LaunchButton href={p.liveUrl} />
      </div>
    </div>
  );
}

function POLensMockup({ p }: { p: Project }) {
  const rows = [
    { sku: "APX-WP-100BK", flags: [] as string[] },
    { sku: "DRV-IMP20V", flags: ["PRICE", "AMT"] },
    { sku: "GLV-NIT-L", flags: ["QTY", "AMT"] },
    { sku: "FUEL-FREIGHT", flags: ["UNORDERED"] },
  ];
  return (
    <div className="flex h-full flex-col gap-3 bg-[#faf9f6] p-4 text-black sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-sm font-bold">
          <ClipboardCheck className="size-4" /> PO Lens
        </span>
        <Pill tone="amber">
          <AlertTriangle className="size-3" /> Hold for Review
        </Pill>
      </div>
      <div>
        <p className="text-base font-bold leading-tight sm:text-lg">B2B Purchase Order &amp; Invoice Guard</p>
        <p className="mt-0.5 text-xs text-neutral-900">
          Cent-exact PO vs. invoice matching in your browser. No upload or API key needed.
        </p>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
        <div className="col-span-2 flex flex-col gap-2 rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
          <p className="font-semibold">Net Amount Variance</p>
          <p className="text-xl font-extrabold leading-none text-amber-800 sm:text-2xl">+$147.84</p>
          <p className="text-[10px] text-neutral-800">Invoice $4,313.95 − PO $4,166.11</p>
          <div className="mt-auto flex flex-wrap gap-1">
            <Pill tone="amber">3 Flagged</Pill>
            <Pill tone="emerald">4 Matched</Pill>
          </div>
        </div>
        <div className="col-span-3 flex flex-col gap-1.5 rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
          <p className="font-semibold">Line-Item Findings</p>
          {rows.map((r) => (
            <div
              key={r.sku}
              className={`flex items-center justify-between gap-1 rounded border border-neutral-300 px-1.5 py-1 ${
                r.flags.length ? "bg-amber-50" : "bg-white"
              }`}
            >
              <span className="truncate font-mono text-[10px]">{r.sku}</span>
              <span className="flex shrink-0 gap-1">
                {r.flags.length ? (
                  r.flags.map((f) => (
                    <Pill key={f} tone="amber">
                      {f}
                    </Pill>
                  ))
                ) : (
                  <Pill tone="emerald">Matched</Pill>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <LaunchButton href={p.liveUrl} />
        <span className="inline-flex items-center gap-1 rounded-lg border border-neutral-400 bg-white px-2.5 py-1.5 text-xs font-semibold">
          <Mail className="size-3.5" /> Vendor Dispute Email
        </span>
        <span className="hidden items-center gap-1 rounded-lg border border-neutral-400 bg-white px-2.5 py-1.5 text-xs font-semibold sm:inline-flex">
          <FileSpreadsheet className="size-3.5" /> CSV · XLSX
        </span>
      </div>
    </div>
  );
}

function GenericMockup({ p }: { p: Project }) {
  return (
    <div className="flex h-full flex-col justify-between gap-3 bg-[#faf9f6] p-5 text-black">
      <div>
        <p className="text-xl font-bold">{p.title}</p>
        <p className="mt-1 text-sm text-neutral-900">{p.tagline}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {p.techStack.map((t) => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>
      <div>
        <LaunchButton href={p.liveUrl} />
      </div>
    </div>
  );
}

function Mockup({ p }: { p: Project }) {
  if (p.id === "statement-lens") return <StatementLensMockup p={p} />;
  if (p.id === "paradox-maker") return <ParadoxMakerMockup p={p} />;
  if (p.id === "po-lens") return <POLensMockup p={p} />;
  return <GenericMockup p={p} />;
}

/* ------------------------------------------------------------------ */
/* Browser-framed preview                                              */
/* ------------------------------------------------------------------ */

export default function LiveAppPreview({
  project,
  embeddable = true,
}: {
  project: Project;
  /** Server-side header check result; false skips straight to the UI preview. */
  embeddable?: boolean;
}) {
  const host = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const [mode, setMode] = useState<Mode>(embeddable ? "embed" : "preview");
  const [status, setStatus] = useState<Status>(embeddable ? "idle" : "blocked");
  const [scale, setScale] = useState(0.42);
  const userChose = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // Scale the 1280×800 desktop viewport to the container width.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / DESKTOP_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Only mount the iframe once the card scrolls near view (and start the timeout then).
  useEffect(() => {
    if (mode !== "embed" || status !== "idle") return;
    const el = frameRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatus("loading");
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mode, status]);

  // Fall back to the UI preview if the embed doesn't load in time.
  useEffect(() => {
    if (status !== "loading") return;
    const t = setTimeout(() => {
      setStatus("blocked");
      if (!userChose.current) setMode("preview");
    }, LOAD_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [status]);

  function choose(next: Mode) {
    userChose.current = true;
    setMode(next);
    if (next === "embed" && status === "blocked" && embeddable) setStatus("loading");
  }

  const showIframe = embeddable && status !== "idle" && status !== "blocked";

  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-sm">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-neutral-300 bg-stone-100 px-2.5 py-2">
        <span className="hidden shrink-0 gap-1 sm:flex" aria-hidden>
          <span className="size-2.5 rounded-full border border-neutral-400 bg-white" />
          <span className="size-2.5 rounded-full border border-neutral-400 bg-white" />
          <span className="size-2.5 rounded-full border border-neutral-400 bg-white" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-2 py-1 font-mono text-[11px] text-black">
          <Lock className="size-3 shrink-0" aria-hidden />
          <span className="truncate">{host}</span>
        </span>
        <div
          role="tablist"
          aria-label={`${project.title} preview mode`}
          className="flex shrink-0 rounded-full border border-neutral-300 bg-white p-0.5 text-[11px] font-semibold"
        >
          {(["embed", "preview"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => choose(m)}
              className={`rounded-full px-2 py-0.5 ${mode === m ? "bg-neutral-950 text-white" : "text-black hover:bg-stone-100"}`}
            >
              {m === "embed" ? "Live Embed" : "UI Preview"}
            </button>
          ))}
        </div>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-0.5 rounded-md border border-neutral-400 bg-white px-2 py-0.5 text-[11px] font-semibold text-black hover:border-black md:inline-flex"
        >
          Open Full Screen <ArrowUpRight className="size-3" />
        </a>
      </div>

      {/* Viewport */}
      <div
        ref={frameRef}
        className={`relative w-full overflow-hidden bg-[#faf9f6] ${
          mode === "preview" ? "min-h-56 sm:aspect-[16/10]" : "aspect-[16/10]"
        }`}
      >
        {showIframe && (
          <div
            className={`absolute inset-0 ${mode === "embed" ? "" : "invisible"}`}
            aria-hidden={mode !== "embed"}
          >
            <iframe
              src={project.liveUrl}
              title={`${project.title} live landing page`}
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms"
              referrerPolicy="strict-origin-when-cross-origin"
              tabIndex={-1}
              onLoad={() => setStatus("loaded")}
              className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
              style={{ width: DESKTOP_W, height: DESKTOP_H, transform: `scale(${scale})` }}
            />
            {/* Click-through overlay: keeps page scroll smooth and opens the real app */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live app`}
              className="group absolute inset-0 flex items-end justify-end p-3"
            >
              <span className="inline-flex translate-y-1 items-center gap-1 rounded-lg bg-neutral-950 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                Launch Live App <ArrowUpRight className="size-3.5" />
              </span>
            </a>
          </div>
        )}

        {mode === "embed" && status !== "loaded" && status !== "blocked" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#faf9f6] text-sm font-medium text-black">
            <MonitorPlay className="size-6 animate-pulse text-amber-700" aria-hidden />
            Loading live preview of {host}…
          </div>
        )}

        {mode === "embed" && status === "blocked" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#faf9f6] p-4 text-center text-sm text-black">
            <p className="font-semibold">The live embed didn&apos;t load here.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <LaunchButton href={project.liveUrl} />
              <button
                type="button"
                onClick={() => choose("preview")}
                className="rounded-lg border border-neutral-400 bg-white px-3 py-2 text-sm font-semibold text-black hover:border-black"
              >
                Show UI Preview
              </button>
            </div>
          </div>
        )}

        {mode === "preview" && (
          <div className="relative sm:absolute sm:inset-0">
            <Mockup p={project} />
          </div>
        )}
      </div>
    </figure>
  );
}
