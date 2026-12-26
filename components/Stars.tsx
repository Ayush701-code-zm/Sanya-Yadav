"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type StarDef = {
  src:    string;
  size:   number;
  top?:   string;
  bottom?: string;
  left?:  string;
  right?: string;
  rot:    number;
  delay?: number;
  floatY?: number;
  trigger?: string; // scroll trigger selector
};

export default function Stars({ stars }: { stars: StarDef[] }) {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctxs: gsap.Context[] = [];

    stars.forEach((s, i) => {
      const el = refs.current[i];
      if (!el) return;

      const ctx = gsap.context(() => {
        // entrance
        gsap.fromTo(el,
          { opacity: 0, scale: 0.3, rotation: s.rot - 20 },
          {
            opacity: 1, scale: 1, rotation: s.rot, duration: 0.7,
            ease: "back.out(2)",
            delay: s.delay ?? 0,
            scrollTrigger: s.trigger
              ? { trigger: s.trigger, start: "top 85%" }
              : undefined,
          }
        );

        // continuous float
        gsap.to(el, {
          y:        s.floatY ?? (i % 2 === 0 ? -8 : 8),
          rotation: s.rot + (i % 2 === 0 ? 6 : -6),
          duration: 2.5 + i * 0.4,
          ease:     "sine.inOut",
          yoyo:     true,
          repeat:   -1,
          delay:    i * 0.5,
        });
      });

      ctxs.push(ctx);
    });

    return () => ctxs.forEach((c) => c.revert());
  }, [stars]);

  return (
    <>
      {stars.map((s, i) => (
        <div
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          className="absolute pointer-events-none select-none opacity-0 z-10"
          style={{
            width:  s.size,
            height: s.size,
            top:    s.top,
            bottom: s.bottom,
            left:   s.left,
            right:  s.right,
            transform: `rotate(${s.rot}deg)`,
          }}
        >
          <Image src={s.src} alt="" fill className="object-contain" sizes={`${s.size}px`} />
        </div>
      ))}
    </>
  );
}
