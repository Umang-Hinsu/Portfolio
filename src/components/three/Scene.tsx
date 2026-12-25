import { Canvas } from "@react-three/fiber";
import { useVisible } from "../../hooks/useVisible";
import ParticleField from "./ParticleField";
import Monogram3D from "./Monogram3D";
import { profile } from "../../data/portfolio";
import { useState } from "react";
export default function Scene() {
  const visible = useVisible();
  const [available] = useState(() => {
    try {
      return !!document.createElement("canvas").getContext("webgl2");
    } catch {
      return false;
    }
  });
  if (!available) return null;
  return (
    <div className="sky" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 6] }}
      >
        <ParticleField />
        {/* {profile.logo && <Monogram3D />} */}
      </Canvas>
    </div>
  );
}
