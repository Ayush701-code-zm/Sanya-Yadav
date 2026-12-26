"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { campaigns } from "@/lib/campaigns";
import Stars from "./Stars";

const workStars = [
  { src: "/star-denim.png", size: 48, top: "6%", left: "0%", rot: -15, trigger: "#work", floatY: -8 },
  { src: "/star-pink.png", size: 36, top: "12%", right: "2%", rot: 20, trigger: "#work", floatY: 8, delay: 0.15 },
  { src: "/star-yellow.png", size: 42, bottom: "8%", right: "1%", rot: -10, trigger: "#work", floatY: -6, delay: 0.25 },
];

export default function Work() {
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const render = () => {
      frame = 0;
      const cards = cardRefs.current;
      const inner = innerRefs.current;

      if (isMobile) {
        cards.forEach((card, i) => {
          if (card) card.style.top = "";
          const el = inner[i];
          if (el) el.style.transform = "";
        });
        return;
      }

      const heights = inner.map((el) => el?.offsetHeight ?? 0);
      const tops = heights.map((h, i) => Math.min(90 + i * 8, window.innerHeight - h - 24));
      cards.forEach((card, i) => {
        if (card) card.style.top = `${tops[i]}px`;
      });

      const positions = cards.map((card) => card?.getBoundingClientRect().top ?? 0);
      inner.forEach((el, i) => {
        if (!el) return;
        const k =
          i < campaigns.length - 1 && heights[i] > 0 && !reduced.matches
            ? Math.max(0, Math.min(1, 1 - (positions[i + 1] - positions[i]) / heights[i]))
            : 0;
        const direction = i % 2 === 0 ? -1 : 1;
        el.style.transform = k
          ? `scale(${1 - k * 0.07}) rotate(${direction * k * 1.4}deg)`
          : "";
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    render();
    const observer = new ResizeObserver(schedule);
    observer.observe(stack);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, [isMobile]);

  return (
    <section
      id="work"
      className="relative bg-white px-6 py-24 md:px-14 md:py-28"
    >
      <Stars stars={workStars} />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 md:mb-16">
          <span className="mb-3 block text-[11px] font-medium uppercase tracking-[0.25em] text-ember">
            Selected Work
          </span>
          <h2 className="font-display text-5xl leading-[0.95] text-ink md:text-[3.5rem]">
            Three campaigns.
            <br />
            <em>Real results.</em>
          </h2>
        </div>

        <div ref={stackRef} className="grid gap-[26px]">
          {campaigns.map((campaign, i) => (
            <div
              key={campaign.slug}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={isMobile ? "relative" : "relative md:sticky"}
              style={isMobile ? undefined : { top: 90 + i * 8, zIndex: i + 1 }}
            >
              <div
                ref={(el) => { innerRefs.current[i] = el; }}
                style={{
                  backgroundColor: campaign.coverBg,
                  color: campaign.coverText,
                  transformOrigin: "50% 0%",
                }}
                className="w-full max-w-6xl overflow-hidden rounded-[28px] shadow-[0_12px_36px_rgba(0,0,0,0.12)] md:rounded-[34px] md:will-change-transform"
              >
                <Link
                  href={`/work/${campaign.slug}`}
                  className={`flex ${
                    isMobile
                      ? "min-h-[420px] flex-col"
                      : "flex-col md:h-[min(560px,calc(100svh-130px))] md:min-h-[360px] md:flex-row"
                  } ${i % 2 === 1 && !isMobile ? "md:flex-row-reverse" : ""}`}
                >
                  <div className="relative h-56 w-full overflow-hidden md:h-auto md:w-[54%]">
                    <Image
                      src={campaign.heroImg}
                      alt={campaign.title}
                      fill
                      className="object-contain p-5"
                      sizes="(max-width:768px) 100vw, 54vw"
                    />
                  </div>

                  <div className="flex flex-col justify-center p-6 md:w-[46%] md:p-8 lg:p-12">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="font-display text-5xl leading-none opacity-25">{campaign.num}</span>
                      <span className="text-[11px] uppercase tracking-[0.18em] opacity-55">{campaign.tag}</span>
                    </div>
                    <h3 className="font-display text-3xl leading-[1.05] md:text-[2.35rem]">{campaign.title}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed opacity-70">{campaign.intro}</p>
                    <span className="mt-6 text-sm font-medium md:mt-8">Read case study →</span>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
