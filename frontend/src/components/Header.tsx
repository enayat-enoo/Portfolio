import { useEffect, useState } from "react";
import { nav, profile } from "../data/content";

const istTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(new Date());

export default function Header() {
  const [time, setTime] = useState(istTime);

  useEffect(() => {
    const id = window.setInterval(() => setTime(istTime()), 20000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="hdr">
      <div className="tick">
        <div className="wrap tick-row">
          <a className="tick-name" href="#top">
            {profile.name}
          </a>
          <span className="tick-item">
            <i className="pip" aria-hidden="true" />
            SYS: OPERATIONAL / OPEN FOR ROLES
          </span>
          <span className="tick-item hide-sm">IST {time} [UTC+5:30]</span>
          <span className="tick-item hide-md">BUILD {__BUILD_DATE__}</span>
          <span className="tick-actions">
            <a className="btn btn-primary btn-sm" href="#dispatch">
              DISPATCH MSG
            </a>
            <a
              className="btn btn-ghost btn-sm"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              RESUME.PDF
            </a>
          </span>
        </div>
      </div>
      <nav className="hdr-nav" aria-label="Sections">
        <div className="wrap hdr-nav-row">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
