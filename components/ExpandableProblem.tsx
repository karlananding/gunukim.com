"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * "Problem: …" text clamped to 2 lines with a Read more / Show less toggle.
 * State is per card. The toggle only appears when the text actually overflows.
 */
export default function ExpandableProblem({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);

  return (
    <div>
      <p id={id} ref={ref} className={expanded ? "" : "line-clamp-2"}>
        <span className="font-semibold">Problem: </span>
        {text}
      </p>
      {(overflows || expanded) && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-xs font-semibold text-black underline underline-offset-2 hover:opacity-80"
        >
          {expanded ? "Show less ▴" : "Read more ▾"}
        </button>
      )}
    </div>
  );
}
