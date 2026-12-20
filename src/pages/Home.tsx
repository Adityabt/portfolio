import { Link } from "react-router-dom";
import { homepageStats, profile, projects } from "../content";

const featured = projects.filter((project) => project.featured);
const nameParts = profile.name.split(" ");

export default function Home() {
  return (
    <main>
      <section id="top" className="section section-hero">
        <span className="mono-label">Scene 01 · Lid opens</span>
        <h1 className="hero-name">
          {nameParts.map((part) => (
            <span key={part} className="hero-line">
              {part}
            </span>
          ))}
        </h1>
        <span className="mono-label">{profile.designations.join(" · ")}</span>
      </section>

      <section id="work" className="section">
        <span className="mono-label">Scene 03 · Project index</span>
        <h2 className="section-title">Work</h2>
        <ul className="project-list">
          {featured.map((project) => (
            <li key={project.id}>
              <Link to={`/work/${project.id}`} className="project-link">
                <span className="project-name">{project.name}</span>
                <span className="project-tagline">{project.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="profile" className="section">
        <span className="mono-label">Scene 05 · Profile</span>
        <h2 className="section-title">Profile</h2>
        <p className="lede">{profile.headline}</p>
        <ul className="stat-list">
          {homepageStats.map((stat) => (
            <li key={stat.id} className="stat">
              <span className="stat-value">{stat.value}</span>
              <span className="mono-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="connect" className="section">
        <span className="mono-label">Scene 06 · Direct line</span>
        <h2 className="section-title">Connect</h2>
        <a className="contact-link" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </section>
    </main>
  );
}