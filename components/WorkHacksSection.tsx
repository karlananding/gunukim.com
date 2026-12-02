"use client";

import { RotateCcw } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

export type WorkHack = {
  id: string;
  category: string;
  title: string;
  description: string;
  tips: string[];
};

const CATEGORIES = [
  "All",
  "Fundamentals",
  "Problem Solving",
  "Boundaries & Resilience",
  "Impact & Visibility",
  "Pacing & Mastery",
] as const;

const BADGE: Record<string, string> = {
  Fundamentals: "bg-stone-100",
  "Problem Solving": "bg-amber-100",
  "Boundaries & Resilience": "bg-emerald-100",
  "Impact & Visibility": "bg-sky-100",
  "Pacing & Mastery": "bg-rose-100",
};

function CategoryBadge({ category }: { category: string }) {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full border border-neutral-300 px-2.5 py-0.5 text-xs font-semibold text-black ${
        BADGE[category] ?? "bg-stone-100"
      }`}
    >
      {category}
    </span>
  );
}

function FlipCard({
  hack,
  flipped,
  onToggle,
}: {
  hack: WorkHack;
  flipped: boolean;
  onToggle: () => void;
}) {
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onToggle();
    }
  }

  const face =
    "flex min-h-[250px] flex-col rounded-2xl border border-neutral-300 bg-white p-5 shadow-sm [grid-area:stack] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";

  return (
    <div className="[perspective:1000px]">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-roledescription="flip card"
        onClick={onToggle}
        onKeyDown={onKeyDown}
        className={`grid h-full cursor-pointer rounded-2xl transition-transform duration-500 ease-out [grid-template-areas:'stack'] [transform-style:preserve-3d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front */}
        <div className={`${face} hover:border-black`} aria-hidden={flipped}>
          <CategoryBadge category={hack.category} />
          <h3 className="mt-4 text-lg font-bold leading-snug text-black">{hack.title}</h3>
          <p className="mt-auto pt-6 text-sm font-medium text-neutral-800">Click to flip →</p>
        </div>

        {/* Back (stacked in the same grid cell, so the card grows to fit — never clipped) */}
        <div className={`${face} bg-[#FFFDF7] [transform:rotateY(180deg)]`} aria-hidden={!flipped}>
          <p className="text-sm font-medium leading-relaxed text-neutral-950">{hack.description}</p>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-black">
            {hack.tips.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span aria-hidden className="mt-0.5 font-bold text-amber-700">✓</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-4 text-sm font-medium text-neutral-800">← Flip back</p>
        </div>
      </div>
    </div>
  );
}

export default function WorkHacksSection({ hacks }: { hacks: WorkHack[] }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [flipped, setFlipped] = useState<Set<string>>(() => new Set());

  const visible = filter === "All" ? hacks : hacks.filter((h) => h.category === filter);
  const countFor = (c: string) => (c === "All" ? hacks.length : hacks.filter((h) => h.category === c).length);

  function toggle(id: string) {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section className="space-y-6">
      <div id="work-hacks" className="scroll-mt-24">
        <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
          Work Hacks — Field-Tested Operating Principles
        </h2>
        <p className="mt-1.5 text-neutral-900">
          {hacks.length} habits from years of running cross-functional operations. Tap a card to see the why and the how.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter work hacks by category">
        {CATEGORIES.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition ${
                active
                  ? "border-black bg-neutral-950 text-white"
                  : "border-neutral-300 bg-white text-black hover:border-black hover:bg-amber-50"
              }`}
            >
              {c} <span className={active ? "text-white" : "text-neutral-800"}>({countFor(c)})</span>
            </button>
          );
        })}
        {flipped.size > 0 && (
          <button
            type="button"
            onClick={() => setFlipped(new Set())}
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-neutral-400 bg-white px-3 py-1.5 text-sm font-semibold text-black hover:border-black"
          >
            <RotateCcw className="size-3.5" /> Reset cards
          </button>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
        {visible.map((h) => (
          <FlipCard key={h.id} hack={h} flipped={flipped.has(h.id)} onToggle={() => toggle(h.id)} />
        ))}
      </div>
    </section>
  );
}
