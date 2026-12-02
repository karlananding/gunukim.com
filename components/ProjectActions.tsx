"use client";

import { ArrowRight } from "lucide-react";

/** Window event the chat panel listens for: scroll into view, focus input, spotlight. */
export const SPOTLIGHT_EVENT = "assistant:spotlight";

/** Brings the always-open chat panel into view and spotlights it (handled in chat-panel.tsx). */
export function TrySidebarButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(SPOTLIGHT_EVENT))} className={className}>
      Try in Sidebar <ArrowRight className="size-4" />
    </button>
  );
}
