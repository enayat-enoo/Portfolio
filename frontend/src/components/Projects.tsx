
import { projects } from "../data/content";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="wrap section-grid">
        <h2 className="section-title">Projects I built on my own</h2>

        <div className="section-body">
          {projects.map((p) => (
            <article className="project" key={p.id}>
              <div className="project-main">
                <p className="project-tag">{p.tag}</p>
                <h3 className="project-name">{p.name}</h3>
                <p className="project-what">{p.subtitle}</p>
                <p className="project-proof">{p.body}</p>

                <p className="stack">{p.stack}</p>

                <ul>
                  {p.facts.map((fact, index) => (
                    <li key={index}>{fact}</li>
                  ))}
                </ul>

                <p>{p.metric}</p>
              </div>

              <div className="project-links">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live site
                  </a>
                )}

                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Source
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
