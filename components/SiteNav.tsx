"use client";

import { Download } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const RESUME_PDF = "/Gunu_Kim_Resume.pdf";

const LINKS = [
  { href: "#assistant", label: "Ask AI" },
  { href: "/#live-apps", label: "Live Apps" },
  { href: "/#pipeline", label: "Pipeline", wideOnly: true },
  { href: "/#experience", label: "Experience" },
  { href: "/#playbook", label: "Playbook" },
  { href: "/work-hacks", label: "Work Hacks", route: true },
  { href: "/#contact", label: "Contact" },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-300 bg-background/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3"
      >
        <Link href="/" className="font-semibold tracking-tight text-black">
          gunukim<span className="text-amber-800">.com</span>
        </Link>

        <div className="hidden items-center gap-1 text-sm md:flex">
          {LINKS.map((l) => {
            const active = l.route && pathname === l.href;
            const cls = `rounded-full px-2.5 py-1 font-medium transition ${
              active
                ? "bg-neutral-950 text-white"
                : "text-neutral-900 hover:bg-stone-100 hover:text-black"
            } ${l.wideOnly ? "hidden xl:inline" : ""}`;
            // "#assistant" stays on the current page: the chat panel lives in the shared shell.
            return l.href.startsWith("#") ? (
              <a key={l.href} href={l.href} className={cls}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={cls} aria-current={active ? "page" : undefined}>
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/work-hacks"
            className={`rounded-full border px-3 py-1.5 text-sm font-semibold md:hidden ${
              pathname === "/work-hacks"
                ? "border-black bg-neutral-950 text-white"
                : "border-neutral-400 bg-white text-black hover:border-black"
            }`}
          >
            Work Hacks
          </Link>
          <a
            href={RESUME_PDF}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-400 bg-white px-4 py-1.5 text-sm font-semibold text-black shadow-sm hover:border-black hover:bg-amber-50"
          >
            <Download className="size-4" /> Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
