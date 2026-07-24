"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Brain,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  Code2,
  FileText,
  Layers3,
  Mail,
  Radar,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";

const proofMetrics = [
  { value: "10+", label: "years enterprise ops, planning, and execution" },
  { value: "9", label: "AI systems and proof-of-work assets shipped" },
  { value: "8", label: "proof lanes across transformation, automation, product, and strategy" },
];

const transformationStack = [
  {
    icon: Brain,
    title: "AI Transformation PM",
    text: "Turns AI opportunities into governed roadmaps, rollout plans, adoption metrics, and executive-ready decisions.",
  },
  {
    icon: Workflow,
    title: "Workflow Intelligence",
    text: "Builds automations across n8n, Claude, Notion, Airtable, Gmail, Supabase, Vercel, and modern AI tooling.",
  },
  {
    icon: ShieldCheck,
    title: "Governance + ROI",
    text: "Frames AI work through use-case intake, risk tiers, benefits realization, adoption scorecards, and operating cadence.",
  },
];

const caseStudies = [
  {
    title: "Enterprise Copilot Enablement",
    status: "Transformation proof",
    signal: "Adoption, stakeholder alignment, operational readiness",
    detail:
      "AI-assisted sales planning and operating-rhythm modernization for enterprise teams using Microsoft Copilot, workflow redesign, and executive reporting discipline.",
  },
  {
    title: "AI-Assisted Forecasting MVP",
    status: "Executive decision system",
    signal: "Forecasting, scenario planning, finance narrative",
    detail:
      "A practical MVP path for improving planning responsiveness, decision quality, and leadership visibility across sales and operating teams.",
  },
  {
    title: "Career Compound Engine",
    status: "Live automation system",
    signal: "Claude, n8n, Notion, Airtable, Gmail, operating briefs",
    detail:
      "A market-intelligence automation engine that turns AI trend signals into concise briefs, content ideas, portfolio actions, and operating priorities.",
  },
  {
    title: "TYS Table",
    status: "AI-native product build",
    signal: "Next.js, TypeScript, Supabase, Vercel, Claude",
    detail:
      "A consumer AI product concept built with an AI-assisted software workflow, showing product sense, rapid prototyping, and shipping muscle.",
  },
  {
    title: "NexLev Engine",
    status: "Agentic AI system",
    signal: "Python, Claude, Flask, SQLite, multi-tenant automation",
    detail:
      "An autonomous career-deliverables engine that turns a website form submission into a complete client package: a 7-stage AI pipeline with a human approval gate, self-healing reliability, live observability, and white-label multi-tenancy. Production-verified end-to-end at nexlev.co.",
  },
  {
    title: "PRINCE OS",
    status: "Founder operating system",
    signal: "Next.js, TypeScript, Supabase, Tailwind, React Three Fiber",
    detail:
      "A personal economic value command center that connects goals, financial signal, and execution into one production operating dashboard, with versioned database migrations, RLS tests, and disciplined verification. Live at princeos.net.",
  },
  {
    title: "System Performance Doctor",
    status: "Codex-built agent plugin",
    signal: "Codex, agent skills, Windows diagnostics, scoped remediation",
    detail:
      "An AI agent plugin that collects a read-only Windows performance baseline, ranks likely bottlenecks, recommends scoped fixes, and verifies improvements without weakening security or making blind destructive changes.",
  },
  {
    title: "Social Proof Product Analyst",
    status: "Codex-built agent plugin",
    signal: "Codex, MCP server, Reddit + YouTube + Bluesky, decision science",
    detail:
      "An AI agent plugin with its own MCP server that turns social opinions into defensible product decisions: separates claims from sentiment, then compares products using WSM, TOPSIS, AHP, fit-for-purpose, and economic-value analysis.",
  },
];

const weeklySignal = [
  "Tracks enterprise AI adoption patterns, governance themes, market shifts, and workflow automation signals.",
  "Translates research into concise executive briefs, content ideas, project priorities, and proof-of-work actions.",
  "Keeps the operating narrative focused on AI transformation, measurable adoption, and business decision support.",
];

const dashboardSignals = [
  { label: "Governance layer", value: "Intake -> risk -> rollout", tone: "Reusable enterprise AI operating model" },
  { label: "Adoption layer", value: "Scorecards + cadence", tone: "Measures behavior change and usage quality" },
  { label: "Automation layer", value: "Claude + n8n", tone: "Turns signal into repeatable action" },
  { label: "Executive layer", value: "Briefs + decisions", tone: "Makes AI progress visible to leadership" },
];

const proofShelf = [
  "Career Compound Engine: Claude, n8n, Notion, Airtable, Gmail, and weekly AI hiring-market signal automation.",
  "TYS Table: AI-assisted product development using Next.js, TypeScript, Supabase, Claude, and Vercel.",
  "NexLev Engine: an autonomous, self-healing AI pipeline that delivers complete career packages with a human approval gate.",
  "PRINCE OS: a production founder operating system tracking personal economic value with Next.js, Supabase, and 3D visualization.",
  "Agent plugin lab: Codex-built plugins including System Performance Doctor and Social Proof Product Analyst, with custom skills and MCP servers.",
  "Enterprise AI transformation artifacts: PMO, governance, adoption, forecasting, and executive decision-support systems.",
  "Public portfolio layer: curated proof that connects AI tooling to business outcomes and operating rhythm.",
];

const certifications = [
  "SAFe 6 Scrum Master",
  "Microsoft 365 Copilot for Work",
  "Extend Microsoft 365 Copilot with AI Agents",
  "Agentic AI systems",
  "n8n automation for analytics and reporting",
  "CertNexus AI/ML business problem solving",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080a0f] text-white">
      <section className="relative isolate min-h-[86vh] px-5 pb-14 pt-6 sm:px-8 lg:px-10">
        <Image
          src="/ai-command-cockpit.png"
          alt="AI command cockpit with dashboards and enterprise transformation signals"
          fill
          priority
          className="absolute inset-0 -z-20 object-cover object-center opacity-72"
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,10,15,0.96)_0%,rgba(8,10,15,0.78)_42%,rgba(8,10,15,0.28)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[#080a0f] to-transparent" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-white/12 bg-black/30 px-4 py-3 backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-3">
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-full border border-white/25 bg-white">
              <Image
                src="/prince-headshot.jpg"
                alt="Prince Tsagli Jr."
                width={36}
                height={36}
                className="size-9 rounded-full object-cover"
              />
            </span>
            <span className="hidden text-sm font-semibold tracking-wide text-white/88 sm:inline">
              Prince Tsagli Jr.
            </span>
          </a>
          <div className="flex items-center gap-1.5">
            <a className="icon-link" href="https://www.linkedin.com/in/prince-tsagli-mba-a1087335/" target="_blank">
              <BriefcaseBusiness size={18} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a className="icon-link" href="https://github.com/edem007" target="_blank">
              <Code2 size={18} />
              <span className="sr-only">GitHub</span>
            </a>
            <a className="icon-link" href="mailto:edem07@gmail.com">
              <Mail size={18} />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </nav>

        <div id="top" className="mx-auto grid max-w-7xl gap-10 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
              <Sparkles size={16} />
              AI Transformation Operator-Builder
            </div>
            <h1 className="max-w-5xl text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl">
              Prince Tsagli Jr. builds the operating layer where enterprise AI becomes measurable work.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/78 sm:text-xl">
              Strategic sales planning leader at AT&T with an MBA, 10+ years across enterprise operations, forecasting,
              transformation, and a growing portfolio of AI systems that connect governance, adoption, automation, and
              executive decision support.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-action" href="#proof">
                <Target size={18} />
                View proof
              </a>
              <a className="secondary-action" href="mailto:edem07@gmail.com">
                <Mail size={18} />
                Start a conversation
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7, ease: "easeOut" }}
            className="grid gap-3"
          >
            <div className="portrait-panel">
              <Image
                src="/prince-headshot.jpg"
                alt="Portrait of Prince Tsagli Jr."
                width={420}
                height={420}
                priority
                className="portrait-image"
              />
              <div className="portrait-fade" />
              <div className="portrait-caption">
                <span>Prince Tsagli Jr.</span>
                <p>Operator-builder | AT&T Business | MBA</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {proofMetrics.map((metric) => (
                <div key={metric.label} className="metric-panel">
                  <span>{metric.value}</span>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="proof" className="section-wrap">
        <div className="section-kicker">
          <Radar size={17} />
          Market-facing narrative
        </div>
        <div className="section-heading">
          <h2>Not an AI tourist. An operator who can turn ambiguity into an operating system.</h2>
          <p>
            The strongest AI roles are screening for governance, adoption, ROI, and cross-functional execution. This
            portfolio is built around that exact signal.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {transformationStack.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="signal-panel">
                <Icon className="text-emerald-300" size={30} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-kicker">
          <Layers3 size={17} />
          Flagship proof lanes
        </div>
        <div className="case-grid">
          {caseStudies.map((item, index) => (
            <article key={item.title} className="case-panel">
              <div className="flex items-start justify-between gap-4">
                <span className="case-index">0{index + 1}</span>
                <span className="case-status">{item.status}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="case-signal">{item.signal}</p>
              <p className="case-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <div className="section-kicker">
            <CalendarClock size={17} />
            Weekly AI market signal brief
          </div>
          <h2 className="compact-heading">Automated market intelligence that turns AI noise into a weekly operating brief.</h2>
          <p className="body-copy">
            Career Compound Engine researches enterprise AI adoption, role language, governance patterns, tooling shifts,
            and operator-builder proof, then converts that signal into concise briefs and next actions.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="secondary-action" href="https://github.com/edem007/career-compound-engine" target="_blank">
              <Code2 size={18} />
              View engine
            </a>
          </div>
        </div>
        <div className="stack-list">
          {weeklySignal.map((item) => (
            <div key={item} className="stack-row">
              <CheckCircle2 size={20} />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap">
        <div className="section-kicker">
          <BarChart3 size={17} />
          AI operating intelligence dashboard
        </div>
        <div className="dashboard-shell">
          <div>
            <h2 className="compact-heading">A practical cockpit for enterprise AI execution.</h2>
            <p className="body-copy">
              The dashboard model connects market signal, adoption metrics, governance checkpoints, workflow automation,
              and executive reporting into one operating view.
            </p>
          </div>
          <div className="dashboard-grid">
            {dashboardSignals.map((item) => (
              <div key={item.label} className="dashboard-tile">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.tone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="section-kicker">
            <Code2 size={17} />
            Public proof shelf
          </div>
          <h2 className="compact-heading">A curated proof shelf for AI transformation work.</h2>
          <p className="body-copy">
            Prince combines enterprise operating experience with shipped AI systems, automation workflows, and product
            builds that show how AI can move from idea to governed execution.
          </p>
          <div className="mt-7 grid gap-3">
            {proofShelf.map((move) => (
              <div key={move} className="proof-row">
                <ArrowUpRight size={18} />
                <p>{move}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="cert-panel">
          <div className="mb-5 flex items-center gap-3">
            <BadgeCheck className="text-amber-300" size={28} />
            <h3>Credential surface</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {certifications.map((cert) => (
              <span key={cert}>{cert}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap pb-16">
        <div className="cta-band">
          <div>
            <div className="section-kicker">
              <BriefcaseBusiness size={17} />
              Target role signal
            </div>
            <h2>AI Transformation PM | Enterprise Ops Leader | Copilot enablement, forecasting systems, and AI operating model execution</h2>
          </div>
          <div className="cta-actions">
            <a className="primary-action" href="mailto:edem07@gmail.com">
              <Mail size={18} />
              Contact Prince
            </a>
            <a className="secondary-action" href="https://github.com/edem007/tys-table" target="_blank">
              <Code2 size={18} />
              TYS Table
            </a>
            <a className="secondary-action" href="https://github.com/edem007/career-compound-engine" target="_blank">
              <FileText size={18} />
              Career Engine
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
