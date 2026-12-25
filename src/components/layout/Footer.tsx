import { tilt, resetTilt } from "../../utils/tilt";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../../data/portfolio";
import type { Social } from "../../types/profile";
const icons = {
  GitHub: SiGithub,
  LinkedIn: FaLinkedinIn,
};
export default function Footer() {
  return (
    <footer>
      <div className="wrap flex flex-wrap justify-between items-center gap-5 py-9">
        <div>
          Let’s get in touch.
          <small className="block mt-2">
            © {new Date().getFullYear()} {profile.name}
          </small>
        </div>
        {/* {profile.logo && (
          <div
            aria-hidden="true"
            id="footer-mark"
            onPointerMove={tilt}
            onPointerLeave={resetTilt}
          />
        )} */}
        <div className="flex gap-4">
          {(Object.keys(icons) as Social[]).map((name) => {
            const Icon = icons[name],
              href = profile.links[name];
            return href ? (
              <a key={name} href={href} aria-label={name}>
                <Icon size={20} />
              </a>
            ) : (
              <span
                key={name}
                role="link"
                aria-disabled="true"
                aria-label={name}
              >
                <Icon size={20} />
              </span>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
