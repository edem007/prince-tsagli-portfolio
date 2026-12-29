import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Bot, Building2, CheckCircle2, Code2,
  ExternalLink, FileCheck2, GraduationCap, Layers3, Mail, MapPin,
  Network, Radar, ShieldCheck, Sparkles, Target, TrendingUp, Wrench,
} from "lucide-react";
import {
  capabilityMatrix, coreCompetencies, credentials, enterpriseAgents, enterpriseImpact,
  experience, operatingModel, outcomes, roleLanes, systems,
} from "./portfolio-data";

export default function Home() {
  return (
    <main id="top">
      <section className="hero-shell">
        <Image src="/ai-command-cockpit.png" alt="" fill priority className="hero-backdrop" sizes="100vw" />
        <div className="hero-scrim" />
        <nav className="site-nav" aria-label="Primary navigation">
          <a className="identity" href="#top" aria-label="Prince Tsagli Jr. — home">
            <Image src="/prince-headshot.jpg" alt="Prince Tsagli Jr." width={40} height={40} className="nav-avatar" />
            <span><strong>Prince Tsagli Jr.</strong><small>AI operator-builder</small></span>
          </a>
          <div className="nav-links">
            <a href="#enterprise-ai">Enterprise AI</a><a href="#systems">Systems</a><a href="#work">Work</a><a href="#method">Method</a><a href="#credentials">Credentials</a>
          </div>
          <a className="nav-contact" href="mailto:edem07@gmail.com">Let&apos;s talk <ArrowUpRight size={15} /></a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> Irving / Dallas, Texas · Open to AI leadership roles</div>
            <h1>I turn operational complexity into <em>AI systems people can trust.</em></h1>
            <p className="hero-lede">Lead Strategic Sales Planning Manager and AI transformation leader. Six Copilot Studio agents deployed at AT&amp;T (the SharePoint process knowledge agent alone: $550.8K in annual cost avoidance), alongside a personally shipped portfolio of agentic workflows, decision systems, and AI-enabled products.</p>
            <div className="hero-actions">
              <a className="primary-action" href="#enterprise-ai">Review the proof <ArrowRight size={17} /></a>
              <a className="secondary-action" href="https://www.linkedin.com/in/prince-tsagli-mba-a1087335/" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={16} /></a>
              <a className="icon-action" href="https://github.com/edem007" target="_blank" rel="noreferrer"><Code2 size={18} /><span className="sr-only">GitHub profile</span></a>
            </div>
            <div className="target-roles" aria-label="Target roles">
              <span>AI Transformation Program Manager</span><span>AI Operations Leader</span>
              <span>Technical Program Manager</span><span>AI Product Operations</span>
            </div>
          </div>
          <div className="hero-stat-grid">
            <div><strong>6</strong><span>enterprise AI agents deployed</span></div>
            <div><strong>$550.8K</strong><span>annual cost avoidance</span></div>
            <div><strong>12</strong><span>AI systems and agents shipped</span></div>
            <div><strong>10+</strong><span>years in enterprise operations</span></div>
          </div>
        </div>
      </section>

      <section className="outcome-ribbon" aria-label="Selected professional outcomes">
        <div className="outcome-intro"><span>Verified work history</span><p>Selected results from the current resume</p></div>
        {outcomes.map((item) => <div className="outcome-item" key={item.source}><strong>{item.value}</strong><p>{item.label}</p><span>{item.source}</span></div>)}
      </section>

      <section className="section-wrap" aria-labelledby="positioning-title">
        <SectionIntro icon={<Target size={15} />} kicker="Positioning" title="The bridge between strategy decks and working systems." id="positioning-title">
          The differentiator is not tool familiarity. It is the ability to frame the decision, align the people, build the control layer, ship the workflow, and measure what changed.
        </SectionIntro>
        <div className="lane-grid">
          {roleLanes.map((lane) => {
            const Icon = lane.icon;
            return <article className="lane-card" key={lane.title}><Icon size={25} /><h3>{lane.title}</h3><p>{lane.text}</p><span>{lane.proof}</span></article>;
          })}
        </div>
      </section>

      <section id="enterprise-ai" className="section-wrap" aria-labelledby="enterprise-title">
        <SectionIntro icon={<Bot size={15} />} kicker="Enterprise AI portfolio" title="Six AI agents delivered inside AT&T Sales Planning." id="enterprise-title">
          Designed and deployed with Microsoft Copilot Studio, SharePoint, and Responsible AI governance principles across the GES organization. Each agent solves a named operating problem and carries tracked business value. These are internal enterprise systems, so the work is documented here rather than publicly linked.
        </SectionIntro>

        <div className="impact-band" aria-label="Enterprise AI portfolio impact">
          {enterpriseImpact.map((item) => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
        </div>

        <div className="agent-grid">
          {enterpriseAgents.map((agent, index) => (
            <article className={`agent-card${agent.featured ? " agent-card-featured" : ""}`} key={agent.name}>
              <div className="system-card-topline"><span className="system-index">0{index + 1}</span><span className="agent-org">{agent.org}</span><span className="system-stage">{agent.stage}</span></div>
              <p className="system-type">{agent.type}</p><h3>{agent.name}</h3>
              <dl className="proof-definition">
                <div><dt>Business challenge</dt><dd>{agent.challenge}</dd></div>
                <div><dt>Solution</dt><dd>{agent.solution}</dd></div>
              </dl>
              <div className="evidence-block"><span>Impact</span><ul>{agent.impact.map((item) => <li key={item}><CheckCircle2 size={15} /> {item}</li>)}</ul></div>
              <div className="system-footer">
                <div className="stack-chips" aria-label={`${agent.name} technology stack`}>{agent.stack.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="exec-summary">
          <div>
            <span className="section-kicker"><FileCheck2 size={15} /> Executive summary</span>
            <p>Designed and deployed six AI-powered business solutions using Microsoft Copilot Studio, SharePoint, and Responsible AI governance principles—delivering $550,800 in annual cost avoidance, accelerated onboarding, standardized knowledge management, automated executive reporting, improved employee self-service, and an enterprise-ready AI architecture that turns operational knowledge into scalable business intelligence.</p>
          </div>
          <div className="competency-block">
            <span>Core competencies demonstrated</span>
            <div className="competency-chips">{coreCompetencies.map((item) => <span key={item}>{item}</span>)}</div>
          </div>
        </div>
      </section>

      <section id="systems" className="section-wrap" aria-labelledby="systems-title">
        <SectionIntro icon={<Layers3 size={15} />} kicker="Independent builds" title="Proof you can inspect—not a list of tools." id="systems-title">
          Each case shows the problem, system boundary, implementation choices, and evidence available today. Public links are included where the work is shareable.
        </SectionIntro>
        <div className="system-grid">
          {systems.map((system, index) => (
            <article className={`system-card${system.featured ? " system-card-featured" : ""}`} key={system.name}>
              <div className="system-card-topline"><span className="system-index">0{index + 1}</span><span className="system-stage">{system.stage}</span></div>
              <p className="system-type">{system.type}</p><h3>{system.name}</h3><p className="system-summary">{system.summary}</p>
              <dl className="proof-definition"><div><dt>Problem</dt><dd>{system.problem}</dd></div><div><dt>What I built</dt><dd>{system.built}</dd></div></dl>
              <div className="evidence-block"><span>Evidence</span><ul>{system.evidence.map((item) => <li key={item}><CheckCircle2 size={15} /> {item}</li>)}</ul></div>
              <div className="system-footer">
                <div className="stack-chips" aria-label={`${system.name} technology stack`}>{system.stack.map((item) => <span key={item}>{item}</span>)}</div>
                {(system.live || system.repo || system.demoHref) && <div className="system-links">
                  {system.live && <a href={system.live} target="_blank" rel="noreferrer">{system.liveLabel ?? "Live"} <ExternalLink size={14} aria-hidden="true" /></a>}
                  {system.demoHref && <a href={system.demoHref}>Staffing intake demo <ArrowRight size={14} aria-hidden="true" /></a>}
                  {system.repo && <a href={system.repo} target="_blank" rel="noreferrer">Code <Code2 size={14} /></a>}
                </div>}
              </div>
            </article>
          ))}
        </div>
        <article id="nexlev-staffing-demo" className="staffing-demo" aria-labelledby="staffing-demo-title" tabIndex={-1}>
          <p className="staffing-demo-label">NexLev demo · Fictional data</p>
          <h3 id="staffing-demo-title">From a staffing inbox to a recruiter queue</h3>
          <p>This Microsoft 365 simulation shows how a staffing team could turn an emailed job order into a task with a named owner. Power Automate checks the Outlook intake for required fields, a reviewer approves complete orders in Teams, and SharePoint records the decision and the recruiting owner.</p>
          <dl className="staffing-demo-outcomes">
            <div><dt>Approved: Irving fiber technician</dt><dd>The order has the required details. A reviewer approves it in Teams, then the workflow assigns a recruiting owner and records the approval in SharePoint.</dd></div>
            <div><dt>Held: Dallas field technician</dt><dd>The bill rate is missing. The order stays in the exception log. No recruiter is assigned and no client email is sent.</dd></div>
          </dl>
          <p className="staffing-demo-note">Illustrative demo only. No client data, live Microsoft 365 connections, or measured client results.</p>
        </article>
      </section>

      <section id="work" className="section-wrap" aria-labelledby="work-title">
        <SectionIntro icon={<Building2 size={15} />} kicker="Professional track record" title="A business operator before—and alongside—the AI portfolio." id="work-title">
          This work history is the foundation: commercial accountability, data fluency, cross-functional leadership, and process change under real operating constraints.
        </SectionIntro>
        <div className="experience-list">
          {experience.map((job, index) => (
            <article className="experience-row" key={`${job.company}-${job.period}`}>
              <div className="experience-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="experience-heading"><p>{job.period}</p><h3>{job.company}</h3><strong>{job.role}</strong><span><MapPin size={13} /> {job.location}</span></div>
              <div className="experience-body"><p>{job.summary}</p><div className="result-callout"><TrendingUp size={17} /><span><small>Documented result</small>{job.result}</span></div></div>
              <div className="experience-transfer"><span>AI-role transfer</span><p>{job.transfer}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="method" className="method-shell" aria-labelledby="method-title">
        <div className="section-wrap method-inner">
          <div className="method-copy">
            <span className="section-kicker"><ShieldCheck size={15} /> Operating method</span>
            <h2 id="method-title">AI transformation needs a control system, not a demo day.</h2>
            <p>My delivery model connects strategy, governance, implementation, and adoption: explicit decisions, bounded automation, observable state, and measurable value.</p>
            <div className="method-principles">
              <span><FileCheck2 size={16} /> Human accountability at consequential decisions</span>
              <span><Radar size={16} /> Observable state and honest failure reporting</span>
              <span><Network size={16} /> Clear ownership across people, model, and system</span>
              <span><Wrench size={16} /> Small reversible changes with verification gates</span>
            </div>
          </div>
          <div className="method-steps">{operatingModel.map(([step, title, text]) => <article key={step}><span>{step}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        </div>
      </section>

      <section className="section-wrap" aria-labelledby="matrix-title">
        <SectionIntro icon={<Sparkles size={15} />} kicker="Evidence matrix" title="The same capabilities show up at work and in the build portfolio." id="matrix-title">
          The technical portfolio is not disconnected experimentation. It extends a long-standing operating pattern into modern AI systems.
        </SectionIntro>
        <div className="matrix-wrap">
          <div className="matrix-row matrix-head" aria-hidden="true"><span>Capability</span><span>Enterprise evidence</span><span>Build evidence</span></div>
          {capabilityMatrix.map(([capability, work, build]) => <div className="matrix-row" key={capability}><strong>{capability}</strong><p>{work}</p><p>{build}</p></div>)}
        </div>
      </section>

      <section id="credentials" className="section-wrap credentials-grid" aria-labelledby="credentials-title">
        <div><span className="section-kicker"><GraduationCap size={15} /> Education & credentials</span><h2 id="credentials-title">Business depth, delivery discipline, and continuous AI learning.</h2><p className="credentials-copy">Formal business education and enterprise delivery experience are paired with current, applied learning in Copilot, agent systems, workflow automation, and AI/ML problem framing.</p></div>
        <div className="credential-list">{credentials.map((item) => <div key={item}><BadgeCheck size={18} /><span>{item}</span></div>)}</div>
      </section>

      <section className="section-wrap closing-wrap">
        <div className="closing-card">
          <div><span className="section-kicker"><Mail size={15} /> Start a conversation</span><h2>Looking for an operator who can align the room—and build the proof?</h2><p>I’m focused on AI transformation, technical program leadership, AI operations, and product-operations roles where outcomes, governance, and hands-on execution matter.</p></div>
          <div className="closing-actions"><a className="primary-action" href="mailto:edem07@gmail.com">Email Prince <ArrowUpRight size={17} /></a><a className="secondary-action" href="https://www.linkedin.com/in/prince-tsagli-mba-a1087335/" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={16} /></a><a className="secondary-action" href="https://github.com/edem007" target="_blank" rel="noreferrer">GitHub <Code2 size={16} /></a></div>
        </div>
        <footer><span>Prince Tsagli Jr. · Irving, Texas</span><span>Enterprise operator · AI systems builder · MBA</span></footer>
      </section>
    </main>
  );
}

function SectionIntro({ icon, kicker, title, id, children }: { icon: React.ReactNode; kicker: string; title: string; id: string; children: React.ReactNode }) {
  return <div className="section-intro split-intro"><div><span className="section-kicker">{icon} {kicker}</span><h2 id={id}>{title}</h2></div><p>{children}</p></div>;
}

