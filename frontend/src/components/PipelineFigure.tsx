import { Fragment, useEffect, useState } from "react";
import { faults, stages } from "../data/content";

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The one animated moment on the page: a message travels the inbound mail path once,
 * and the three places it broke in production appear as it passes them.
 */
export default function PipelineFigure() {
  const [lit, setLit] = useState(() => (reducedMotion() ? stages.length : 0));
  const [run, setRun] = useState(0);
  const [activeId, setActiveId] = useState(faults[0].id);

  useEffect(() => {
    if (reducedMotion()) return;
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
  }, [run]);

  const replay = () => {
    setLit(0);
    setRun((r) => r + 1);
  };

  const active = faults.find((f) => f.id === activeId) ?? faults[0];

  return (
    <figure className="figure" aria-labelledby="fig-title">
      <figcaption className="figure-head">
        <div>
          <h2 id="fig-title" className="figure-title">
            Inbound mail in VLIV HRMS
          </h2>
          <p className="figure-sub">
            A message takes this path from sender to inbox. Three links broke
            in production. I fixed all three.
          </p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={replay}>
          Replay
        </button>
      </figcaption>

      <ol className="pipe">
        {stages.map((stage, i) => {
          const fault = faults.find((f) => f.link === i);
          const last = i === stages.length - 1;
          return (
            <Fragment key={stage.id}>
              <li className={`stage${lit > i ? " is-lit" : ""}`}>
                <span className="stage-name">{stage.name}</span>
                <span className="stage-note">{stage.note}</span>
              </li>
              {!last && (
                <li
                  role="presentation"
                  className={`link${lit > i + 1 ? " is-lit" : ""}`}
                >
                  {fault && (
                    <button
                      type="button"
                      className={`flag${lit > i + 1 ? " is-shown" : ""}${
                        activeId === fault.id ? " is-active" : ""
                      }`}
                      aria-label={`Show what broke: ${fault.title}`}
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

      <div className="faults" role="group" aria-label="What broke">
        {faults.map((f) => (
          <button
            key={f.id}
            type="button"
            className="fault-tab"
            aria-pressed={activeId === f.id}
            onClick={() => setActiveId(f.id)}
          >
            <span className="fault-sq" aria-hidden="true" />
            {f.title}
          </button>
        ))}
      </div>

      <div className="fault-detail" aria-live="polite">
        <div>
          <h3>What went wrong</h3>
          <p>{active.broke}</p>
        </div>
        <div>
          <h3>What I changed</h3>
          <p>{active.changed}</p>
        </div>
      </div>
    </figure>
  );
}
