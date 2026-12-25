import { lazy, Suspense, useRef, useState, useEffect } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Pause, Play } from "lucide-react";
import { useVisible } from "../../hooks/useVisible";
import { profile } from "../../data/portfolio";
import { tracks, phase } from "../../data/orbit";
const Scene = lazy(() => import("../three/OrbitScene"));
function supportsWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}
export default function Orbit() {
  const root = useRef<HTMLDivElement>(null);
  const visible = useVisible();
  const near = useInView(root, { once: true, margin: "200px" });
  const inView = useInView(root);
  const reduced = useReducedMotion();
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    if (near && !reduced) setAvailable(supportsWebGL());
  }, [near, reduced]);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState<string>();
  const [focus, setFocus] = useState<string>();
  const action = paused ? "Play orbit" : "Pause orbit";
  const active = hover ?? focus;
  const live = available && !reduced && near;
  return (
    <div
      ref={root}
      className="orbit"
      role="group"
      aria-label="Technology orbit"
    >
      {live && (
        <Suspense fallback={null}>
          <Scene
            root={root}
            running={visible && inView && !paused && !active}
            onReady={setReady}
          />
        </Suspense>
      )}
      {(!live || !ready) && (
        <svg
          className="static-rings"
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {tracks.map(({ radius }) => (
            <ellipse
              key={radius}
              cx="50"
              cy="50"
              rx={radius * 100}
              ry={radius * 100}
            />
          ))}
        </svg>
      )}
      <span className="brand">
        <img alt="" src={profile.logo} />
      </span>
      {tracks.map(({ radius, items }, i) =>
        items.map(([name, Icon, color], j) => {
          const angle = phase(i, j);
          return (
            <button
              type="button"
              aria-label={name}
              key={name}
              data-orbit-icon={i}
              style={{
                left: 50 + radius * 100 * Math.cos(angle) + "%",
                top: 50 - radius * 100 * Math.sin(angle) + "%",
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHover(name);
              }}
              onPointerLeave={() => setHover(undefined)}
              onFocus={() => {
                setHover(undefined);
                setFocus(name);
              }}
              onBlur={() => setFocus(undefined)}
              onClick={(e) => e.currentTarget.focus()}
              onKeyDown={(e) => {
                if (e.key === "Escape") e.currentTarget.blur();
              }}
            >
              <Icon color={color} aria-hidden="true" />
            </button>
          );
        }),
      )}
      {active && (
        <span className="orbit-name" aria-hidden="true">
          {active}
        </span>
      )}
      {ready && live && (
        <button
          type="button"
          className="orbit-toggle"
          aria-label={action}
          data-paused={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          <span className="orbit-tip" aria-hidden="true">
            {action}
          </span>
        </button>
      )}
    </div>
  );
}
