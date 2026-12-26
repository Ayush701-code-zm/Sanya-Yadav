"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import SplitFlap from "./SplitFlap";

const photos = [
  {
    src: "/friendship-day-card-inside.jpg",
    label: "Dosti Ki Mithaas",
    rot: "-5deg",
    top: "28%",
    left: "8%",
    w: 210,
    h: 268,
  },
  {
    src: "/store-tv-handover.jpg",
    label: "Retailer gifting",
    rot: "4deg",
    top: "34%",
    left: "36%",
    w: 196,
    h: 158,
  },
  {
    src: "/big-fair-festival-live.jpg",
    label: "Big Fair Festival",
    rot: "-2.5deg",
    top: "58%",
    left: "16%",
    w: 250,
    h: 168,
  },
];

export default function Hero() {
  const copyRef = useRef<HTMLDivElement>(null);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.fromTo(
      copyRef.current?.children ?? [],
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, delay: 0.15 }
    ).fromTo(
      imgRefs.current,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
      "-=0.45"
    );
  }, []);

  return (
    <section className="hero-panel relative min-h-[calc(100vh-98px)] overflow-hidden">
      <div className="hidden md:block absolute left-0 top-0 bottom-0 w-[48%] pointer-events-none select-none">
        {photos.map((p, i) => (
          <div
            key={p.src}
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            className="absolute opacity-0"
            style={{
              top: p.top,
              left: p.left,
              width: p.w,
              height: p.h + 34,
              transform: `rotate(${p.rot})`,
              filter: "drop-shadow(0 10px 22px rgba(0,0,0,0.14))",
            }}
          >
            <div className="w-full h-full bg-white dark:bg-[#F3EEE6] flex flex-col" style={{ padding: "7px 7px 0" }}>
              <div className="relative flex-1 overflow-hidden">
                <Image src={p.src} alt={p.label} fill className="object-cover" sizes="260px" />
              </div>
              <div className="text-center py-2">
                <span
                  className="text-[11px] text-[#6B6258]"
                  style={{ fontFamily: "var(--font-display), Georgia, serif", fontStyle: "italic" }}
                >
                  {p.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        ref={copyRef}
        className="relative z-10 flex flex-col justify-center min-h-[calc(100vh-98px)] px-6 md:pl-[6%] md:pr-16 md:ml-[48%] pt-10 pb-16"
      >
        <p className="font-display text-[1.35rem] md:text-[1.5rem] text-white/80 mb-4">
          Hi, it&apos;s
        </p>

        <div className="mb-6">
          <SplitFlap name="Sanya Yadav" profession="Marketing Professional" />
        </div>

        <p className="font-body text-[1.15rem] md:text-[1.28rem] leading-[1.55] text-white max-w-[34rem] mb-4">
          who makes brands move at the last mile. I run CRM campaigns, WhatsApp broadcasts, and on-ground activations for India&apos;s kirana stores.
        </p>
        <p className="font-body text-[1.05rem] leading-[1.5] text-white/75 max-w-[32rem] mb-10">
          Currently making a difference, one retailer at a time, for Fairdeal Market.
        </p>

        <div className="flex gap-3">
          <a
            href="#work"
            className="bg-white text-[#1A1612] text-[15px] font-medium px-7 py-3.5 rounded-full hover:bg-[#F3C15A] transition-colors"
          >
            See my work →
          </a>
          <a
            href="#contact"
            className="text-[15px] font-medium border border-white/40 text-white px-7 py-3.5 rounded-full hover:border-white hover:bg-white/10 transition-colors"
          >
            Say hello
          </a>
        </div>
      </div>
    </section>
  );
}
