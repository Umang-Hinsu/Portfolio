import { useState } from "react";
import { ImageOff } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { tilt, resetTilt } from "../../utils/tilt";
import type { Project } from "../../types/project";

export function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState("");
  return !src || failed === src ? (
    <span
      className="project-missing"
      role="img"
      aria-label={alt + " unavailable"}
    >
      <ImageOff aria-hidden="true" />
      Image unavailable
    </span>
  ) : (
    <img src={src} alt={alt} onError={() => setFailed(src)} />
  );
}
export default function ProjectCover({ project }: { project: Project }) {
  const reduced = useReducedMotion();
  return (
    <div
      className="project-cover"
      onPointerMove={tilt}
      onPointerLeave={resetTilt}
    >
      <motion.div
        className="cover-mask"
        initial={reduced ? false : { clipPath: "inset(0 0 12% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
      >
        <ProjectImage src={project.coverImage} alt={project.title + " cover"} />
      </motion.div>
    </div>
  );
}
