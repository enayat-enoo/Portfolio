import { alsoShipped, freelance, job, specs } from "../data/content";
import SectionHead from "./SectionHead";

export default function Work() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHead
          tag="[ENGINEERING DOSSIER // WORK LOG]"
          aside="CONTRIBUTIONS // PERN & AWS"
          title="Production Track Record"
        />

        <div className="ledger role-grid">
          <div className="cell role-id">
            <p className="label rail-plain">[SYS.ROLE // CORE PLATFORM]</p>
            <h3 className="h-md">
              {job.company} — {job.platform}
            </h3>
            <p className="role-line">
              {job.role}, {job.dates}, {job.place}
            </p>
            <p className="badge label">
              <i className="pip" aria-hidden="true" />
              ACTIVE APPOINTMENT
            </p>
          </div>
          <div className="cell role-sum">
            <p className="body-lg">{job.summary}</p>
            <p className="label stack-line">STACK: {job.stack}</p>
          </div>
        </div>

        <div className="ledger spec-grid">
          {specs.map((s) => (
            <article className="cell spec" key={s.id}>
              <header className="rail label">
                <span>
                  {s.id} // {s.domain}
                </span>
                <span className="rail-cobalt">{s.tag}</span>
              </header>
              <div className="spec-body">
                <h3 className="h-sm">{s.title}</h3>
                <p>{s.body}</p>
                <p className="spec-foot label">{s.foot}</p>
              </div>
            </article>
          ))}

          <article className="cell spec spec-wide">
            <header className="rail label">
              <span>
                {alsoShipped.id} // {alsoShipped.domain}
              </span>
              <span className="rail-cobalt">{alsoShipped.tag}</span>
            </header>
            <div className="spec-body">
              <h3 className="h-sm">{alsoShipped.title}</h3>
              <ul className="dash-list">
                {alsoShipped.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="block freelance">
          <header className="rail label">
            <span>[{freelance.tag}]</span>
            <span className="rail-accent">
              <i className="pip" aria-hidden="true" />
              {freelance.status}
            </span>
          </header>
          <div className="freelance-head">
            <h3 className="h-md">{freelance.role}</h3>
            <p className="role-line">Independent, {freelance.dates}</p>
          </div>
          <div className="ledger flat free-grid">
            {freelance.cells.map((c) => (
              <div className="cell free-cell" key={c.k}>
                <p className="label cobalt">{c.k}</p>
                <h4 className="h-sm">{c.title}</h4>
                <p>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
