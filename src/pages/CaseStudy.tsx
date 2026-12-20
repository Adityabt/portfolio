import { Link, useParams } from "react-router-dom";
import { getProject } from "../content";

export default function CaseStudy() {
  const { id } = useParams();
  const project = id ? getProject(id) : undefined;

  if (!project) {
    return (
      <main className="section">
        <span className="mono-label">Signal lost</span>
        <h1 className="section-title">Project not found</h1>
        <Link to={{ pathname: "/", hash: "#work" }} className="back-link">
          Back to work
        </Link>
      </main>
    );
  }

  return (
    <main className="section">
      <span className="mono-label">
        {project.kind} · {project.status}
      </span>
      <h1 className="section-title">{project.name}</h1>
      <p className="lede">{project.tagline}</p>
      <p className="body-copy">{project.summary}</p>
      <Link to={{ pathname: "/", hash: "#work" }} className="back-link">
        Back to work
      </Link>
    </main>
  );
}