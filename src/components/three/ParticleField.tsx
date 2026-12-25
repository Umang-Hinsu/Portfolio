import { useThree, useFrame } from "@react-three/fiber";
import { useMemo, useRef, useEffect } from "react";
import type { Points } from "three";
export default function ParticleField() {
  const mobile = useThree((state) => state.size.width < 768);
  const field = useRef<Points>(null);
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    function move(e: PointerEvent) {
      target.current = {
        x: e.clientX / innerWidth - 0.5,
        y: e.clientY / innerHeight - 0.5,
      };
    }
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  const positions = useMemo(
    () =>
      Float32Array.from(
        { length: (mobile ? 65 : 230) * 3 },
        (_, i) =>
          (Math.random() - 0.5) *
          (i % 3 === 2 ? 5 : i % 3 === 0 && !mobile ? 24 : 13),
      ),
    [mobile],
  );
  useFrame(({ clock }, dt) => {
    const f = field.current!;
    const ease = 1 - Math.exp(-3 * dt);
    f.rotation.y += (target.current.x * 0.18 - f.rotation.y) * ease;
    f.rotation.x += (target.current.y * 0.12 - f.rotation.x) * ease;
    f.position.y = Math.sin(clock.elapsedTime * 0.18) * 0.22;
    f.rotation.z = clock.elapsedTime * 0.003;
  });
  return (
    <points ref={field}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        transparent
        opacity={0.32}
        color={getComputedStyle(document.documentElement)
          .getPropertyValue("--spark")
          .trim()}
        size={0.024}
        depthWrite={false}
      />
    </points>
  );
}
