import { motion, useReducedMotion } from "motion/react";
import type { Project } from "../../types/project";
import ProjectCover from "./ProjectCover";
import ProjectLinks from "./ProjectLinks";
import TechnologyList from "./TechnologyList";
export default function ProjectShowcase({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const reduced = useReducedMotion();
  const reverse = index % 2 === 1;
  return (
    <motion.article
      className="showcase"
      data-reverse={reverse}
      initial={
        reduced
          ? false
          : {
              opacity: 0,
              x: window.matchMedia("(min-width:768px)").matches
                ? reverse
                  ? -20
                  : 20
                : 0,
              y: 12,
            }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5 }}
    >
      <ProjectCover project={project} />
      <div>
        {project.category && (
          <p className="project-category">{project.category}</p>
        )}
        <h2>{project.title}</h2>
        <p>{project.shortDescription}</p>
        <TechnologyList project={project} />
        <ProjectLinks project={project} listing />
      </div>
    </motion.article>
  );
}
