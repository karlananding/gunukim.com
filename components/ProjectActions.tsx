"use client";

import { ArrowRight } from "lucide-react";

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
