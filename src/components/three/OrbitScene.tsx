import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type RefObject } from "react";
import { Group, Vector3, MathUtils } from "three";
import { tracks, phase } from "../../data/orbit";
type Props = {
  root: RefObject<HTMLDivElement | null>;
  running: boolean;
  onReady: (ready: boolean) => void;
};

function Rings({ root, onReady }: Omit<Props, "running">) {
  const group = useRef<Group>(null);
  const time = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const icons = useRef<HTMLButtonElement[]>([]);
  const { width, height } = useThree((state) => state.size);
  const point = new Vector3();
  const color = getComputedStyle(document.documentElement)
    .getPropertyValue("--light")
    .trim();
  useEffect(() => {
    const el = root.current!;
    icons.current = Array.from(
      el.querySelectorAll<HTMLButtonElement>("[data-orbit-icon]"),
    );
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const bounds = el.getBoundingClientRect();
      pointer.current = {
        x: (e.clientX - bounds.left) / bounds.width - 0.5,
        y: (e.clientY - bounds.top) / bounds.height - 0.5,
      };
    }
    function reset() {
      pointer.current = { x: 0, y: 0 };
    }
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    onReady(true);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
      for (const button of icons.current)
        button.style.removeProperty("transform");
      onReady(false);
    };
  }, [root, onReady]);
  useFrame((_, delta) => {
    const g = group.current!;
    const dt = Math.min(delta, 0.05);
    time.current += dt;
    const tilt = Math.acos(height / width);
    g.rotation.x = MathUtils.damp(
      g.rotation.x,
      tilt + pointer.current.y * 0.08,
      4,
      dt,
    );
    g.rotation.y = MathUtils.damp(
      g.rotation.y,
      pointer.current.x * 0.14,
      4,
      dt,
    );
    g.updateMatrixWorld();
    let n = 0;
    // Project the same tilted geometry onto keyboard-accessible HTML buttons.
    tracks.forEach(({ radius, speed, items }, i) =>
      items.forEach((_, j) => {
        const button = icons.current[n++];
        if (!button) return;
        const start = phase(i, j),
          angle = start + time.current * speed;
        point
          .set(radius * Math.cos(angle), radius * Math.sin(angle), 0)
          .applyMatrix4(g.matrixWorld);
        const x = point.x - width * radius * Math.cos(start);
        const y = -point.y + height * radius * Math.sin(start);
        button.style.transform =
          "translate(" +
          x +
          "px," +
          y +
          "px) scale(" +
          (1 + (point.z / width) * 0.48) +
          ")";
      }),
    );
  });
  return (
    <group ref={group} scale={width} rotation-x={Math.acos(height / width)}>
      {tracks.map(({ radius }, i) => (
        <mesh key={radius}>
          <ringGeometry
            args={[
              radius - 0.6 / width,
              radius + 0.6 / width,
              width < 500 ? 96 : 180,
            ]}
          />
          <meshBasicMaterial
            transparent
            opacity={0.48 - i * 0.055}
            color={color}
          />
        </mesh>
      ))}
    </group>
  );
}
export default function OrbitScene({ running, ...props }: Props) {
  return (
    <div className="orbit-scene" aria-hidden="true">
      <Canvas
        orthographic
        camera={{ position: [0, 0, 600], near: 1, far: 1200 }}
        dpr={[1, 1.5]}
        frameloop={running ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <Rings {...props} />
      </Canvas>
    </div>
  );
}
