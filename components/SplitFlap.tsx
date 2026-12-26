"use client";
import { useEffect, useMemo, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function Flap({ target, delay }: { target: string; delay: number }) {
  const [shown, setShown] = useState(" ");
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    let ticks = 0;
    const maxTicks = 7 + (delay % 3);
    const start = window.setTimeout(() => {
      const id = window.setInterval(() => {
        ticks += 1;
        setFlip(true);
        window.setTimeout(() => setFlip(false), 80);

        if (ticks >= maxTicks) {
          setShown(target);
          window.clearInterval(id);
        } else if (target === " ") {
          setShown(" ");
        } else {
          setShown(GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
        }
      }, 58);
    }, delay);

    return () => window.clearTimeout(start);
  }, [target, delay]);

  return (
    <span className="split-flap" data-space={target === " " ? "1" : "0"}>
      <span className={`split-flap-face ${flip ? "is-flipping" : ""}`}>
        {shown === " " ? "\u00A0" : shown}
      </span>
    </span>
  );
}

export default function SplitFlap({
  name,
  profession,
}: {
  name: string;
  profession: string;
}) {
  const [hover, setHover] = useState(false);
  const chars = useMemo(() => profession.toUpperCase().split(""), [profession]);

  return (
    <div
      className="name-swap"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => setHover((v) => !v)}
    >
      <h1 className={`name-rest ${hover ? "is-hidden" : ""}`}>{name}</h1>
      {hover && (
        <div className="split-board" aria-label={profession}>
          {chars.map((ch, i) => (
            <Flap key={`${ch}-${i}`} target={ch} delay={i * 42} />
          ))}
        </div>
      )}
    </div>
  );
}
