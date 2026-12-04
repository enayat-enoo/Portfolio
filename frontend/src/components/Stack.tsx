
import { stackRows, thesis } from "../data/content";

export default function Stack() {
  return (
    <section className="section" id="stack">
      <div className="wrap section-grid">
        <h2 className="section-title">What I work with</h2>

        <div className="section-body">
          <dl className="stack-list">
            {stackRows.map((s) => (
              <div key={s.id}>
                <dt>{s.domain}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>

          <h3 className="subhead">Education</h3>

          <ul className="edu">
            <li>
              <div>
                <p className="edu-degree">
                  {thesis.programme}
                </p>
                <p className="edu-school">
                  {thesis.school}
                </p>
              </div>

              <p className="edu-meta">
                {thesis.years}. {thesis.cgpa}.
              </p>
            </li>

            <li>
              <div>
                <p className="edu-degree">
                  {thesis.prior.degree}
                </p>
                <p className="edu-school">
                  {thesis.prior.school}
                </p>
              </div>

              <p className="edu-meta">
                {thesis.prior.years}. {thesis.prior.cgpa}.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
