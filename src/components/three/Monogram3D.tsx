import { useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import { SRGBColorSpace, type Group } from "three";
import { profile } from "../../data/portfolio";
// Keep the original alpha silhouette on every layer.
export default function Monogram3D() {
  const map = useTexture(profile.logo);
  map.colorSpace = SRGBColorSpace;
  const group = useRef<Group>(null);
  useFrame(({ viewport, size }) => {
    const anchor = document.getElementById("footer-mark");
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect(),
      g = group.current!,
      unit = viewport.width / size.width;
    g.visible = rect.top < size.height;
    g.position.set(
      (rect.left + rect.width / 2 - size.width / 2) * unit,
      (size.height / 2 - rect.top - rect.height / 2) * unit,
      0,
    );
    g.scale.setScalar(unit * rect.width);
    g.rotation.y = Number(anchor.style.getPropertyValue("--dx")) * 0.8;
    g.rotation.x = Number(anchor.style.getPropertyValue("--dy")) * 0.8;
  });
  const ratio = 786 / 609;
  const uniforms = useMemo(() => ({ logo: { value: map } }), [map]);
  return (
    <group ref={group}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position-z={-i * 0.012}>
          <planeGeometry args={[Math.min(1, ratio), Math.min(1, 1 / ratio)]} />
          <shaderMaterial
            transparent
            uniforms={uniforms}
            vertexShader={`
varying vec2 coord;
void main(){
coord=(vec2(234.,287.)+uv*vec2(786.,609.))/1254.;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`}
            fragmentShader={`
uniform sampler2D logo;
varying vec2 coord;
void main(){
vec3 rgb=texture2D(logo,coord).rgb;
gl_FragColor=vec4(rgb,smoothstep(.02,.85,rgb.r));
#include <colorspace_fragment>
}`}
          />
        </mesh>
      ))}
    </group>
  );
}
