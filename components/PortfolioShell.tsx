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
          <main className="min-w-0 lg:col-span-7 xl:col-span-8">
            {children}
            <footer className="mt-12 border-t border-neutral-300 pt-6 pb-2 text-xs text-neutral-900">
              <p className="font-semibold text-black">© 2026 Gunu Kim. All rights reserved.</p>
              <p className="mt-1 leading-relaxed text-neutral-900">
                Portfolio &amp; AI Assistant Notice: All original code, system architecture, and written content on
                gunukim.com are the intellectual property of Gunu Kim. AI Assistant responses are synthesized from
                documented resume and project records for recruiting evaluation purposes only.
              </p>
              <p className="mt-1 leading-relaxed text-neutral-900">
                Terms &amp; Privacy: This site and its AI Assistant are provided for portfolio and demonstration
                purposes only, with no warranty of any kind. Automated scraping, bulk querying, or attempts to bypass
                the assistant&apos;s safeguards are prohibited. Chat messages are sent to Google Gemini to generate
                replies and are not stored by this site; anonymous, cookie-free page-view analytics are collected via
                Vercel Analytics.
              </p>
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
