import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "../data/projects";
import ProjectCover from "../components/projects/ProjectCover";
import ProjectGallery from "../components/projects/ProjectGallery";
import ProjectLinks from "../components/projects/ProjectLinks";
import TechnologyList from "../components/projects/TechnologyList";

export default function ProjectDetails() {
  const { slug } = useParams();
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  const previous = projects[index - 1],
    next = projects[index + 1];
  return (
    <article className="wrap project-page case-study" key={slug}>
      <Link to="/projects" className="project-link">
        <ArrowLeft />
        Back to Projects
      </Link>
      {!project ? (
        <h1>Project not found.</h1>
      ) : (
        <>
          <h1>{project.title}</h1>
          <p>{project.shortDescription}</p>
          <ProjectCover project={project} />
          <section>
            <h2>Overview</h2>
            <p>{project.description}</p>
          </section>
          {project.features.length > 0 && (
            <section>
              <h2>Key features</h2>
              <ul className="feature-list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          )}
          {project.technologies.length > 0 && (
            <section>
              <h2>Technologies</h2>
              <TechnologyList project={project} />
            </section>
          )}
          <ProjectGallery project={project} />
          <ProjectLinks project={project} />
          {(previous || next) && (
            <div className="project-neighbors">
              {previous && (
                <Link to={"/projects/" + previous.slug}>
                  <span>
                    <ArrowLeft /> Previous project
                  </span>
                  {previous.title}
                </Link>
              )}
              {next && (
                <Link
                  className="ml-auto text-right"
                  to={"/projects/" + next.slug}
                >
                  <span>
                    Next project <ArrowRight />
                  </span>
                  {next.title}
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </article>
  );
}
