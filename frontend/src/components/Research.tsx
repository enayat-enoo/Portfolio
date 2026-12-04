import { thesis } from "../data/content";
import SectionHead from "./SectionHead";

/** N Node instances, each with clients, joined by one Redis Pub/Sub backplane. */
function Topology() {
  const xs = [14, 110, 206];
  return (
    <svg
      className="topology"
      viewBox="0 0 300 200"
      role="img"
      aria-label="Three Node.js instances, each serving two clients, connected through one Redis Pub/Sub backplane"
    >
      {xs.map((x) => (
        <g key={x}>
          <circle cx={x + 24} cy={16} r={8} className="tp-client" />
          <circle cx={x + 58} cy={16} r={8} className="tp-client" />
          <line x1={x + 24} y1={24} x2={x + 41} y2={64} className="tp-line" />
          <line x1={x + 58} y1={24} x2={x + 41} y2={64} className="tp-line" />
          <rect x={x} y={64} width={82} height={40} className="tp-node" />
          <text x={x + 41} y={89} textAnchor="middle" className="tp-text">NODE.JS</text>
          <line x1={x + 41} y1={104} x2={x + 41} y2={150} className="tp-bus" />
        </g>
      ))}
      <rect x={14} y={150} width={274} height={36} className="tp-redis" />
      <text x={151} y={173} textAnchor="middle" className="tp-text tp-inv">REDIS PUB/SUB BACKPLANE</text>
    </svg>
  );
}

export default function Research() {
  return (
    <section className="section" id="research">
      <div className="wrap">
        <SectionHead
          tag="[GRADUATE RESEARCH ARCHIVE]"
          aside={`${thesis.cgpa} // RADHARAMAN (${thesis.years})`}
          title="M.Tech Thesis & Scaling Benchmarks"
        />

        <div className="ledger research-grid">
          <div className="cell research-main">
            <header className="rail label">
              <span>THESIS TITLE SPECIFICATION</span>
            </header>
            <div className="research-body">
              <blockquote className="thesis-title">“{thesis.title}”</blockquote>
              <p>{thesis.body}</p>

              <dl className="facts">
                <div>
                  <dt className="label">[01] PROGRAMME</dt>
                  <dd>
                    {thesis.programme}, {thesis.years}. {thesis.cgpa}.
                  </dd>
                </div>
                <div>
                  <dt className="label">[02] INSTITUTION</dt>
                  <dd>{thesis.school}</dd>
                </div>
                <div>
                  <dt className="label">[03] ACADEMIC PEDIGREE</dt>
                  <dd>
                    {thesis.prior.degree}, {thesis.prior.years}. {thesis.prior.cgpa}.{" "}
                    {thesis.prior.school}.
                  </dd>
                </div>
              </dl>

              {thesis.results.length > 0 && (
                <table className="results">
                  <tbody>
                    {thesis.results.map((r) => (
                      <tr key={r.label}>
                        <th scope="row">{r.label}</th>
                        <td>{r.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          <figure className="cell research-fig chassis">
            <header className="rail rail-dark label">
              <span>TOPOLOGY</span>
              <span>N NODES // ONE BACKPLANE</span>
            </header>
            <div className="research-svg">
              <Topology />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
