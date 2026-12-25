import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "motion/react";
import MainLayout from "./layouts/MainLayout";
import { pages } from "./routes";
import ProjectDetails from "./pages/ProjectDetails";
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/projects/:slug" element={<ProjectDetails />} />
            {pages.map(({ path, Component }) => (
              <Route key={path} path={path} Component={Component} />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
