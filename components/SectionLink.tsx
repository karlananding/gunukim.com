"use client";

import type { MouseEvent, ReactNode } from "react";

/**
 * In-page link that always smooth-scrolls its target section to the top of
 * the viewport, even when the hash is already in the URL or the section is
 * partly visible (a plain hash link does nothing in those cases). Falls back
 * to normal navigation when the section isn't on this page.
 */
export default function SectionLink({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  return (
    <a href={`/#${id}`} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
