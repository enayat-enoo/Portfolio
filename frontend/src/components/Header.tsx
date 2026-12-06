import { useEffect, useState } from "react";
import { nav, profile } from "../data/content";

const istTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(new Date());

type Theme = "light" | "dark";

const readTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

function ThemeIcon({ dark }: { dark: boolean }) {
  // Shows the mode you will switch to: a sun in dark mode, a moon in light mode.
  return dark ? (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="3" fill="currentColor" />
      <path d="M8 0.5v2.2M8 13.3v2.2M0.5 8h2.2M13.3 8h2.2M2.7 2.7l1.6 1.6M11.7 11.7l1.6 1.6M2.7 13.3l1.6-1.6M11.7 4.3l1.6-1.6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13.5 9.6A6 6 0 0 1 6.4 2.5a6 6 0 1 0 7.1 7.1z" fill="currentColor" />
    </svg>
  );
}

export default function Header() {
  const [time, setTime] = useState(istTime);
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "dark" ? "#0D1117" : "#F4F3EE");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage blocked: the choice still applies for this visit */
    }
    setTheme(next);
  };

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
            <button
              type="button"
              className="btn btn-ghost btn-sm theme-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              <ThemeIcon dark={theme === "dark"} />
            </button>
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
