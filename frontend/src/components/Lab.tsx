import { projects } from "../data/content";
import type { Project } from "../data/content";
import SectionHead from "./SectionHead";

/* Small schematics. They show the idea of each system, not measured data. */

function ChatSchematic() {
  return (
    <svg viewBox="0 0 300 120" className="schem" role="img" aria-label="Two peers connected directly by WebRTC, both signalling through a Socket.IO server">
      <rect x="8" y="10" width="76" height="36" className="sv-box" />
      <text x="46" y="32" textAnchor="middle" className="sv-text">PEER A</text>
      <rect x="216" y="10" width="76" height="36" className="sv-box" />
      <text x="254" y="32" textAnchor="middle" className="sv-text">PEER B</text>
      <line x1="84" y1="28" x2="216" y2="28" className="sv-acc" />
      <text x="150" y="21" textAnchor="middle" className="sv-small">WebRTC A/V</text>
      <rect x="106" y="78" width="88" height="32" className="sv-box sv-ink" />
      <text x="150" y="98" textAnchor="middle" className="sv-text sv-inv">SOCKET.IO</text>
      <line x1="46" y1="46" x2="112" y2="78" className="sv-dash" />
      <line x1="254" y1="46" x2="188" y2="78" className="sv-dash" />
      <text x="8" y="104" className="sv-small">signalling</text>
    </svg>
  );
}

function CacheSchematic() {
  return (
    <svg viewBox="0 0 300 120" className="schem" role="img" aria-label="A client reads from a Redis cache, which sits in front of PostgreSQL">
      <rect x="6" y="40" width="68" height="36" className="sv-box" />
      <text x="40" y="62" textAnchor="middle" className="sv-text">CLIENT</text>
      <rect x="116" y="40" width="68" height="36" className="sv-box sv-hot" />
      <text x="150" y="62" textAnchor="middle" className="sv-text sv-inv">REDIS</text>
      <rect x="226" y="40" width="68" height="36" className="sv-box" />
      <text x="260" y="62" textAnchor="middle" className="sv-text">POSTGRES</text>
      <line x1="74" y1="58" x2="116" y2="58" className="sv-line" />
      <line x1="184" y1="58" x2="226" y2="58" className="sv-dash" />
      <text x="95" y="50" textAnchor="middle" className="sv-small">reads</text>
      <text x="205" y="50" textAnchor="middle" className="sv-small">fewer</text>
      <text x="150" y="108" textAnchor="middle" className="sv-small">threshold alerts out over Socket.IO</text>
    </svg>
  );
}

function SlotsSchematic() {
  return (
    <svg viewBox="0 0 300 120" className="schem" role="img" aria-label="Two requests target the same slot, and only one booking succeeds">
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={20 + i * 54}
          y="72"
          width="44"
          height="32"
          className={i === 2 ? "sv-box sv-ink" : "sv-box"}
        />
      ))}
      <text x="150" y="92" textAnchor="middle" className="sv-small sv-inv">SLOT</text>
      <line x1="90" y1="34" x2="142" y2="72" className="sv-acc" />
      <line x1="210" y1="34" x2="158" y2="72" className="sv-dash" />
      <text x="90" y="12" textAnchor="middle" className="sv-text">REQ A</text>
      <text x="210" y="12" textAnchor="middle" className="sv-text">REQ B</text>
      <text x="90" y="25" textAnchor="middle" className="sv-small">booked</text>
      <text x="210" y="25" textAnchor="middle" className="sv-small">rejected</text>
    </svg>
  );
}

function Schematic({ kind }: { kind: Project["schematic"] }) {
  if (kind === "chat") return <ChatSchematic />;
  if (kind === "cache") return <CacheSchematic />;
  return <SlotsSchematic />;
}

export default function Lab() {
  return (
    <section className="section" id="lab">
      <div className="wrap">
        <SectionHead
          tag="[SYSTEMS LAB // SCHEMATICS]"
          aside="PEER-TO-PEER // CACHES // ATOMIC WRITES"
          title="Architectural Case Studies"
        />
        <div className="ledger lab-grid">
          {projects.map((p) => (
            <article className="cell lab" key={p.id}>
              <header className="rail label">
                <span>
                  [{p.id} // {p.tag}]
                </span>
              </header>
              <div className="lab-body">
                <p className="metric label">{p.metric}</p>
                <h3 className="h-md">{p.name}</h3>
                <p className="lab-sub">{p.subtitle}</p>
                <p className="label cobalt">{p.stack}</p>
                <p>{p.body}</p>
                <figure className="schem-frame">
                  <Schematic kind={p.schematic} />
                  <figcaption className="label">SCHEMATIC</figcaption>
                </figure>
                <ul className="dash-list">
                  {p.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="lab-links">
                  <a className="btn btn-primary btn-sm" href={p.live} target="_blank" rel="noreferrer">
                    LIVE DEMO
                  </a>
                  <a className="btn btn-ghost btn-sm" href={p.repo} target="_blank" rel="noreferrer">
                    [VIEW REPO]
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
