"use client";

import { ArrowRight, BookOpen, X } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/lib/projects";

/** Scrolls to the always-open chat panel and focuses its input. */
export function TrySidebarButton({ className = "" }: { className?: string }) {
  function focusChat() {
    const input = document.getElementById("chat-input") as HTMLTextAreaElement | null;
    document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    input?.focus({ preventScroll: true });
  }
  return (
    <button type="button" onClick={focusChat} className={className}>
      Try in Sidebar <ArrowRight className="size-4" />
    </button>
  );
}

/** "Case Study & Test Guide" button that opens a native <dialog>. */
export function CaseStudyButton({ project, className = "" }: { project: Project; className?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `${project.id}-case-study-title`;

  return (
    <>
      <button type="button" onClick={() => ref.current?.showModal()} className={className}>
        <BookOpen className="size-4" /> Case Study &amp; Test Guide
      </button>

      <dialog
        ref={ref}
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close(); // click on backdrop
        }}
        className="m-auto max-h-[85vh] w-[min(640px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-neutral-300 bg-white p-0 text-black shadow-xl backdrop:bg-black/40"
      >
        <div className="sticky top-0 flex items-start justify-between gap-3 border-b border-neutral-300 bg-white px-6 py-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-neutral-800 uppercase">Case Study</p>
            <h2 id={titleId} className="mt-0.5 text-lg font-bold text-black">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close case study"
            className="rounded-lg border border-neutral-300 p-1.5 text-black hover:border-black"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="space-y-5 px-6 py-5 text-sm leading-relaxed">
          <section>
            <h3 className="font-semibold text-black">Problem</h3>
            <p className="mt-1 text-neutral-900">{project.problemSolved}</p>
          </section>
          <section>
            <h3 className="font-semibold text-black">Design intent</h3>
            <p className="mt-1 text-neutral-900">{project.designIntent}</p>
          </section>
          <section>
            <h3 className="font-semibold text-black">Key features</h3>
            <ul className="mt-1 space-y-1 text-neutral-900">
              {project.keyFeatures.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden className="text-amber-700">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="font-semibold text-black">Competencies</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.competencies.map((c) => (
                <span key={c} className="rounded-full border border-neutral-300 bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-black">
                  {c}
                </span>
              ))}
            </div>
          </section>
          {project.recruiterTestGuide.length > 0 && (
            <section className="rounded-xl border border-neutral-300 bg-[#faf9f6] p-4">
              <h3 className="font-semibold text-black">Recruiter test guide</h3>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-black marker:font-semibold">
                {project.recruiterTestGuide.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </dialog>
    </>
  );
}
