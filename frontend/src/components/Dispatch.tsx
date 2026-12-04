import { useState } from "react";
import { dispatch, profile } from "../data/content";

function CopyButton({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.setTimeout(() => setDone(false), 1600);
    } catch {
      /* clipboard blocked: the value is still selectable on the page */
    }
  };
  return (
    <button type="button" className="copy label" onClick={copy} aria-label={`Copy ${label}`}>
      {done ? "COPIED" : "COPY"}
    </button>
  );
}

export default function Dispatch() {
  return (
    <section className="dispatch" id="dispatch">
      <div className="wrap">
        <div className="dispatch-grid">
          <div className="dispatch-main">
            <p className="label d-tag">[COMMUNICATION DISPATCH TERMINAL]</p>
            <p className="label d-link">
              <i className="pip" aria-hidden="true" />
              TRANSMISSION LINK: OPEN FOR FULL-TIME APPOINTMENTS
            </p>
            <h2 className="d-title">{dispatch.title}</h2>
            <p className="d-body">{dispatch.body}</p>
            <div className="cta-row">
              <a className="btn btn-light" href={`mailto:${profile.email}`}>
                TRANSMIT DISPATCH VIA EMAIL
              </a>
              <a className="btn btn-dark" href={profile.linkedin} target="_blank" rel="noreferrer">
                LINKEDIN NETWORK
              </a>
            </div>
          </div>

          <div className="channels">
            <p className="label channels-head">IDENTITY CHANNELS</p>
            <dl>
              <div>
                <dt className="label">PRIMARY RFC-822</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <CopyButton text={profile.email} label="email address" />
                </dd>
              </div>
              <div>
                <dt className="label">TELEPHONY (DIRECT)</dt>
                <dd>
                  <a href={profile.phoneHref}>{profile.phone}</a>
                  <CopyButton text={profile.phone} label="phone number" />
                </dd>
              </div>
              <div>
                <dt className="label">CANONICAL DOMAIN</dt>
                <dd>
                  <span>{profile.domain}</span>
                </dd>
              </div>
              <div>
                <dt className="label">CODE FORGE</dt>
                <dd>
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    {profile.githubLabel}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">PROFESSIONAL NETWORK</dt>
                <dd>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    {profile.linkedinLabel}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <footer className="foot">
          <div>
            <p className="label foot-k">ARCHIVAL REF</p>
            <p>MD ENAYAT ANSARI // 2026 // ASIA/KOLKATA (IST)</p>
          </div>
          <div>
            <p className="label foot-k">TEMPORAL & TELEMETRY</p>
            <p>TZ: ASIA/KOLKATA [UTC+05:30]</p>
            <p>BUILD: {__BUILD_DATE__}</p>
            <p>STACK: REACT + VITE</p>
          </div>
          <div>
            <p className="label foot-k">DISPATCH NODES</p>
            <p>[NODE 01] GITHUB // @enayat-enoo</p>
            <p>[NODE 02] LINKEDIN // {profile.linkedinLabel}</p>
            <p>[NODE 03] RFC-822 // {profile.email}</p>
          </div>
        </footer>
        <p className="label foot-end">
          © 2026 {profile.name} // DESIGN SPECIFICATION: SWISS LEDGER MATRIX // 12-COL
        </p>
      </div>
    </section>
  );
}
