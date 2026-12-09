"use client";

import { useId, useState, type ReactNode } from "react";

/**
 * Per-card collapsible wrapper for a project's detailed breakdown
 * (Problem → Key Features → Tech Stack / Competencies → Try it in 60 seconds).
 * Collapsed by default; each card keeps its own state.
 */
export default function ProjectDetails({
  children,
  label = "View Problem & 60-Second Guide",
}: {
  children: ReactNode;
  /** Collapsed toggle text. */
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="mt-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-lg border border-neutral-300 bg-stone-50 px-3 py-2 text-xs font-semibold text-black transition-colors hover:border-black hover:bg-stone-100"
      >
        <span>{open ? "Hide Details" : label}</span>
        <span aria-hidden>{open ? "▴" : "▾"}</span>
      </button>
      <div id={id} hidden={!open} className="mt-4 space-y-4 text-sm text-neutral-950">
        {children}
      </div>
    </div>
  );
}
