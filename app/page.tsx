import {
  ArrowRight,
  Award,
  Briefcase,
  Code,
  Download,
  ExternalLink,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import ProjectDetails from "@/components/ProjectDetails";
import SectionLink from "@/components/SectionLink";
import LiveAppPreview from "@/components/LiveAppPreview";
import { TrySidebarButton } from "@/components/ProjectActions";
import SelfHostedSnapshot from "@/components/SelfHostedSnapshot";
import { isEmbeddable } from "@/lib/embed-check";
import { projects, type Project } from "@/lib/projects";

const RESUME_PDF = "/Gunu_Kim_Resume.pdf";
const EMAIL = "karlananding@gmail.com";
const PHONE = "201-973-8808";
const GITHUB = "https://github.com/karlananding";
const LINKEDIN = "https://www.linkedin.com/in/gunukim/";

const liveApps = projects.filter((p) => p.liveUrl);
const pipeline = projects.filter((p) => !p.liveUrl);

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
      "Reviewed each department's workflows and automated repetitive tasks with AI tools, cutting task time by 20%.",
      "Used AI tools and advanced Excel to automate tasks and train employees, reducing hiring needs and labor costs by ~10%.",
      "Listed key customers' A/R balances, payment histories, and sales performance, reducing write-offs by 5%.",
      "Monitored purchasing — order timing, quantities, demand, ETAs, shipping costs, and discontinuation planning.",
      "Analyzed sales by state, category, and rep; monitored performance, coached employees, and resolved conflicts.",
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
    role: "Executive Assistant",
    org: "Oradell International Corp · Moonachie, NJ",
    dates: "Jan 2017 – Jan 2018",
    points: ["Reviewed system reports, analyzed business data, and prepared management reports to support decision-making."],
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
    icon: Network,
    title: "End-to-end cross-functional visibility",
    body: "Hands-on across Sales, Purchasing, A/R, and Warehouse: see both step-by-step execution and company-wide P&L bottlenecks, then reallocate saved time and budget into high-growth areas.",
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

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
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
    <article className={`${card} flex h-full flex-col justify-between p-6`}>
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-black">{p.title}</h3>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-neutral-300 bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-black">
          <span className="size-1.5 rounded-full bg-accent-bright" /> {p.status}
        </span>
      </div>
      <p className="mt-2 line-clamp-2 min-h-[2.75rem] text-sm text-neutral-900" title={p.tagline}>
        {p.tagline}
      </p>

      <div className="mt-4">
        {p.isSelfHosted ? (
          <SelfHostedSnapshot project={p} />
        ) : (
          <LiveAppPreview project={p} embeddable={embeddable} />
        )}
      </div>

      {/* Bottom block: pinned to the card bottom so action rows align across a row */}
      <div className="mt-auto pt-4">
        <div className="flex flex-wrap gap-3">
          {p.isSelfHosted ? (
            <TrySidebarButton className={`${btnPrimary} h-11`} />
          ) : (
            <>
              <a
                href={p.id === "page2sheet" && p.demoUrl ? p.demoUrl : p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} h-11`}
              >
                {p.id === "page2sheet" ? "Watch Demo" : "Launch app"} <ExternalLink className="size-4" />
              </a>
              {/* Demo cards link the demo from the primary button; their Source link sits in Details. */}
              {!p.demoUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={`${btnSecondary} h-11`}>
                  <Code className="size-4" /> Source
                </a>
              )}
            </>
          )}
        </div>

        <ProjectDetails label={p.id === "page2sheet" ? "View Problem & How It Works" : undefined}>
          <p>
            <span className="font-semibold text-black">Problem: </span>
            {p.problemSolved}
          </p>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-black">Key features</h4>
            <ul className="mt-2 space-y-1.5 text-neutral-900">
              {p.keyFeatures.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden className="text-accent">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-black">Tech stack</h4>
            <div className="mt-2">
              <TechTags items={p.techStack} />
            </div>
          </div>

          {p.competencies.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-black">Competencies</h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.competencies.map((c) => (
                  <span key={c} className="rounded-full border border-neutral-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-black">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {p.recruiterTestGuide.length > 0 && (
            <div className="rounded-xl border border-neutral-300 bg-background p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-black">Try it in 60 seconds</h4>
              <ol className="mt-2 list-decimal space-y-1 pl-5 text-neutral-900 marker:text-black">
                {p.recruiterTestGuide.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          )}

          {p.howItWorks && p.howItWorks.length > 0 && (
            <div className="rounded-xl border border-neutral-300 bg-background p-3">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-black">How It Works (HITL Workflow)</h4>
              <ul className="mt-2 space-y-1 text-neutral-900">
                {p.howItWorks.map((s) => (
                  <li key={s} className="flex gap-2">
                    <span aria-hidden className="text-accent">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {p.demoUrl && !p.isSelfHosted && (
            <a
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-black underline decoration-accent underline-offset-4 hover:decoration-black"
            >
              <Code className="size-4" /> Source on GitHub
            </a>
          )}
        </ProjectDetails>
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
  const embeddable = await Promise.all(liveApps.map((p) => (p.isSelfHosted ? false : isEmbeddable(p.liveUrl))));

  return (
    <div className="space-y-14">
            {/* Hero */}
            <section className={`${card} p-6 sm:p-10`}>
              <p className="inline-flex flex-wrap items-center gap-1.5 text-sm text-neutral-800">
                <MapPin className="size-4 text-accent" /> Palisades Park, NJ · U.S. Permanent Resident · Open to
                on-site, hybrid &amp; remote
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-black sm:text-5xl">Gunu Kim</h1>
              <p className="mt-2 text-lg font-semibold text-neutral-950 sm:text-xl">
                Operations Generalist · Business Development · Process Automation Specialist
              </p>
              <p className="mt-5 max-w-3xl leading-relaxed text-neutral-900">
                4+ years running end-to-end operations across purchasing, A/R, sales analytics, inventory, and
                warehouse coordination — now turning everyday operational bottlenecks into auditable AI tools with
                Gemini, Claude Code, and Next.js.
              </p>
              <div className="mt-4 flex flex-col gap-1.5 text-black">
                <p className="inline-flex items-center gap-2">
                  <Mail className="size-4 shrink-0" aria-hidden />
                  <span className="sr-only">Email: </span>
                  <span className="font-medium select-all">{EMAIL}</span>
                </p>
                <p className="inline-flex items-center gap-2">
                  <Phone className="size-4 shrink-0" aria-hidden />
                  <span className="sr-only">Phone: </span>
                  <span className="font-medium select-all">{PHONE}</span>
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={RESUME_PDF} download className={btnPrimary}>
                  <Download className="size-4" /> Download resume (PDF)
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  <ExternalLink className="size-4" /> LinkedIn
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={btnSecondary}>
                  <Code className="size-4" /> GitHub
                </a>
                <SectionLink id="ai-projects" className={btnSecondary}>
                  Explore AI Projects <ArrowRight className="size-4" />
                </SectionLink>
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

            {/* AI projects */}
            <section id="ai-projects" className="scroll-mt-32 space-y-6 md:scroll-mt-20">
              <SectionHeading
                title="AI Projects"
                subtitle="Practical AI tools independently designed and built by Gunu Kim for this portfolio — inspired by real operational bottlenecks, with safe sample data included."
              />
              {/* 2 columns where each card has room: md (chat stacked below) and xl+ (beside the chat). */}
              <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {liveApps.map((p, i) => (
                  <LiveAppCard key={p.id} p={p} embeddable={embeddable[i]} />
                ))}
              </div>
            </section>

            {/* Pipeline */}
            {pipeline.length > 0 && (
              <section id="pipeline" className="scroll-mt-32 space-y-6 md:scroll-mt-20">
                <SectionHeading title="Upcoming Pipeline" subtitle="Currently in development." />
                <div className="grid gap-4 md:grid-cols-2">
                  {pipeline.map((p) => (
                    <PipelineCard key={p.id} p={p} />
                  ))}
                </div>
              </section>
            )}

            {/* Experience */}
            <section id="experience" className="scroll-mt-32 space-y-6 md:scroll-mt-20">
              <SectionHeading title="Career Experience" />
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
            <section id="certifications" className="scroll-mt-32 space-y-6 md:scroll-mt-20">
              <SectionHeading title="Certifications & Education" />
              <div className="grid gap-4 md:grid-cols-3">
                <div className={`${card} p-5 text-sm`}>
                  <h3 className="flex items-center gap-2 font-semibold text-black">
                    <Award className="size-4 text-accent" /> Certification
                  </h3>
                  <p className="mt-2 text-neutral-950">Google Cloud Generative AI Leader</p>
                  <p className="mt-1 text-neutral-900">Valid through Nov 2029</p>
                </div>
                <div className={`${card} p-5 text-sm`}>
                  <h3 className="flex items-center gap-2 font-semibold text-black">
                    <GraduationCap className="size-4 text-accent" /> Education &amp; Service
                  </h3>
                  <p className="mt-2 text-neutral-950">B.A. Economics &amp; International Trade — Hannam University (2011–2017)</p>
                  <p className="mt-1 text-neutral-900">Assistant Drill Instructor, 20th Division, ROK Army (2012–2013)</p>
                </div>
                <div className={`${card} p-5 text-sm`}>
                  <h3 className="flex items-center gap-2 font-semibold text-black">
                    <Languages className="size-4 text-accent" /> Stack &amp; Languages
                  </h3>
                  <p className="mt-2 text-neutral-950">
                    Gemini API, Google AI Studio, Claude Code, Next.js/React, Vercel, Advanced Excel
                  </p>
                  <p className="mt-1 text-neutral-900">English (Fluent) · Korean (Native)</p>
                </div>
              </div>
            </section>

            {/* Playbook */}
            <section id="playbook" className="scroll-mt-32 space-y-6 md:scroll-mt-20">
              <SectionHeading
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

    </div>
  );
}
