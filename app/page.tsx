import {
  ArrowRight,
  Award,
  Briefcase,
  Code,
  Download,
  ExternalLink,
  Gauge,
  GraduationCap,
  Hammer,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import ChatPanel from "@/components/chat-panel";
import LiveAppPreview from "@/components/LiveAppPreview";
import WorkHacksSection, { type WorkHack } from "@/components/WorkHacksSection";
import workHacksData from "@/data/work_hacks.json";
import { isEmbeddable } from "@/lib/embed-check";
import { projects, type Project } from "@/lib/projects";

const RESUME_PDF = "/Gunu_Kim_Resume.pdf";
const EMAIL = "karlananding@gmail.com";
const GITHUB = "https://github.com/karlananding";
const LINKEDIN = "https://www.linkedin.com/in/gunu-kim-757a792aa";

const liveApps = projects.filter((p) => p.liveUrl);
const pipeline = projects.filter((p) => !p.liveUrl);
const workHacks: WorkHack[] = workHacksData;

const metrics = [
  { value: "20%", label: "Departmental task time reduced via AI-assisted automation" },
  { value: "~10%", label: "Labor cost optimized and reallocated to Sales growth" },
  { value: "5%", label: "Customer write-offs reduced through A/R tracking" },
  { value: "4+ yrs", label: "End-to-end operations leadership" },
];

const experience = [
  {
    role: "General Manager of Operations",
    org: "Oradell International Corp · Moonachie, NJ",
    dates: "Jul 2022 – Jul 2026",
    points: [
      "Audited cross-departmental workflows and deployed AI-assisted automation, cutting task execution time by 20%.",
      "Used AI tools and advanced Excel to streamline workflows and train staff, reducing labor costs by ~10%.",
      "Tracked A/R balances, payment histories, and sales trends, lowering customer write-offs by 5%.",
      "Bridged Purchasing, Accounting, Design, Sales, and Warehouse — order timing, forecasting, ETAs, shipping costs.",
      "Analyzed sales by state, category, and rep; built training manuals and turned conflicts into process fixes.",
    ],
  },
  {
    role: "Career Development & Immigration Transition",
    org: "U.S. Permanent Residency & ESL",
    dates: "Feb 2018 – Jun 2022",
    points: [
      "Completed intensive ESL coursework and the U.S. Permanent Residency process with company sponsorship from Oradell International Corp.",
    ],
  },
  {
    role: "Executive Assistant Intern",
    org: "Oradell International Corp · Moonachie, NJ",
    dates: "Jan 2017 – Jan 2018",
    points: ["Reviewed system reports, analyzed operational and sales data, and prepared executive briefings."],
  },
];

const playbook = [
  {
    icon: ShieldCheck,
    title: "Triage, then escalate with solutions",
    body: "Assess urgency and impact first. Escalate critical risks immediately; bring root cause, fix, and safeguards for the rest.",
  },
  {
    icon: Workflow,
    title: "Learn the system before changing it",
    body: "Run legacy processes hands-on, document them in real time, then refine into step-by-step SOPs with visual checkpoints.",
  },
  {
    icon: Gauge,
    title: "The 70–80% pacing rule",
    body: "Reserve 20–30% capacity for QA and edge-case review so results are polished and early, not rushed.",
  },
  {
    icon: Briefcase,
    title: "Ownership & proactive updates",
    body: "Form a hypothesis before asking, send mid-point check-ins, and respond to feedback with gratitude rather than defensiveness.",
  },
];

const card = "rounded-2xl border border-neutral-300 bg-card shadow-sm";
const btnPrimary =
  "inline-flex items-center gap-2 rounded-xl bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-black";
const btnSecondary =
  "inline-flex items-center gap-2 rounded-xl border border-neutral-400 bg-white px-4 py-2.5 text-sm font-semibold text-black shadow-sm hover:border-black hover:bg-amber-50";

function SectionHeading({ id, title, subtitle }: { id?: string; title: string; subtitle?: string }) {
  return (
    <div id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-1.5 text-neutral-900">{subtitle}</p>}
    </div>
  );
}

function TechTags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((t) => (
        <span key={t} className="rounded-md border border-neutral-300 bg-stone-100 px-2 py-0.5 font-mono text-xs text-black">
          {t}
        </span>
      ))}
    </div>
  );
}

function LiveAppCard({ p, embeddable }: { p: Project; embeddable: boolean }) {
  return (
    <article className={`${card} flex flex-col p-6`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-black">{p.title}</h3>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-300 bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-black">
          <span className="size-1.5 rounded-full bg-accent-bright" /> {p.status}
        </span>
      </div>
      <p className="mt-2 text-sm text-neutral-900">{p.tagline}</p>

      <div className="mt-4">
        <LiveAppPreview project={p} embeddable={embeddable} />
      </div>

      <div className="mt-4 space-y-3 text-sm text-neutral-950">
        <p>
          <span className="font-semibold">Problem: </span>
          {p.problemSolved}
        </p>
        <ul className="space-y-1.5 text-neutral-900">
          {p.keyFeatures.map((f) => (
            <li key={f} className="flex gap-2">
              <span aria-hidden className="text-accent">•</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {p.recruiterTestGuide.length > 0 && (
        <details className="mt-4 rounded-xl border border-neutral-300 bg-background p-3 text-sm">
          <summary className="cursor-pointer font-medium text-neutral-950 marker:text-black">
            Try it in 60 seconds
          </summary>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-neutral-900 marker:text-black">
            {p.recruiterTestGuide.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </details>
      )}

      <div className="mt-4">
        <TechTags items={p.techStack} />
      </div>

      <div className="mt-auto flex flex-wrap gap-3 pt-5">
        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
          Launch app <ExternalLink className="size-4" />
        </a>
        <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
          <Code className="size-4" /> Source
        </a>
      </div>
    </article>
  );
}

function PipelineCard({ p }: { p: Project }) {
  return (
    <article className={`${card} p-5`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-semibold text-black">{p.title}</h3>
        <span className="rounded-full border border-neutral-300 bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-black">
          {p.status}
        </span>
      </div>
      <p className="mt-1.5 text-sm text-neutral-900">{p.tagline}</p>
      <ul className="mt-3 space-y-1 text-sm text-neutral-900">
        {p.keyFeatures.map((f) => (
          <li key={f} className="flex gap-2">
            <span aria-hidden className="text-accent">•</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <TechTags items={p.techStack} />
      </div>
    </article>
  );
}

export default async function Home() {
  const embeddable = await Promise.all(liveApps.map((p) => isEmbeddable(p.liveUrl)));

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-neutral-300 bg-background/90 backdrop-blur">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-semibold tracking-tight text-neutral-950">
            gunukim<span className="text-amber-800">.com</span>
          </a>
          <div className="hidden gap-4 lg:gap-5 xl:gap-6 text-sm text-neutral-900 md:flex">
            <a href="#assistant" className="hover:text-black hover:underline underline-offset-4">Ask AI</a>
            <a href="#apps" className="hover:text-black hover:underline underline-offset-4">Live Apps</a>
            <a href="#pipeline" className="hidden hover:text-black hover:underline underline-offset-4 xl:inline">Pipeline</a>
            <a href="#experience" className="hover:text-black hover:underline underline-offset-4">Experience</a>
            <a href="#playbook" className="hover:text-black hover:underline underline-offset-4">Playbook</a>
            <a href="#work-hacks" className="hover:text-black hover:underline underline-offset-4">Work Hacks</a>
            <a href="#contact" className="hover:text-black hover:underline underline-offset-4">Contact</a>
          </div>
          <a href={RESUME_PDF} download className={btnSecondary.replace("py-2.5", "py-1.5")}>
            <Download className="size-4" /> Resume
          </a>
        </nav>
      </header>

      <div id="top" className="mx-auto w-full max-w-[1440px] flex-1 px-5 py-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: portfolio content */}
          <main className="min-w-0 space-y-14 lg:col-span-7 xl:col-span-8">
            {/* Hero */}
            <section className={`${card} p-6 sm:p-10`}>
              <p className="inline-flex flex-wrap items-center gap-1.5 text-sm text-neutral-800">
                <MapPin className="size-4 text-accent" /> Palisades Park, NJ · U.S. Permanent Resident · Open to
                on-site, hybrid &amp; remote
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-black sm:text-5xl">Gunu Kim</h1>
              <p className="mt-2 text-lg font-semibold text-neutral-950 sm:text-xl">
                Operations Generalist · Assistant Manager · AI Operations Builder
              </p>
              <p className="mt-5 max-w-3xl leading-relaxed text-neutral-900">
                4+ years running end-to-end operations across purchasing, A/R, sales analytics, inventory, and
                warehouse coordination — now turning everyday operational bottlenecks into auditable AI tools with
                Gemini, Claude Code, and Next.js.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={RESUME_PDF} download className={btnPrimary}>
                  <Download className="size-4" /> Download resume (PDF)
                </a>
                <a href="#apps" className={btnSecondary}>
                  See live apps <ArrowRight className="size-4" />
                </a>
                <a href="#assistant" className={`${btnSecondary} lg:hidden`}>
                  <MessageCircle className="size-4" /> Ask the AI assistant
                </a>
              </div>

              <dl className="mt-9 grid grid-cols-2 gap-3 xl:grid-cols-4">
                {metrics.map((m) => (
                  <div key={m.label} className="rounded-xl border border-neutral-300 bg-background p-4">
                    <dt className="text-2xl font-bold text-black sm:text-3xl">{m.value}</dt>
                    <dd className="mt-1 text-sm text-neutral-900">{m.label}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Featured live apps */}
            <section className="space-y-6">
              <SectionHeading
                id="apps"
                title="Featured Live Apps"
                subtitle="Practical AI tools built from real operations problems — each includes safe sample data."
              />
              <div className="grid gap-6 2xl:grid-cols-2">
                {liveApps.map((p, i) => (
                  <LiveAppCard key={p.id} p={p} embeddable={embeddable[i]} />
                ))}
              </div>
            </section>

            {/* Pipeline */}
            {pipeline.length > 0 && (
              <section className="space-y-6">
                <SectionHeading id="pipeline" title="Upcoming Pipeline" subtitle="Currently in development." />
                <div className="grid gap-4 md:grid-cols-2">
                  {pipeline.map((p) => (
                    <PipelineCard key={p.id} p={p} />
                  ))}
                </div>
              </section>
            )}

            {/* Experience */}
            <section className="space-y-6">
              <SectionHeading id="experience" title="Career Experience" />
              <ol className={`${card} space-y-7 p-6 sm:p-8`}>
                {experience.map((e) => (
                  <li key={e.role} className="relative border-l-2 border-accent-soft pl-5">
                    <span className="absolute -left-[7px] top-1.5 size-3 rounded-full border-2 border-accent bg-card" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-semibold text-black">{e.role}</h3>
                      <span className="font-mono text-sm text-neutral-800">{e.dates}</span>
                    </div>
                    <p className="text-sm font-medium text-neutral-800">{e.org}</p>
                    <ul className="mt-2 space-y-1 text-sm text-neutral-950">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span aria-hidden className="text-accent">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            {/* Certifications & education */}
            <section className="space-y-6">
              <SectionHeading id="certifications" title="Certifications & Education" />
              <div className="grid gap-4 md:grid-cols-3">
                <div className={`${card} p-5 text-sm`}>
                  <h3 className="flex items-center gap-2 font-semibold text-black">
                    <Award className="size-4 text-accent" /> Certifications
                  </h3>
                  <p className="mt-2 text-neutral-950">Google AI Professional Certificate</p>
                  <p className="mt-1 text-neutral-950">Google Cloud Generative AI Leader</p>
                </div>
                <div className={`${card} p-5 text-sm`}>
                  <h3 className="flex items-center gap-2 font-semibold text-black">
                    <GraduationCap className="size-4 text-accent" /> Education &amp; Service
                  </h3>
                  <p className="mt-2 text-neutral-950">B.A. Economics &amp; International Trading — Hannam University (2011–2017)</p>
                  <p className="mt-1 text-neutral-900">Assistant Drill Instructor, 20th Division, ROK Army (2012–2013)</p>
                </div>
                <div className={`${card} p-5 text-sm`}>
                  <h3 className="flex items-center gap-2 font-semibold text-black">
                    <Languages className="size-4 text-accent" /> Stack &amp; Languages
                  </h3>
                  <p className="mt-2 text-neutral-950">
                    Gemini API, Google AI Studio, Claude Code, Next.js/React, Vercel, Advanced Excel
                  </p>
                  <p className="mt-1 text-neutral-900">Bilingual: English &amp; Korean</p>
                </div>
              </div>
            </section>

            {/* Playbook */}
            <section className="space-y-6">
              <SectionHeading
                id="playbook"
                title="Operational Playbook"
                subtitle="How I approach problems, quality, and teams."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {playbook.map(({ icon: Icon, title, body }) => (
                  <div key={title} className={`${card} p-5`}>
                    <span className="inline-flex size-9 items-center justify-center rounded-lg border border-neutral-300 bg-amber-100 text-black">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-3 font-semibold text-black">{title}</h3>
                    <p className="mt-1 text-sm text-neutral-900">{body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Work Hacks */}
            <WorkHacksSection hacks={workHacks} />

            {/* Contact */}
            <section id="contact" className={`${card} scroll-mt-24 p-6 sm:p-10`}>
              <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">Let&apos;s talk</h2>
              <p className="mt-2 max-w-2xl text-neutral-900">
                Hiring for operations, business development, or AI operations? Reach out directly — or ask the AI
                assistant anything about my background.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className={btnPrimary}>
                  <Mail className="size-4" /> {EMAIL}
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  <ExternalLink className="size-4" /> LinkedIn
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  <Code className="size-4" /> GitHub
                </a>
              </div>
            </section>

            <footer className="flex items-center gap-2 border-t border-neutral-300 pt-6 pb-2 text-sm text-neutral-800">
              <Hammer className="size-4 text-accent" /> © 2026 Gunu Kim · Built with Next.js, Gemini &amp; Claude Code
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
