import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import WorkHacksSection, { type WorkHack } from "@/components/WorkHacksSection";
import workHacksData from "@/data/work_hacks.json";

const workHacks: WorkHack[] = workHacksData;

export const metadata: Metadata = {
  title: "Work Hacks — Field-Tested Operating Principles | Gunu Kim",
  description:
    "26 practical operating principles from years of cross-functional operations leadership: fundamentals, problem solving, boundaries, visibility, and pacing.",
};

export default function WorkHacksPage() {
  return (
    <>
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-400 bg-white px-3 py-1.5 text-sm font-semibold text-black shadow-sm hover:border-black hover:bg-amber-50"
        >
          <ArrowLeft className="size-4" /> Back to Portfolio Hub
        </Link>
        <header className="rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Work Hacks — Field-Tested Operating Principles
          </h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-neutral-900">
            {workHacks.length} habits from years of running cross-functional operations across purchasing, A/R,
            sales, and warehouse teams. Filter by theme, then tap a card to see the why and the how.
          </p>
        </header>
      </div>

      <WorkHacksSection hacks={workHacks} />
    </>
  );
}
