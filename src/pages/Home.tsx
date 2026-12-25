import Hero from "../components/home/Hero";
import Introduction from "../components/home/Introduction";
import { lazy, Suspense } from "react";
import { useReducedMotion } from "motion/react";
const Scene = lazy(() => import("../components/three/Scene"));
export default function Home() {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      )}
      <div className="wrap relative">
        <Hero />
        <Introduction />
      </div>
    </>
  );
}
