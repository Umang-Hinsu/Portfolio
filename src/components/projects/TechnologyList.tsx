import type { Project } from "../../types/project";
export default function TechnologyList({ project }: { project: Project }) {
  return project.technologies.length ? (
    <ul aria-label="Technologies" className="project-tech">
      {project.technologies.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  ) : null;
}
