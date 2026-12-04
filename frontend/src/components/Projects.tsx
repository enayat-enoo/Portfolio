import { earlier, projects } from "../data/content";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap section-grid">
        <h2 className="section-title">Projects I built on my own</h2>

        <div className="section-body">
          {projects.map((p) => (
            <article className="project" key={p.name}>
              <div className="project-main">
                <h3 className="project-name">{p.name}</h3>
                <p className="project-what">{p.what}</p>
                <p className="project-proof">{p.proof}</p>
                <p className="stack">{p.stack}</p>
              </div>
              <div className="project-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">
                    Live site
                  </a>
                )}
                <a href={p.source} target="_blank" rel="noreferrer">
                  Source
                </a>
              </div>
            </article>
          ))}

          <article className="project project-minor">
            <div className="project-main">
              <h3 className="project-name-sm">{earlier.name}</h3>
              <p className="project-what">{earlier.what}</p>
            </div>
            <div className="project-links">
              <a href={earlier.source} target="_blank" rel="noreferrer">
                Source
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
