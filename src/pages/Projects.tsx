import { projects } from "../data/projects";
import ProjectShowcase from "../components/projects/ProjectShowcase";
import "../styles/projects.css";

export default function Projects() {
  return (
    <div className="wrap project-page project-index">
      <h1>
        Selected <strong>Projects.</strong>
      </h1>
      <p>Turning real-world problems into digital solutions.</p>
      {projects.length ? (
        projects.map((project, index) => (
          <ProjectShowcase key={project.id} project={project} index={index} />
        ))
      ) : (
        <p className="project-empty">No projects to show yet.</p>
      )}
    </div>
  );
}
