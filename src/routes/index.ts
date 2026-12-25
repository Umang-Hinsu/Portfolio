import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import Resume from "../pages/Resume";
export const pages = [Home, About, Projects, Resume].map((Component, i) => ({
  Component,
  path: ["/", "/about", "/projects", "/resume"][i],
  label: ["Home", "About", "Projects", "Resume"][i],
}));
