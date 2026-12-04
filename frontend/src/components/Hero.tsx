import { hero, plaques, profile, telemetry } from "../data/content";
import type { Plaque } from "../data/content";

function Arrow() {
  return (
    <svg className="plaque-arrow" viewBox="0 0 40 16" aria-hidden="true">
      <path d="M0 8h36M29 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function PlaqueCell({ p }: { p: Plaque }) {
  return (
    <article className="cell plaque">
      <header className="rail label">
        <span>{p.tag}</span>
        <span className="rail-accent">{p.delta}</span>
      </header>
      <div className="plaque-body">
        <p className="plaque-num" aria-label={`${p.before} to ${p.after}`}>
          <span className="num-before">{p.before}</span>
          <Arrow />
          <span className="num-after">{p.after}</span>
        </p>

        <div className="bars" role="img" aria-label="Bars drawn to scale">
          <span className="label bars-k">Before</span>
          <span className="bar" />
          <span className="label bars-k">After</span>
          <span className="bar bar-after" style={{ ["--ratio" as string]: p.ratio }} />
          <span className="bars-note label">DRAWN TO SCALE</span>
        </div>

        <dl className="deltas">
          {p.rows.map((r) => (
            <div key={r.k}>
              <dt className="label">{r.k} before</dt>
              <dd>{r.before}</dd>
              <dt className="label">{r.k} after</dt>
              <dd className="dd-strong">{r.after}</dd>
            </div>
          ))}
        </dl>

        <p className="cause">
          <span className="label cause-k">Root cause</span>
          {p.cause}
        </p>
      </div>
    </article>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="ledger hero-grid">
          <div className="cell hero-main">
            <ul className="meta-strip label">
              <li>[SYS.DOC // 2026.PROD-RECORD]</li>
              <li>ENGINEER: {profile.name}</li>
              <li>STACK: PERN // RAG // REAL-TIME</li>
              <li className="deployed">
                <i className="pip" aria-hidden="true" />
                DEPLOYED IN PRODUCTION
              </li>
            </ul>
            <p className="discipline label">
              DISCIPLINE: FULL STACK ENGINEERING // PERFORMANCE // AI INTEGRATION
            </p>
            <h1 className="display">{hero.title}</h1>
            <p className="lede">{hero.lede}</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#work">
                [01] EXPLORE PRODUCTION LEDGER
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                GITHUB: @enayat-enoo
              </a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                DIRECT DISPATCH ({profile.email})
              </a>
            </div>
          </div>

          <aside className="cell telemetry" aria-label="Node telemetry">
            <header className="rail label">
              <span>NODE TELEMETRY</span>
              <span>LIVE METRIC SPEC</span>
            </header>
            <dl className="tele-list">
              {telemetry.map((t) => (
                <div key={t.k}>
                  <dt className="label">{t.k}</dt>
                  <dd>{t.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="ledger plaques">
          {plaques.map((p) => (
            <PlaqueCell key={p.tag} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
