import { education, stack } from "../data/content";

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap section-grid">
        <h2 className="section-title">What I work with</h2>

        <div className="section-body">
          <dl className="stack-list">
            {stack.map((s) => (
              <div key={s.layer}>
                <dt>{s.layer}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>

          <h3 className="subhead">Education</h3>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.degree}>
                <div>
                  <p className="edu-degree">{e.degree}</p>
                  <p className="edu-school">{e.school}</p>
                </div>
                <p className="edu-meta">
                  {e.years}. {e.score}.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
