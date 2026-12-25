import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Project } from "../../types/project";
import { ProjectImage } from "./ProjectCover";

export default function ProjectGallery({ project }: { project: Project }) {
  const { screenshots, title } = project;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  if (!screenshots.length) return null;
  function move(step: number) {
    setIndex((i) => (i + step + screenshots.length) % screenshots.length);
  }
  const label = (i: number) => title + " screenshot " + (i + 1);
  return (
    <section className="project-gallery">
      <h2>Screenshots</h2>
      <div>
        {screenshots.map((src, i) => (
          <button
            key={src}
            aria-label={"Enlarge " + label(i)}
            onClick={(e) => {
              trigger.current = e.currentTarget;
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <ProjectImage src={src} alt={label(i)} />
          </button>
        ))}
      </div>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-label={title + " screenshots"}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="preview-controls">
          <button
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <span aria-live="polite">
            {index + 1} / {screenshots.length}
          </span>
          {screenshots.length > 1 && (
            <>
              <button aria-label="Previous screenshot" onClick={() => move(-1)}>
                <ChevronLeft />
              </button>
              <button aria-label="Next screenshot" onClick={() => move(1)}>
                <ChevronRight />
              </button>
            </>
          )}
        </div>
        <motion.div
          key={index}
          initial={reduced ? false : { opacity: 0.35, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <ProjectImage src={screenshots[index]} alt={label(index)} />
        </motion.div>
      </dialog>
    </section>
  );
}
