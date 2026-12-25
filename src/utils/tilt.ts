import type { PointerEvent } from "react";
export function tilt({
  currentTarget: el,
  clientX,
  clientY,
  pointerType,
}: PointerEvent<HTMLElement>) {
  if (
    pointerType !== "mouse" ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const rect = el.getBoundingClientRect();
  el.style.setProperty(
    "--dx",
    String((clientX - rect.left) / rect.width - 0.5),
  );
  el.style.setProperty(
    "--dy",
    String((clientY - rect.top) / rect.height - 0.5),
  );
}
export function resetTilt({ currentTarget: el }: PointerEvent<HTMLElement>) {
  el.style.removeProperty("--dx");
  el.style.removeProperty("--dy");
}
