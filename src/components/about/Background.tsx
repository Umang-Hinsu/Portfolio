import { motion, useReducedMotion } from "motion/react";
import { profile } from "../../data/portfolio";
import { education as school } from "../../data/about";

export default function Background() {
  const reduce = useReducedMotion();
  return (
    <>
      <motion.section
        className="story"
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>
          Who am <strong>I?</strong>
        </h1>
        <div>
          <p>
            I'm <strong>{profile.name}</strong>, a {profile.role} and{" "}
            {school.degree} {school.branch} student at {school.university}.
          </p>
          <p>
            I'm passionate about building practical, scalable, and user-friendly
            web applications. I enjoy working across the{" "}
            <strong>entire development stack</strong>, from designing intuitive
            interfaces to developing backend services and efficient database
            architectures.
          </p>
          <p>
            I believe in continuous learning and turning real-world problems
            into meaningful digital solutions.
          </p>
        </div>
      </motion.section>
      <section className="education">
        <h2>Education</h2>
        <div className="study">
          <div>
            <p>
              {school.start}–{school.end}
            </p>
            <span>{school.status}</span>
          </div>
          <div>
            <h3>{school.university}</h3>
            <p>
              {school.degree} · {school.branch}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
