"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  ClipboardCheck,
  FileSpreadsheet,
  Lock,
  MonitorPlay,
  ScanSearch,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PREVIEW_FRAME_CLS } from "@/lib/preview";
import type { Project } from "@/lib/projects";

const DESKTOP_W = 1280;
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

function StatementLensMockup() {
  const cats = [
    { label: "Dining", pct: 32, color: "#b45309" },
    { label: "Travel", pct: 24, color: "#0a0a0a" },
    { label: "Software", pct: 18, color: "#059669" },
    { label: "Other", pct: 26, color: "#d6d3d1" },
  ];
  let offset = 25;
  return (
    <div className="flex h-full flex-col gap-2 bg-[#faf9f6] p-3 text-black sm:p-4">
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
      <div className="grid min-h-0 flex-1 grid-cols-5 grid-rows-[minmax(0,1fr)] gap-2">
        <div className="col-span-2 flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-lg border border-neutral-300 bg-white p-2">
          <svg viewBox="0 0 42 42" className="size-16 sm:size-20 xl:size-24" aria-hidden>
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
        <div className="col-span-3 flex min-h-0 flex-col gap-1 overflow-hidden rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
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
    </div>
  );
}

function ParadoxMakerMockup() {
  const cards = [
    { tag: "No Direct Match", tone: "emerald" as const },
    { tag: "No Direct Match", tone: "emerald" as const },
    { tag: "Direct / Similar Match", tone: "amber" as const },
  ];
  return (
    <div className="flex h-full flex-col gap-2 bg-[#faf9f6] p-3 text-black sm:p-4">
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
      <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-[minmax(0,1fr)] gap-2">
        {cards.map((c, i) => (
          <div key={i} className="flex min-h-0 flex-col gap-1 overflow-hidden rounded-lg border border-neutral-300 bg-white p-2">
            <Pill tone={c.tone}>{c.tag}</Pill>
            <span className="mt-1 h-1.5 w-4/5 rounded bg-stone-200" />
            <span className="h-1.5 w-3/5 rounded bg-stone-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

function POLensMockup() {
  const rows = [
    { sku: "DRV-IMP20V", flags: ["PRICE", "AMT"] as string[] },
    { sku: "GLV-NIT-L", flags: ["QTY", "AMT"] },
    { sku: "FUEL-FREIGHT", flags: ["UNORDERED"] },
  ];
  return (
    <div className="flex h-full flex-col gap-2 bg-[#faf9f6] p-3 text-black sm:p-4">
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
      <div className="grid min-h-0 flex-1 grid-cols-5 grid-rows-[minmax(0,1fr)] gap-2">
        <div className="col-span-2 flex min-h-0 flex-col gap-1.5 overflow-hidden rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
          <p className="font-semibold">Net Amount Variance</p>
          <p className="text-xl font-extrabold leading-none text-amber-800 sm:text-2xl">+$147.84</p>
          <p className="text-[10px] text-neutral-800">Invoice $4,313.95 − PO $4,166.11</p>
          <div className="mt-auto">
            <Pill tone="amber">3 of 7 lines flagged</Pill>
          </div>
        </div>
        <div className="col-span-3 flex min-h-0 flex-col gap-1 overflow-hidden rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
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
    </div>
  );
}

function Page2SheetMockup() {
  const fields = [
    { label: "Company Name", value: "Acme Textiles S.A." },
    { label: "Location", value: "Blvd. Industrial 1116, MX" },
    { label: "Contact Email", value: "sales@acme-textiles.example" },
  ];
  return (
    <div className="flex h-full flex-col gap-2 bg-[#faf9f6] p-3 text-black sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-sm font-bold">
          <FileSpreadsheet className="size-4" /> Page2Sheet
        </span>
        <Pill tone="amber">
          <UserCheck className="size-3" /> Human-in-the-Loop
        </Pill>
      </div>
      <div>
        <p className="text-base font-bold leading-tight sm:text-lg">Verified vendor intel, straight to Sheets</p>
        <p className="mt-0.5 text-xs text-neutral-900">
          Sitemap-first discovery, registry cross-grounding, and a source link for every field.
        </p>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-5 grid-rows-[minmax(0,1fr)] gap-2">
        <div className="col-span-3 flex min-h-0 flex-col gap-1 overflow-hidden rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
          <p className="font-semibold">Review before saving</p>
          {fields.map((f) => (
            <div key={f.label} className="rounded border border-neutral-300 px-1.5 py-1">
              <div className="flex items-center justify-between gap-1 text-[10px] font-semibold">
                <span className="truncate">{f.label}</span>
                <span className="shrink-0 text-amber-800">↗ Source</span>
              </div>
              <p className="truncate text-[10px] text-neutral-900">{f.value}</p>
            </div>
          ))}
        </div>
        <div className="col-span-2 flex min-h-0 flex-col gap-1.5 overflow-hidden rounded-lg border border-neutral-300 bg-white p-2 text-[11px]">
          <p className="font-semibold">Legitimacy</p>
          <div>
            <Pill tone="emerald">
              <ShieldCheck className="size-3" /> Verified
            </Pill>
          </div>
          <p className="text-[10px] text-neutral-800">Entity match: Exact</p>
          <p className="mt-auto text-[10px] text-neutral-800">Illustrative sample layout</p>
        </div>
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
    </div>
  );
}

/** Click-anywhere link over a preview (live embed or UI mockup): opens the live app. */
function OpenAppOverlay({ project }: { project: Project }) {
  return (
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
  );
}

function Mockup({ p }: { p: Project }) {
  if (p.id === "statement-lens") return <StatementLensMockup />;
  if (p.id === "paradox-maker") return <ParadoxMakerMockup />;
  if (p.id === "po-lens") return <POLensMockup />;
  if (p.id === "page2sheet") return <Page2SheetMockup />;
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
  // Cards open on the UI Preview; the live iframe only loads once a visitor picks "Live Embed".
  const [mode, setMode] = useState<Mode>("preview");
  const [status, setStatus] = useState<Status>(embeddable ? "idle" : "blocked");
  const [box, setBox] = useState({ w: 520, h: 272 });
  const userChose = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // Render the site at 1280px desktop width, scaled to the frame width; the
  // virtual viewport is as tall as the fixed frame allows, so it fills it.
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setBox({ w: entry.contentRect.width, h: entry.contentRect.height }));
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

  const scale = box.w / DESKTOP_W || 0.4;
  const showIframe = embeddable && status !== "idle" && status !== "blocked";

  return (
    <figure className={`${PREVIEW_FRAME_CLS} rounded-xl border border-neutral-300 bg-white shadow-sm`}>
      {/* Browser chrome */}
      <div className="flex shrink-0 items-center gap-2 border-b border-neutral-300 bg-stone-100 px-2.5 py-2">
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
              className={`min-h-6 rounded-full px-2 py-1 ${mode === m ? "bg-neutral-950 text-white" : "text-black hover:bg-stone-100"}`}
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
        className="relative min-h-0 w-full flex-1 overflow-hidden bg-[#faf9f6]"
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
              allow="clipboard-write"
              referrerPolicy="strict-origin-when-cross-origin"
              tabIndex={-1}
              onLoad={() => setStatus("loaded")}
              className="pointer-events-none absolute top-0 left-0 origin-top-left border-0"
              style={{ width: DESKTOP_W, height: Math.ceil(box.h / scale), transform: `scale(${scale})` }}
            />
            <OpenAppOverlay project={project} />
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
          <div className="absolute inset-0">
            <Mockup p={project} />
            <OpenAppOverlay project={project} />
          </div>
        )}
      </div>
    </figure>
  );
}
