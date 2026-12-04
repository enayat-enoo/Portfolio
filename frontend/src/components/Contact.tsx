import { profile } from "../data/content";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <h2 className="contact-title">Hiring a full stack engineer?</h2>
          <a className="contact-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p className="contact-note">
            I'm in {profile.location} and can relocate anywhere in India.
          </p>
        </div>

        <ul className="contact-links">
          <li>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Resume (PDF)
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
        </ul>
      </div>

      <footer className="wrap footer">
        <p>© 2026 {profile.name}. Built with React and Vite.</p>
      </footer>
    </section>
  );
}
