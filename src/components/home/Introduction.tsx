import { ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import { profile } from "../../data/portfolio";
import { tilt, resetTilt } from "../../utils/tilt";
import Typewriter from "../common/Typewriter";
export default function Introduction() {
  return (
    <section className="intro">
      <Typewriter text={"I'm a " + profile.role + "."} />
      <p>{profile.education}</p>
      <div className="bio">
        <p>{profile.bio}</p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          onPointerMove={tilt}
          onPointerLeave={resetTilt}
        >
          <div className="photo">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} />
            ) : (
              <span className="grid justify-items-center gap-3">
                <ImageIcon size={32} aria-hidden="true" />
                Photo coming soon
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
