import { Download } from "lucide-react";
import Link from "next/link";
import SectionLink from "@/components/SectionLink";

const RESUME_PDF = "/Gunu_Kim_Resume.pdf";

/** In-page sections on the home page; each smooth-scrolls to the top of the viewport. */
const SECTIONS = [
  { id: "ai-projects", label: "AI Projects" },
  { id: "experience", label: "Experience" },
  { id: "playbook", label: "Playbook" },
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
          {SECTIONS.map((s) => (
            <SectionLink key={s.id} id={s.id} className={linkCls}>
              {s.label}
            </SectionLink>
          ))}
        </div>

        <a
          href={RESUME_PDF}
          download
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-400 bg-white px-4 py-1.5 text-sm font-semibold text-black shadow-sm hover:border-black hover:bg-amber-50"
        >
          <Download className="size-4" /> Resume
        </a>
      </nav>

      {/* Phones: section links get their own row (they don't fit beside the logo + Resume). */}
      <div className="flex justify-center gap-1 border-t border-neutral-200 px-3 py-1 text-sm md:hidden">
        {SECTIONS.map((s) => (
          <SectionLink key={s.id} id={s.id} className={`${linkCls} py-2`}>
            {s.label}
          </SectionLink>
        ))}
      </div>
    </header>
  );
}
