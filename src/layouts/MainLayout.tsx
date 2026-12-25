import { Outlet, useLocation } from "react-router-dom";
import { useLayoutEffect, useRef } from "react";
import { projects } from "../data/projects";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { pages } from "../routes";
import { profile } from "../data/portfolio";
export default function MainLayout() {
  const { pathname } = useLocation();
  const listScroll = useRef(0);
  useLayoutEffect(() => {
    const path = pathname.replace(/\/$/, "") || "/";
    const details = path.startsWith("/projects/");
    const label = details
      ? (projects.find((p) => path === "/projects/" + p.slug)?.title ??
        "Project not found")
      : pages.find((p) => p.path === path)?.label;
    document.title = profile.name + " | " + label;
    window.scrollTo(0, path === "/projects" ? listScroll.current : 0);
    if (path === "/projects") {
      const remember = () => {
        listScroll.current = window.scrollY;
      };
      window.addEventListener("scroll", remember);
      return () => window.removeEventListener("scroll", remember);
    }
    if (!details) listScroll.current = 0;
  }, [pathname]);
  return (
    <div className="flex min-h-dvh flex-col">
      <a className="sr-only focus:not-sr-only" href="#main">
        Skip to content
      </a>
      <Navbar key={pathname} />
      <main id="main" className="grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
