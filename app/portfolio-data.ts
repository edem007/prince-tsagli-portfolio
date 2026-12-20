import type { LucideIcon } from "lucide-react";
import { BarChart3, BriefcaseBusiness, Workflow } from "lucide-react";

export const outcomes = [
  { value: "$550.8K", label: "annual cost avoidance from deployed AI agents", source: "AT&T · Sales Planning" },
  { value: "15%", label: "task-fallout reduction", source: "AT&T · Client Services" },
  { value: "$65K", label: "revenue in three months", source: "PJ&T" },
  { value: "60%", label: "faster reporting cycle", source: "Mercer Valve" },
  { value: "$200K", label: "monthly sales impact", source: "APMEX" },
];

export const roleLanes: { icon: LucideIcon; title: string; text: string; proof: string }[] = [
  {
    icon: BriefcaseBusiness,
    title: "Enterprise AI Agent Delivery",
    text: "Designs, governs, and deploys Copilot Studio agents on a RAG-backed SharePoint knowledge layer—with adoption, change management, and benefit tracking built in.",
    proof: "6 deployed agents · $550.8K annual cost avoidance · 100+ governed SOP assets",
  },
  {
    icon: Workflow,
    title: "Agentic Workflow & Automation",
    text: "Designs human-in-the-loop systems that combine model reasoning, durable state, approvals, observability, and reliable delivery.",
    proof: "NexLev Engine + Career Compound Engine",
  },
  {
    icon: BarChart3,
    title: "Product, Data & Business Operations",
    text: "Connects user needs, financial signal, operating metrics, and technical delivery to measurable business outcomes.",
    proof: "PRINCE OS + Ty’s Table + 10+ years of operating results",
  },
];

export const enterpriseImpact = [
  { value: "6", label: "AI agents designed and deployed" },
  { value: "$550.8K", label: "annual cost avoidance" },
  { value: "100+", label: "SOP assets governed" },
  { value: "2–3x", label: "faster issue resolution" },
];

export const enterpriseAgents = [
  {
    name: "Sales Planning SOP / HOW-TO Agent",
    type: "Knowledge retrieval agent",
    org: "AT&T",
    stage: "Deployed",
    challenge:
      "Critical Sales Planning knowledge was dispersed across emails, tribal knowledge, and individual SMEs, making answers slow, inconsistent, and dependent on who happened to be available.",
    solution:
      "Built a Copilot Studio agent that surfaces approved SOPs, HOW-TOs, training materials, and process guidance directly from a governed SharePoint repository.",
    impact: [
      "$550,800 annual cost avoidance",
      "Standardized access to 100+ operational procedures",
      "30–50% faster information retrieval",
      "2–3x faster issue resolution",
      "Reduced onboarding and ramp-up time",
      "Established SharePoint as the governed source of truth",
    ],
    stack: ["Copilot Studio", "SharePoint", "RAG", "Prompt Engineering", "Governance"],
    featured: true,
  },
  {
    name: "SOP Creation AI Agent",
    type: "Documentation generation agent",
    org: "AT&T",
    stage: "Deployed",
    challenge:
      "Creating SOPs was manual, inconsistent, and time-consuming, so institutional knowledge stayed locked inside individual SMEs instead of reusable documentation.",
    solution:
      "Designed an AI-assisted documentation framework that converts SME knowledge, recordings, and notes into draft SOPs ready for rapid review and publishing.",
    impact: [
      "Accelerates SOP development cycle time",
      "Preserves institutional knowledge as SMEs move roles",
      "Improves documentation quality and consistency",
      "Creates scalable knowledge-management processes",
    ],
    stack: ["Copilot Studio", "SharePoint", "Prompt Engineering", "Knowledge Management"],
    featured: true,
  },
  {
    name: "Career Advancement AI Agent",
    type: "Workforce enablement agent",
    org: "AT&T",
    stage: "Deployed",
    challenge:
      "Employees struggled to navigate AI skills development and future career pathways without a clear, demand-informed view of what to learn or build next.",
    solution:
      "Built an AI career coach that identifies emerging skills, certifications, learning plans, portfolio projects, and demand-based career opportunities.",
    impact: [
      "Accelerates workforce AI readiness",
      "Creates measurable individual development plans",
      "Produces verifiable portfolio artifacts",
      "Aligns employee growth with future business needs",
    ],
    stack: ["Copilot Studio", "Prompt Engineering", "Skills Taxonomy", "Change Management"],
  },
  {
    name: "GES VP Quadrant Agent",
    type: "Executive analytics agent",
    org: "AT&T",
    stage: "Deployed",
    challenge:
      "Leadership required consistent VP-level organizational analysis and performance visualization, which depended on repeated manual Excel work with variable methodology.",
    solution:
      "Developed an AI-powered analytical agent that automates VP quadrant analysis, data normalization, categorization, and executive-ready reporting.",
    impact: [
      "Reduces manual Excel analysis effort",
      "Increases reporting consistency across reviews",
      "Accelerates leadership decision-making",
      "Enables scalable organizational reviews",
    ],
    stack: ["Copilot Studio", "Excel", "Data Normalization", "Executive Reporting"],
  },
  {
    name: "Incentive Inquiry Agent",
    type: "Policy self-service agent",
    org: "AT&T",
    stage: "Deployed",
    challenge:
      "Employees and leaders spent significant time researching sales compensation and incentive questions, routing repetitive requests through a small set of support owners.",
    solution:
      "Created an AI agent that provides guided responses to incentive, compensation, quota, and policy inquiries using approved documentation and governance controls.",
    impact: [
      "Reduces repetitive support requests",
      "Improves employee self-service",
      "Accelerates issue resolution",
      "Increases policy compliance and response consistency",
    ],
    stack: ["Copilot Studio", "SharePoint", "RAG", "Policy Governance"],
  },
  {
    name: "AI-Powered Knowledge Management Architecture",
    type: "Platform architecture",
    org: "AT&T",
    stage: "Reusable framework",
    challenge:
      "Traditional document repositories create search friction and limit knowledge reuse, so documentation is written once and rarely found again.",
    solution:
      "Architected a SharePoint + Copilot Studio + RAG platform enabling secure natural language search, summarization, governance enforcement, and automation.",
    impact: [
      "Enterprise-scale knowledge management model",
      "Governance-first AI architecture",
      "Increased adoption of business documentation",
      "Reusable framework for future AI solutions",
    ],
    stack: ["SharePoint", "Copilot Studio", "RAG", "Responsible AI", "Access Governance"],
    featured: true,
  },
];

export const coreCompetencies = [
  "Microsoft Copilot Studio",
  "AI Agent Development",
  "Generative AI & RAG Architecture",
  "Prompt Engineering",
  "Knowledge Management",
  "SharePoint Governance",
  "Business Process Automation",
  "Executive Reporting & Analytics",
  "Change Management",
  "Responsible AI & Compliance",
];

export const systems = [
  {
    name: "NexLev Engine",
    type: "Production agentic AI system",
    stage: "Production verified",
    summary: "Turns a website intake into a complete career package through a seven-stage AI pipeline, then pauses for human approval before authenticated delivery.",
    problem: "High-quality career deliverables required hours of fragmented manual work and inconsistent handoffs.",
    built: "A durable SQLite queue, bounded workers, Claude/OpenAI model layer, retries, crash recovery, health and log surfaces, multi-tenant controls, and an operator approval gate.",
    evidence: ["Real form submission → full pipeline → approval → client inbox verified end to end", "Seven coordinated stages from intake through packaging", "Self-healing runtime with observable, honest delivery state"],
    stack: ["Python", "Claude", "Flask", "SQLite", "Netlify", "Zoho SMTP"],
    live: "https://nexlev.co",
    liveLabel: "NexLev Microsoft 365 workflow automation",
    demoHref: "#nexlev-staffing-demo",
    repo: "https://github.com/edem007/nexlev-engine",
    featured: true,
  },
  {
    name: "Career Compound Engine",
    type: "Career intelligence automation",
    stage: "Active workflow",
    summary: "A seven-workflow career operating system that turns market signal into content, role readiness, tailored application assets, outreach, and weekly briefs.",
    problem: "AI hiring signals, content opportunities, and application work were scattered across disconnected tools.",
    built: "n8n orchestration across Claude, Notion, Airtable, and Gmail, with a deliberate human approval step before public LinkedIn posting.",
    evidence: ["Weekday content workflow running on a scheduled loop", "Approval trail retained across Notion, Gmail, and Airtable", "Architecture, prompts, dashboard, and decisions documented publicly"],
    stack: ["n8n", "Claude", "Notion", "Airtable", "Gmail", "Webhooks"],
    repo: "https://github.com/edem007/career-compound-engine",
    featured: true,
  },
  {
    name: "PRINCE OS",
    type: "Founder decision system",
    stage: "Live product",
    summary: "A private founder command center that connects goals, financial signal, execution, and weekly review in one production operating surface.",
    problem: "Personal economic decisions and execution signals lived across spreadsheets, notes, and disconnected planning rituals.",
    built: "A production Next.js app with versioned Supabase migrations, Row Level Security tests, 3D visualization, and disciplined verification.",
    evidence: ["Live production application at princeos.net", "Versioned schema, RLS tests, and incident history", "Static prototype preserved with the production app"],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind", "React Three Fiber"],
    live: "https://princeos.net",
    repo: "https://github.com/edem007/prince-os-command-center",
  },
  {
    name: "Ty’s Table",
    type: "Consumer product build",
    stage: "Deployed MVP",
    summary: "A cook-to-save dining product that converts a behavioral goal into a visible fund, personalized recommendations, discovery, and weekly progress.",
    problem: "The tradeoff between cooking at home and memorable dining out was hard to make tangible or motivating.",
    built: "A multi-user Next.js product with onboarding, preferences, banking logic, restaurant and recipe services, authentication, subscriptions, and email summaries.",
    evidence: ["Deployed end-to-end product with responsive onboarding", "Supabase-backed state and Stripe surfaces", "Documented API routes, privacy flow, and mobile packaging path"],
    stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Resend", "Capacitor"],
    live: "https://prince-ai-projects-murex.vercel.app",
    repo: "https://github.com/edem007/tys-table",
  },
  {
    name: "System Performance Doctor",
    type: "Codex agent plugin",
    stage: "Installed & in use",
    summary: "A safety-first Windows agent that establishes a read-only baseline, ranks bottlenecks, recommends scoped remediation, and verifies the result.",
    problem: "Performance troubleshooting often becomes blind tweaks without a measured root cause.",
    built: "A root-cause-first skill spanning CPU, memory, storage, GPU, thermals, power, startup load, drivers, and hardware errors.",
    evidence: ["Read-only collection precedes remediation", "Separates hardware, workload, driver, and configuration boundaries", "Verification gates prevent stacked speculative fixes"],
    stack: ["Codex", "PowerShell", "Windows Diagnostics", "Agent Skills"],
  },
  {
    name: "Social Proof Product Analyst",
    type: "Codex plugin + MCP server",
    stage: "Installed & in use",
    summary: "Turns fragmented social opinions into evidence-weighted product decisions using source-quality controls and decision-science methods.",
    problem: "Product recommendations often mistake popularity, sentiment, and repeated claims for reliable evidence.",
    built: "A skill and MCP layer spanning Reddit, YouTube, and Bluesky, with WSM, TOPSIS, AHP, unit-rate, and cost-benefit comparisons.",
    evidence: ["Separates observed claims, sentiment, and inference", "Supports fit-for-purpose and multi-criteria comparisons", "Produces traceable decision matrices"],
    stack: ["Codex", "MCP", "Reddit", "YouTube", "Bluesky", "Decision Science"],
  },
];

export const experience = [
  {
    company: "AT&T",
    role: "Lead Strategic Sales Planning Manager — AI Transformation",
    period: "2018 — Present",
    location: "Dallas, Texas",
    summary: "Leads Sales Planning strategy and the AI transformation agenda for the GES organization—designing and deploying six Copilot Studio agents on a governed SharePoint knowledge layer, plus prior cross-functional work across client services, federal order management, billing systems, and executive command-center delivery.",
    result: "$550,800 annual cost avoidance from deployed AI agents; 100+ operational procedures governed; 15% task-fallout reduction through process management and defect mitigation.",
    transfer: "Enterprise AI agent delivery, Responsible AI governance, stakeholder alignment, operating cadence, adoption, and scaled change.",
  },
  {
    company: "PJ&T Inc.",
    role: "Business Consultant",
    period: "2016 — 2018",
    location: "Oklahoma City, Oklahoma",
    summary: "Built and operated e-commerce channels while facilitating agile delivery and conversion-improvement work.",
    result: "$65K revenue in three months, 15% conversion improvement, and 20% lift in on-time delivery.",
    transfer: "Experiment design, product operations, funnel analysis, and hands-on execution.",
  },
  {
    company: "Mercer Valve",
    role: "Senior Business Analyst / Project Accountant",
    period: "2015 — 2016",
    location: "Oklahoma City, Oklahoma",
    summary: "Designed financial models and KPIs, translated operational data for leaders, and improved reporting workflows.",
    result: "Reduced reporting cycle time by 60% through Agile-led process improvement.",
    transfer: "Benefits realization, KPI design, financial modeling, and executive decision support.",
  },
  {
    company: "APMEX",
    role: "Senior Business Analyst",
    period: "2014",
    location: "Oklahoma City, Oklahoma",
    summary: "Developed pricing tools and improved cross-functional financial reporting and planning.",
    result: "Pricing tools contributed $200K in monthly sales impact.",
    transfer: "Data products, pricing logic, commercial analytics, and strategic planning.",
  },
  {
    company: "Group 1 Automotive",
    role: "Manager Development Program",
    period: "2012 — 2014",
    location: "Oklahoma City, Oklahoma",
    summary: "Managed a five-person sales team and supported operations across core business functions.",
    result: "Drove a 30% increase in weekly sales.",
    transfer: "Frontline leadership, customer operations, coaching, and commercial accountability.",
  },
];

export const operatingModel = [
  ["01", "Frame the decision", "Define the problem, users, constraints, value hypothesis, and the decision the system must improve."],
  ["02", "Design the control layer", "Set data boundaries, risk tiers, human approvals, fallback behavior, ownership, and success measures."],
  ["03", "Ship the smallest proof", "Build a working vertical slice with real inputs, observable state, and a controlled path to the outcome."],
  ["04", "Verify adoption and value", "Measure usage quality, cycle time, reliability, behavior change, and realized benefit—then iterate."],
];

export const capabilityMatrix = [
  ["AI agent delivery", "Six Copilot Studio agents deployed across Sales Planning", "NexLev seven-stage pipeline and two Codex agent plugins"],
  ["RAG & knowledge systems", "SharePoint + Copilot Studio + RAG architecture over 100+ SOPs", "Retrieval, prompt, and context design across Claude/OpenAI builds"],
  ["Program leadership", "AT&T command-center and cross-functional initiatives", "NexLev orchestration and production verification"],
  ["Workflow automation", "Process improvement across order, reporting, and delivery flows", "Career Compound’s seven n8n workflows"],
  ["Governance & risk", "Responsible AI controls, access governance, defect mitigation", "Human approval, retries, scoped permissions, honest state"],
  ["Data & decisions", "VP quadrant automation, pricing, financial models, and KPIs", "PRINCE OS dashboards and decision signals"],
  ["Product execution", "E-commerce growth, experimentation, and customer operations", "Ty’s Table and two production-oriented agent plugins"],
];

export const credentials = [
  "MBA — Texas A&M University",
  "BBA, Marketing Management & Global Purchasing — University of Central Oklahoma",
  "AS, Business Administration — Oklahoma City Community College",
  "SAFe 6 Scrum Master — credential earned; listed validity through June 2025",
  "Microsoft 365 Copilot for Work",
  "Extending Microsoft 365 Copilot with AI agents",
  "Microsoft Copilot Studio — agent design and deployment",
  "Responsible AI governance and compliance practice",
  "AI/ML business problem solving",
  "n8n automation for analytics and reporting",
];
