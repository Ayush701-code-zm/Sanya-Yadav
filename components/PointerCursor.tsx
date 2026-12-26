"use client";

import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
type Point = { x: number; y: number; t: number };

function drawTrail(ctx: CanvasRenderingContext2D, pts: Point[], now: number, width: number) {
  const n = pts.length;
  const left: [number, number][] = [];
  const right: [number, number][] = [];

  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const a = pts[Math.max(0, i - 2)];
    const b = pts[Math.min(n - 1, i + 2)];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length;
    const ny = dx / length;
    const w =
      width *
      Math.min(i / n, clamp(1 - (now - p.t) / 190)) *
      (i > n - 4 ? (n - i) / 4 : 1);
    left.push([p.x + nx * w, p.y + ny * w]);
    right.push([p.x - nx * w, p.y - ny * w]);
  }

  ctx.beginPath();
  [...left, ...right.reverse()].forEach(([x, y], i) => {
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "#ff5b22";
  ctx.fill();

  ctx.beginPath();
  pts.slice(Math.floor(n / 2)).forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.strokeStyle = "#ffb81c";
  ctx.lineWidth = Math.max(1, width * 0.22);
  ctx.lineJoin = "round";
  ctx.stroke();
}

export default function PointerCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const arrow = arrowRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!cursor || !arrow || !canvas || !ctx) return;

    const fine = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let visible = false;
    let x = 0, y = 0, px = 0, py = 0;
    let vx = 0, vy = 0;
    let angle = -0.6, angularVelocity = 0, stretch = 0;
    let frame = 0;
    let last = performance.now();
    let points: Point[] = [];
    let flip = 1;
    const splashes = new Set<HTMLDivElement>();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const updateHover = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const interactive = el?.closest(
        'a, button, input, select, textarea, label, summary, [role="button"], [data-lamp], .name-swap'
      );
      cursor.classList.toggle("is-hovering", !!interactive);
    };

    const hide = () => {
      visible = false;
      cursor.style.opacity = "0";
      root.classList.remove("has-pointer-cursor");
      points = [];
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible) return;
      const dt = Math.min(Math.max((now - last) / 1000, 0.001), 0.1);
      last = now;

      const smoothing = 1 - Math.exp(-26 * dt);
      vx += ((x - px) / dt - vx) * smoothing;
      vy += ((y - py) / dt - vy) * smoothing;
      px = x;
      py = y;

      const speed = Math.hypot(vx, vy);
      const amount = clamp(speed / 500);
      const target = speed > 60 ? Math.atan2(vy, vx) + Math.PI / 2 : -0.6;
      let diff = ((((target - angle) % TAU) + TAU * 1.5) % TAU) - Math.PI;

      if (reduced.matches) {
        angle = -0.6;
        angularVelocity = 0;
        stretch = 0;
      } else {
        const k = speed > 60 ? 260 + amount * 700 : 90;
        const steps = Math.ceil(dt * 240);
        const h = dt / steps;
        for (let i = 0; i < steps; i++) {
          angularVelocity += (diff * k - angularVelocity * 2 * Math.sqrt(k) * 0.72) * h;
          angle += angularVelocity * h;
          diff -= angularVelocity * h;
        }
        stretch += (clamp(speed / 3200) - stretch) * (1 - Math.exp(-18 * dt));
      }

      cursor.style.transform =
        `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad) ` +
        `scale(${1 - stretch * 0.3}, ${1 + stretch * 0.75})`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      points = reduced.matches ? [] : points.filter((p) => now - p.t <= 190);
      if (points.length > 2) drawTrail(ctx, points, now, 3 + amount * 7);

      const settled =
        speed < 1 &&
        Math.abs(angle + 0.6) < 0.001 &&
        Math.abs(angularVelocity) < 0.001 &&
        stretch < 0.001 &&
        points.length === 0;
      if (!settled) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches) {
        hide();
        return;
      }
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        px = x;
        py = y;
        vx = vy = 0;
        angle = -0.6;
        angularVelocity = 0;
        stretch = 0;
        root.classList.add("has-pointer-cursor");
        cursor.style.opacity = "1";
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad)`;
      }
      updateHover(e.target);
      const coalesced = e.getCoalescedEvents?.() ?? [];
      const now = performance.now();
      for (const event of coalesced.length ? coalesced : [e]) {
        points.push({ x: event.clientX, y: event.clientY, t: now });
      }
      if (points.length > 90) points.splice(0, points.length - 90);
      start();
    };

    const over = (e: PointerEvent) => {
      if (e.pointerType === "mouse") updateHover(e.target);
    };

    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) hide();
    };

    const scroll = () => {
      if (visible) updateHover(document.elementFromPoint(x, y));
    };

    const press = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        hide();
        return;
      }
      if (!visible || e.button !== 0 || reduced.matches) return;

      arrow.animate(
        [
          { transform: "none" },
          { transform: "translateY(-5px) scale(.8, 1.12)", offset: 0.3 },
          { transform: "none" },
        ],
        { duration: 240, easing: "cubic-bezier(.16,1,.3,1)" }
      );

      if (splashes.size > 5) return;
      const box = document.createElement("div");
      box.className = "pointer-splash";
      box.setAttribute("aria-hidden", "true");
      box.style.left = `${e.clientX}px`;
      box.style.top = `${e.clientY}px`;
      document.body.appendChild(box);
      splashes.add(box);

      const base = -0.5 * flip + (Math.random() - 0.5) * 0.5;
      flip = -flip;
      const animations: Animation[] = [];

      const cut = document.createElement("i");
      cut.className = "pointer-cut";
      box.appendChild(cut);
      animations.push(
        cut.animate(
          [
            { transform: `rotate(${base}rad) scale(0,1)` },
            { transform: `rotate(${base}rad) scale(1,1)`, offset: 0.35 },
            { transform: `rotate(${base}rad) scale(1.1,0)` },
          ],
          { duration: 300, fill: "both" }
        )
      );

      for (let i = 0; i < 5; i++) {
        const drop = document.createElement("i");
        drop.className = "pointer-drop";
        drop.style.background = i % 2 ? "#ffb81c" : "#ff5b22";
        box.appendChild(drop);
        const a = base + (i % 2 ? 1 : -1) * (Math.PI / 2 + (Math.random() - 0.5) * 1.7);
        const distance = 20 + Math.random() * 22;
        const dx = Math.cos(a) * distance;
        const dy = Math.sin(a) * distance;
        animations.push(
          drop.animate(
            [
              { transform: `translate(0,0) rotate(${a}rad) scale(1.4,.7)` },
              { transform: `translate(${dx}px,${dy}px) rotate(${a}rad) scale(1)`, offset: 0.55 },
              { transform: `translate(${dx * 1.15}px,${dy + 18}px) rotate(${a}rad) scale(0)` },
            ],
            { duration: 460 + Math.random() * 160, easing: "ease-out", fill: "both" }
          )
        );
      }

      Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
        box.remove();
        splashes.delete(box);
      });
    };

    const changeMedia = () => {
      if (!fine.matches) hide();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("pointerdown", press, { passive: true, capture: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("blur", hide);
    fine.addEventListener("change", changeMedia);

    return () => {
      hide();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("pointerdown", press, true);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("blur", hide);
      fine.removeEventListener("change", changeMedia);
      splashes.forEach((splash) => splash.remove());
      splashes.clear();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="pointer-trail" aria-hidden="true" />
      <div ref={cursorRef} className="pointer-cursor" aria-hidden="true">
        <svg ref={arrowRef} width="30" height="46" viewBox="0 0 30 46">
          <path d="M15 1C20 11 24 20 24 30l-6 3v11h-6V33l-6-3C6 20 10 11 15 1z" />
          <path className="pointer-edge" d="M15 1v32" />
        </svg>
      </div>
    </>
  );
}
