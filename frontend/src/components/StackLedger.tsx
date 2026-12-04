import { stackRows } from "../data/content";
import SectionHead from "./SectionHead";

export default function StackLedger() {
  return (
    <section className="section" id="stack">
      <div className="wrap">
        <SectionHead
          tag="[ENGINEERING INVENTORY // AUDIT]"
          aside="STANDARDS & OPERATIONAL PROFICIENCIES"
          title="Technical Capabilities Matrix"
        />
        <table className="matrix">
          <thead>
            <tr className="label">
              <th scope="col">SYSTEM DOMAIN</th>
              <th scope="col">RUNTIME ENGINES & FRAMEWORKS</th>
              <th scope="col">APPLIED IN</th>
              <th scope="col">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {stackRows.map((r) => (
              <tr key={r.id}>
                <th scope="row" className="m-domain">
                  <span className="label cobalt">[{r.id}]</span>
                  <span className="label">{r.domain}</span>
                </th>
                <td data-k="ENGINES">{r.items}</td>
                <td data-k="APPLIED IN">{r.applied}</td>
                <td data-k="STATUS" className="m-status label">
                  <i className="pip" aria-hidden="true" />
                  {r.production ? "IN PRODUCTION" : "PERSONAL"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
