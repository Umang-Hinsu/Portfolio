import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { pages } from "../../routes";
import { profile } from "../../data/portfolio";
export default function Navbar() {
  const [open, setOpen] = useState(false),
    button = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link
          to="/"
          aria-label="Umang Hinsu home"
          onClick={() => setOpen(false)}
        >
          <span className="brand">
            <svg width="0" height="0" aria-hidden="true" className="absolute">
              <filter id="uh-alpha" colorInterpolationFilters="sRGB">
                {/* Both white and vermilion have a full red channel. Key out only the dark ground. */}
                <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.14 0 0 0 -0.12" />
              </filter>
            </svg>
            <img alt="" src={profile.logo} />
          </span>
        </Link>
        <button
          className="p-3 md:hidden"
          ref={button}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? "flex" : "hidden md:flex"}>
          {pages.map(({ path, label }) => (
            <NavLink
              end={path !== "/projects"}
              key={path}
              to={path}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
