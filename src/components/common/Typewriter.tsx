import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
export default function Typewriter({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(
      () =>
        setIndex((i) => {
          if (i >= text.length - 1) clearInterval(timer);
          return i + 1;
        }),
      55,
    );
    return () => clearInterval(timer);
  }, [reduce, text]);
  return (
    <h2 aria-label={text}>
      {reduce || index >= text.length ? (
        text
      ) : (
        <span aria-hidden="true">
          {text.slice(0, index)}
          <span className="cursor" />
          <span className="invisible">{text.slice(index)}</span>
        </span>
      )}
    </h2>
  );
}
