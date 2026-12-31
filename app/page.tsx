import Image from "next/image";
import { AnalyticsFlow, CoachFlow, DraftFlow, KnowledgeFlow, PolicyFlow } from "./components/flows";

const linkedin = "https://www.linkedin.com/in/prince-tsagli-mba-a1087335/";
const github = "https://github.com/edem007";

const agents = [
  { name: "SOP drafting agent", text: "Turns expert notes and recordings into draft procedures that a person reviews before anyone relies on them.", Flow: DraftFlow },
  { name: "Leadership analytics agent", text: "Replaces repeated spreadsheet work with a consistent quadrant view for leadership reviews.", Flow: AnalyticsFlow },
  { name: "Incentive and policy agent", text: "Answers compensation and policy questions from approved documents, within set guardrails.", Flow: PolicyFlow },
  { name: "Career growth coach", text: "Turns emerging skill demand into a personal learning plan and portfolio ideas.", Flow: CoachFlow },
];

const builds = [
  { name: "NexLev", text: "Website intake to a finished career package through a seven-stage AI pipeline, with human approval before delivery.", stack: "Python, Claude, Flask", live: "https://nexlev.co/" },
  { name: "PRINCE OS", text: "A private command center that connects goals, money signals and weekly review.", stack: "Next.js, Supabase, TypeScript", live: "https://princeos.net/" },
  { name: "Ty\u2019s Table", text: "Banks money each time you cook at home, then helps you spend it on a memorable meal out.", stack: "Next.js, Supabase, Stripe", live: "https://prince-ai-projects-murex.vercel.app/", code: "https://github.com/edem007/tys-table" },
  { name: "Career Compound Engine", text: "Seven workflows for content, role readiness and applications, with approval before anything is posted.", stack: "n8n, Claude, Notion, Airtable" },
  { name: "System Performance Doctor", text: "A safety-first Windows agent: measure first, rank the bottleneck, fix, then verify.", stack: "Codex plugin" },
  { name: "Social Proof Product Analyst", text: "Turns scattered social opinion into evidence-weighted product decisions.", stack: "Codex plugin, MCP" },
];

const roles = [
  ["2018 to now", "AT&T", "Strategic Sales Planning Manager", "AI transformation in sales planning, after client services and federal order management. Task fallout down 15%."],
  ["2016 to 2018", "PJ&T Inc.", "Business Consultant", "$65K in revenue in three months, 15% better conversion, 20% better on-time delivery."],
  ["2015 to 2017", "Mercer Valve", "Senior Business Analyst", "Reporting cycle time down 60%."],
  ["2014", "APMEX", "Senior Business Analyst", "Pricing tools worth $200K in monthly sales impact."],
  ["2012 to 2014", "Group 1 Automotive", "Manager Development Program", "Led a five-person sales team. Weekly sales up 30%."],
];

const credentials = [
  "MBA, Texas A&M University-Commerce",
  "BBA, Marketing Management and Global Purchasing, University of Central Oklahoma",
  "AS, Business Administration, Oklahoma City Community College",
  "Microsoft Copilot Studio agent design and deployment",
  "Responsible AI governance and compliance practice",
];

export default function Home() {
  return (
    <main id="top">
      <header className="hero">
        <div className="glow" aria-hidden="true" />
        <nav className="nav" aria-label="Primary">
          <a className="who" href="#top"><Image src="/prince-headshot.jpg" alt="" width={40} height={40} /><span>Prince Tsagli Jr.</span></a>
          <div><a href="#agents">Agents</a><a href="#builds">Builds</a><a href="#experience">Experience</a></div>
          <a className="pill" href="mailto:edem07@gmail.com">Let&apos;s talk</a>
        </nav>
        <div className="wrap hero-grid2">
        <figure className="portrait">
          <span className="halo" aria-hidden="true" />
          <Image src="/prince-portrait.jpg" alt="Portrait of Prince Tsagli Jr." width={802} height={970} priority />
        </figure>
        <div className="hero-copy">
          <p className="kicker">Dallas / Irving, Texas &middot; Open to AI leadership roles</p>
          <h1>I turn complicated work into <em>AI that people trust and use.</em></h1>
          <p className="lede">I have always been drawn to one question: why is this harder than it needs to be? It led me from pricing tools and reporting, to the handoffs behind customer orders, to AI. The real work is helping people trust it.</p>
          <p className="actions"><a className="btn" href="#agents">Watch the agents work</a><a className="btn ghost" href={linkedin}>LinkedIn</a><a className="btn ghost" href={github}>GitHub</a></p>
        </div>
          <dl className="stats">
            <div><dt>7</dt><dd>AI agents built in Copilot Studio</dd></div>
            <div><dt>25&ndash;40%</dt><dd>shorter planning and analysis cycles with Copilot</dd></div>
            <div><dt>$550.8K</dt><dd>annual cost avoidance from one process knowledge agent</dd></div>
            <div><dt>80%</dt><dd>faster access to processes and documents with that agent</dd></div>
          </dl>
      </div>
      </header>

      <section id="agents" className="dark">
        <div className="wrap">
          <p className="kicker">Flagship agent workflow</p>
          <h2>How team know-how becomes an answer</h2>
          <p className="sub">Teams record how-to videos and upload them to SharePoint. A second agent turns them into guides, adding images or video where a process is complex. A third orchestrates it all, validating users and enforcing security and company policy.</p>
          <div id="flagship" className="panel"><KnowledgeFlow /></div>
          <p className="note">Illustrative example with invented content. No company data or screens.</p>
          <div className="agent-list">
            {agents.map(({ name, text, Flow }) => (
              <article className="panel" key={name}><h3>{name}</h3><p className="sub">{text}</p><Flow /></article>
            ))}
          </div>
          <p className="arch"><strong>Underneath:</strong> one reusable knowledge architecture. SharePoint, Copilot Studio and retrieval, with access rules and responsible AI controls.</p>
        </div>
      </section>

      <section id="builds" className="light">
        <div className="wrap">
          <p className="kicker">Personal builds</p>
          <h2>I keep my hands on the work</h2>
          <div className="cards">
            {builds.map((b) => (
              <article key={b.name}>
                <h3>{b.name}</h3><p>{b.text}</p><small>{b.stack}</small>
                {(b.live || b.code) && <p className="links">{b.live && <a href={b.live}>Visit</a>}{b.code && <a href={b.code}>Code</a>}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="light alt">
        <div className="wrap">
          <p className="kicker">Experience</p>
          <h2>Operator first, then builder</h2>
          <ol className="timeline">
            {roles.map(([when, org, title, result]) => (
              <li key={org}><span>{when}</span><div><h3>{org}</h3><strong>{title}</strong><p>{result}</p></div></li>
            ))}
          </ol>
          <ul className="creds">{credentials.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </section>

      <footer className="dark end">
        <div className="wrap">
          <h2>Have a workflow that is harder than it needs to be?</h2>
          <p className="actions"><a className="btn" href="mailto:edem07@gmail.com">Email Prince</a><a className="btn ghost" href={linkedin}>LinkedIn</a></p>
        </div>
      </footer>
    </main>
  );
}
