"use client";
import { useEffect } from "react";
import Lenis from "lenis";

let instance: Lenis | null = null;
export const getLenis = () => instance;

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 3) });
    instance = lenis;
    let frame = 0;
    const raf = (t: number) => { lenis.raf(t); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      if (instance === lenis) instance = null;
    };
  }, []);
  return <>{children}</>;
}
