import { ArrowRight, Database, Gauge, Lock, ShieldCheck, Timer } from "lucide-react";
import { PREVIEW_FRAME_CLS } from "@/lib/preview";
import type { Project } from "@/lib/projects";

const TILES = [
  { icon: Database, label: "Grounded RAG", detail: "Answers only from resume.md + projects.json" },
  { icon: Timer, label: "15 RPM Rate Limit", detail: "Per-IP sliding window, HTTP 429" },
  { icon: Gauge, label: "1,200 Token Cap", detail: "Hard ceiling per reply" },
  { icon: ShieldCheck, label: "Origin Allowlist", detail: "Only gunukim.com may call the API" },
];

const FLOW = ["Visitor", "Origin check", "Zod bounds", "Rate limit", "Gemini (grounded)", "Stream"];

/**
 * Browser-framed "Architecture & Security Snapshot" for the hub itself, shown
 * instead of an iframe so the page never embeds itself recursively.
 */
export default function SelfHostedSnapshot({ project }: { project: Project }) {
  const host = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <figure className={`${PREVIEW_FRAME_CLS} rounded-xl border border-neutral-300 bg-white shadow-sm`}>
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
        <span className="shrink-0 rounded-full border border-neutral-300 bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-black">
          You&apos;re here
        </span>
      </div>

      <div className="@container flex min-h-0 flex-1 flex-col justify-center-safe gap-2.5 overflow-hidden bg-[#faf9f6] px-3 py-3 sm:px-4">
        <p className="text-sm font-bold text-black">Architecture &amp; Security Snapshot</p>

        <ul className="grid grid-cols-2 gap-2">
          {TILES.map(({ icon: Icon, label, detail }) => (
            <li key={label} className="rounded-lg border border-neutral-300 bg-white px-2.5 py-2">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-black">
                <Icon className="size-4 shrink-0 text-amber-700" aria-hidden /> {label}
              </span>
              {/* Detail line only when the snapshot is wide enough to fit it in the fixed frame */}
              <span className="mt-0.5 hidden text-[11px] leading-snug text-neutral-900 @min-[20rem]:block">{detail}</span>
            </li>
          ))}
        </ul>

        <ol className="flex flex-wrap items-center gap-1 text-[11px] font-semibold text-black" aria-label="Request pipeline">
          {FLOW.map((step, i) => (
            <li key={step} className="flex items-center gap-1">
              <span className="rounded-md border border-neutral-300 bg-white px-1.5 py-0.5">{step}</span>
              {i < FLOW.length - 1 && <ArrowRight className="size-3 text-neutral-800" aria-hidden />}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
