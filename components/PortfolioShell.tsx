import { Hammer } from "lucide-react";
import type { ReactNode } from "react";
import ChatPanel from "@/components/chat-panel";
import SiteNav from "@/components/SiteNav";

/**
 * Shared chrome for every page: top nav + two-column layout with the
 * always-open, sticky AI Portfolio Assistant on the right. Rendered from the
 * root layout, so the chat conversation persists across client navigations.
 */
export default function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <div id="top" className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: page content */}
          <main className="min-w-0 space-y-14 lg:col-span-7 xl:col-span-8">
            {children}
            <footer className="flex items-center gap-2 border-t border-neutral-300 pt-6 pb-2 text-sm text-neutral-800">
              <Hammer className="size-4 text-accent" /> © 2026 Gunu Kim · Built with Next.js, Gemini &amp; Claude
              Code
            </footer>
          </main>

          {/* Right: always-open AI assistant (sticky on desktop, inline on mobile) */}
          <aside className="min-w-0 lg:col-span-5 xl:col-span-4">
            <div className="h-[640px] max-h-[85vh] lg:sticky lg:top-20 lg:h-[calc(100vh-6.5rem)] lg:max-h-none">
              <ChatPanel className="h-full" />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
