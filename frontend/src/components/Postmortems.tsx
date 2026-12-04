import { Fragment, useEffect, useRef, useState } from "react";
import { faults, postmortemNote, stages } from "../data/content";
import SectionHead from "./SectionHead";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The one animated moment: when the panel scrolls into view, a message travels the
 * inbound mail path once and the three production faults appear as it passes them.
 */
export default function Postmortems() {
  const [lit, setLit] = useState(() => (reducedMotion() ? stages.length : 0));
  const [armed, setArmed] = useState(reducedMotion);
  const [run, setRun] = useState(0);
  const [activeId, setActiveId] = useState(faults[0].id);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (armed) return;
    const el = panel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [armed]);

  useEffect(() => {
    if (!armed || reducedMotion()) return;
    const timer = window.setInterval(() => {
      setLit((n) => {
        if (n >= stages.length) {
          window.clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, 460);
    return () => window.clearInterval(timer);
  }, [armed, run]);

  const replay = () => {
    setLit(0);
    setRun((r) => r + 1);
  };

  const active = faults.find((f) => f.id === activeId) ?? faults[0];

  return (
    <section className="section" id="postmortems">
      <div className="wrap">
        <SectionHead
          tag="[SYSTEMS FIELD // POSTMORTEMS]"
          aside="PRODUCTION INCIDENT RECORD"
          title="Architecture & Postmortems"
        />

        <div className="chassis" ref={panel}>
          <header className="rail rail-dark label">
            <span>[SPEC 06 // INCIDENT LOG]</span>
            <button type="button" className="btn btn-dark btn-sm" onClick={replay}>
              [R] REPLAY
            </button>
          </header>

          <div className="chassis-intro">
            <h3 className="h-md">SES → S3 → SNS → Webhook pipeline stabilisation</h3>
            <p>{postmortemNote}</p>
          </div>

          <ol className="pipe" aria-label="Inbound mail path">
            {stages.map((stage, i) => {
              const fault = faults.find((f) => f.link === i);
              const last = i === stages.length - 1;
              return (
                <Fragment key={stage.id}>
                  <li className={`stage${lit > i ? " is-lit" : ""}`}>
                    <span className="stage-name label">{stage.name}</span>
                    <span className="stage-note">{stage.note}</span>
                  </li>
                  {!last && (
                    <li role="presentation" className={`link${lit > i + 1 ? " is-lit" : ""}`}>
                      {fault && (
                        <button
                          type="button"
                          className={`flag${lit > i + 1 ? " is-shown" : ""}${
                            activeId === fault.id ? " is-active" : ""
                          }`}
                          aria-label={`Show incident: ${fault.title}`}
                          onClick={() => setActiveId(fault.id)}
                        >
                          !
                        </button>
                      )}
                    </li>
                  )}
                </Fragment>
              );
            })}
          </ol>

          <div className="ftabs" role="group" aria-label="Incidents">
            {faults.map((f, i) => (
              <button
                key={f.id}
                type="button"
                className="ftab label"
                aria-pressed={activeId === f.id}
                onClick={() => setActiveId(f.id)}
              >
                [0{i + 1}] {f.title}
              </button>
            ))}
          </div>

          <div className="overlay" aria-live="polite">
            <div>
              <h4 className="label">WHAT WENT WRONG</h4>
              <p>{active.broke}</p>
            </div>
            <div>
              <h4 className="label">WHAT I CHANGED</h4>
              <p>{active.changed}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
