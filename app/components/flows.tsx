import type { CSSProperties, ReactNode } from "react";

/* All motion is CSS on one 9 second loop. Every example below is invented. */
const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function Pipe({ at }: { at: number }) {
  return (
    <div className="pipe" aria-hidden="true">
      <i style={d(at)} /><i style={d(at + 0.35)} /><i style={d(at + 0.7)} />
    </div>
  );
}

function Node({ at, step, title, children }: { at: number; step: string; title: string; children: ReactNode }) {
  return (
    <div className="node" style={d(at)}>
      <span className="node-step">{step}</span>
      <strong>{title}</strong>
      <div className="node-body">{children}</div>
    </div>
  );
}

function Database({ label }: { label: string }) {
  return (
    <div className="db" role="img" aria-label={label}>
      <span className="db-top" />
      {[0, 1, 2].map((n) => <span className="db-slice" key={n} style={d(n * 0.3)} />)}
      <em>{label}</em>
    </div>
  );
}

export function KnowledgeFlow() {
  return (
    <div className="orch">
      <div className="orch-bar">
        <span className="node-step">Agent 3 &middot; Orchestrator</span>
        <strong>Runs the whole process and keeps it secure</strong>
        <p>
          <span style={d(3.9)}>User verified</span>
          <span style={d(4.5)}>Access checked</span>
          <span style={d(5.1)}>Company policy applied</span>
        </p>
      </div>
      <h4>Building the library</h4>
      <div className="flow">
        <Node at={0} step="Team" title="How-to videos">
          <div className="video" role="img" aria-label="A recorded how-to video"><i /><b style={d(0)} /></div>
        </Node>
        <Pipe at={0.6} />
        <Node at={1.4} step="Upload" title="SharePoint">
          <Database label="SharePoint library" />
        </Node>
        <Pipe at={2} />
        <Node at={2.8} step="Agent 2" title="Turns video into a guide">
          <div className="lines">{[92, 78, 64].map((w, n) => <b key={w} style={{ ...d(3 + n * 0.3), width: `${w}%` }} />)}</div>
          <p className="media" style={d(3.9)}><span>Image</span><span>Clip</span></p>
          <p className="cite" style={d(4.1)}>Added where a step is complex. Saved back to SharePoint.</p>
        </Node>
      </div>
      <h4>Answering a question</h4>
      <div className="flow">
        <Node at={3.4} step="Employee" title="Question">
          <p className="bubble">&ldquo;How do I set up a new vendor request?&rdquo;</p>
        </Node>
        <Pipe at={4} />
        <Node at={4.8} step="Agent 3" title="Checks the user">
          <ul className="docs">
            <li className="hit" style={d(4.9)}>Identity</li>
            <li className="hit" style={d(5.2)}>Permission</li>
            <li className="hit" style={d(5.5)}>Policy</li>
          </ul>
        </Node>
        <Pipe at={5.7} />
        <Node at={6.5} step="Agent 1" title="Finds the guide">
          <ul className="docs">
            <li>Travel guide</li>
            <li className="hit" style={d(6.7)}>Vendor setup guide</li>
            <li>Onboarding notes</li>
          </ul>
        </Node>
        <Pipe at={7.1} />
        <Node at={7.9} step="Answer" title="Steps, with source">
          <ol className="steps">
            <li style={d(8)}>Open the request form</li>
            <li style={d(8.3)}>Attach the tax form</li>
            <li style={d(8.6)}>Send for approval</li>
          </ol>
          <p className="cite" style={d(8.9)}>Source: Vendor setup guide, with clip</p>
        </Node>
      </div>
    </div>
  );
}

export function DraftFlow() {
  return (
    <div className="flow flow-mini">
      <Node at={0} step="In" title="Notes and recordings">
        <div className="wave">{Array.from({ length: 14 }, (_, n) => <b key={n} style={d((n % 5) * 0.18)} />)}</div>
      </Node>
      <Pipe at={1} />
      <Node at={2} step="AI" title="Draft SOP">
        <div className="lines">{[92, 74, 86, 58].map((w, n) => <b key={w} style={{ ...d(2.2 + n * 0.45), width: `${w}%` }} />)}</div>
      </Node>
      <Pipe at={4} />
      <Node at={5} step="Person" title="Review, publish">
        <p className="stamp" style={d(6)}>Approved</p>
      </Node>
    </div>
  );
}

const points = [[20, 24], [72, 18], [80, 64], [30, 70], [62, 34], [44, 82], [86, 30], [16, 52], [66, 76], [36, 36]];

export function AnalyticsFlow() {
  return (
    <div className="flow flow-mini">
      <Node at={0} step="In" title="Team data">
        <Database label="Sample records" />
      </Node>
      <Pipe at={1} />
      <Node at={2} step="AI" title="Clean and sort">
        <div className="lines">{[80, 80, 80, 80].map((w, n) => <b key={n} style={{ ...d(2 + n * 0.4), width: `${w}%` }} />)}</div>
      </Node>
      <Pipe at={3.6} />
      <Node at={4.6} step="Out" title="Quadrant view">
        <div className="quad">{points.map(([x, y], n) => <b key={n} style={{ ...d(4.8 + n * 0.18), left: `${x}%`, top: `${y}%` }} />)}</div>
      </Node>
    </div>
  );
}

export function PolicyFlow() {
  return (
    <div className="flow flow-mini">
      <Node at={0} step="In" title="Policy question">
        <p className="bubble">&ldquo;Does this order count toward my goal?&rdquo;</p>
      </Node>
      <Pipe at={1} />
      <Node at={2} step="AI" title="Check approved policy">
        <Database label="Policy library" />
      </Node>
      <Pipe at={3.6} />
      <Node at={4.6} step="Out" title="Answer or hand off">
        <p className="chip ok" style={d(5)}>Clear rule: answer with source</p>
        <p className="chip" style={d(6.4)}>Unclear: send to a person</p>
      </Node>
    </div>
  );
}

export function CoachFlow() {
  return (
    <div className="flow flow-mini">
      <Node at={0} step="In" title="Skills today">
        <div className="bars">{[70, 45, 30].map((w, n) => <b key={w} style={{ ...d(n * 0.3), width: `${w}%` }} />)}</div>
      </Node>
      <Pipe at={1} />
      <Node at={2} step="AI" title="Compare with demand">
        <div className="bars teal">{[85, 80, 75].map((w, n) => <b key={n} style={{ ...d(2.2 + n * 0.3), width: `${w}%` }} />)}</div>
      </Node>
      <Pipe at={3.6} />
      <Node at={4.6} step="Out" title="Learning plan">
        <ol className="steps">
          <li style={d(4.8)}>Take a course</li>
          <li style={d(5.5)}>Build a project</li>
          <li style={d(6.2)}>Show the proof</li>
        </ol>
      </Node>
    </div>
  );
}
