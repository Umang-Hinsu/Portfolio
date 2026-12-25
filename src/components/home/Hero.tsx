import { profile } from "../../data/portfolio";
import { tilt, resetTilt } from "../../utils/tilt";
export default function Hero() {
  return (
    <section className="hero" onPointerMove={tilt} onPointerLeave={resetTilt}>
      <div className="hello">
        <svg className="hidden md:block" aria-hidden="true" viewBox="0 0 130 90">
          <path d="M128 8 Q66 7 12 80 M14 58 L11 81 L34 73" />
        </svg>
        <svg className="md:hidden" aria-hidden="true" viewBox="0 0 80 30">
          <path d="M3 3 Q27 1 76 27 M66 14 L76 27 L59 27" />
        </svg>
        Hello! I am <strong>{profile.name}</strong>
      </div>
      <div className="avatar">
        <img
          alt="Developer looking over a laptop"
          src="/assets/images/developer.png"
          fetchPriority="high"
        />
      </div>
      <div className="quote">
        <p className="underline underline-offset-4">A Developer who</p>
        <h1>
          Turns complex problems into
          <br />
          <strong>
            simple solutions
            <svg
              viewBox="0 0 400 80"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M345 10 C250 -6 4 10 3 46 C2 94 394 82 397 34 Q399 10 309 8"
              />
            </svg>
          </strong>
          .
        </h1>
        <p className="support">
          Because great software makes the complicated feel effortless.
        </p>
      </div>
    </section>
  );
}
