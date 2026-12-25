import { skills, type Technology } from "./about";
const {
  Frontend: f,
  Backend: b,
  "Database & ORM": d,
  "Development Tools": t,
} = skills;
// A representative selection keeps the paths legible on narrow screens.
export const tracks: { radius: number; speed: number; items: Technology[] }[] =
  [
    { radius: 0.48, speed: 0.055, items: [f[4], d[0], t[0], b[0], f[2], t[1]] },
    { radius: 0.36, speed: -0.075, items: [f[3], d[1], f[6], b[2]] },
    { radius: 0.235, speed: 0.09, items: [f[5], d[3], t[2]] },
  ];
export function phase(track: number, index: number) {
  return (
    (index * 2 * Math.PI) / tracks[track].items.length + track * 0.65 + 0.24
  );
}
