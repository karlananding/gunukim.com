import { Download } from "lucide-react";
import Link from "next/link";

const RESUME_PDF = "/Gunu_Kim_Resume.pdf";

const LINKS = [
  { href: "#assistant", label: "Ask AI" },
  { href: "/#live-apps", label: "Live Apps" },
  { href: "/#experience", label: "Experience" },
  { href: "/#playbook", label: "Playbook" },
  { href: "/#contact", label: "Contact" },
];

const linkCls =
  "rounded-full px-2.5 py-1 font-medium text-neutral-900 transition hover:bg-stone-100 hover:text-black";

export default function SiteNav() {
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
          {LINKS.map((l) =>
            // "#assistant" stays on the current page: the chat panel lives in the shared shell.
            l.href.startsWith("#") ? (
              <a key={l.href} href={l.href} className={linkCls}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={linkCls}>
                {l.label}
              </Link>
            ),
          )}
        </div>

        <a
          href={RESUME_PDF}
          download
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-400 bg-white px-4 py-1.5 text-sm font-semibold text-black shadow-sm hover:border-black hover:bg-amber-50"
        >
          <Download className="size-4" /> Resume
        </a>
      </nav>
    </header>
  );
}
