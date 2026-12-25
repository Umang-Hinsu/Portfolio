import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../../types/project";
export default function ProjectLinks({
  project,
  listing = false,
}: {
  project: Project;
  listing?: boolean;
}) {
  const links = [
    { name: "GitHub", url: project.githubUrl },
    { name: "Live Demo", url: project.liveUrl },
  ].filter((link) => link.url && /^https?:\/\//i.test(link.url));
  if (!listing && !links.length) return null;
  return (
    <div className="project-links">
      {listing && (
        <Link
          className="project-link"
          to={"/projects/" + project.slug}
          aria-label={"View Project: " + project.title}
        >
          View Project <ArrowRight />
        </Link>
      )}
      {links.map(({ name, url }) => (
        <a
          className="project-link"
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name}
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}
