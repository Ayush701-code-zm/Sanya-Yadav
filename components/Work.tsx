"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { campaigns, type Campaign } from "@/lib/campaigns";
import Stars from "./Stars";

const workStars = [
  { src: "/star-denim.png", size: 48, top: "6%", left: "0%", rot: -15, trigger: "#work", floatY: -8 },
  { src: "/star-pink.png", size: 36, top: "12%", right: "2%", rot: 20, trigger: "#work", floatY: 8, delay: 0.15 },
  { src: "/star-yellow.png", size: 42, bottom: "8%", right: "1%", rot: -10, trigger: "#work", floatY: -6, delay: 0.25 },
];

function StackCard({
  campaign,
  i,
  progress,
  range,
  targetScale,
  isMobile,
}: {
  campaign: Campaign;
  i: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
  isMobile: boolean;
}) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "start start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  const reverse = i % 2 === 1;

  return (
    <div
      className={`flex items-center justify-center ${
        isMobile ? "relative px-0 py-4" : "sticky px-0"
      }`}
      style={isMobile ? undefined : { top: `calc(8vh + ${i * 22}px)`, height: "84vh" }}
    >
      <div ref={container} className="flex w-full justify-center">
        <motion.div
          style={{
            backgroundColor: campaign.coverBg,
            color: campaign.coverText,
            scale: isMobile ? 1 : scale,
          }}
          className="origin-top w-full max-w-6xl overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
        >
          <Link
            href={`/work/${campaign.slug}`}
            className={`flex min-h-[420px] ${isMobile ? "flex-col" : "flex-row"} ${
              reverse && !isMobile ? "flex-row-reverse" : ""
            }`}
          >
            <div className={`relative overflow-hidden ${isMobile ? "h-56 w-full" : "w-[54%] min-h-[460px]"}`}>
              <motion.div
                className="absolute inset-0"
                style={{ scale: isMobile ? 1 : imageScale }}
              >
                <Image
                  src={campaign.heroImg}
                  alt={campaign.title}
                  fill
                  className="object-contain p-5"
                  sizes="(max-width:768px) 100vw, 54vw"
                />
              </motion.div>
            </div>

            <div className={`flex flex-col justify-center ${isMobile ? "p-6" : "w-[46%] p-10 md:p-12"}`}>
              <div className="mb-5 flex items-center gap-3">
                <span className="font-display text-5xl leading-none opacity-25">{campaign.num}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] opacity-55">{campaign.tag}</span>
              </div>
              <h3 className="font-display text-3xl leading-[1.05] md:text-[2.35rem]">{campaign.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed opacity-70">{campaign.intro}</p>
              <span className="mt-8 text-sm font-medium">Read case study →</span>
            </div>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default function Work() {
  const container = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      id="work"
      ref={container}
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

        <div>
          {campaigns.map((campaign, i) => {
            const targetScale = 1 - (campaigns.length - i) * 0.05;
            return (
              <StackCard
                key={campaign.slug}
                campaign={campaign}
                i={i}
                progress={scrollYProgress}
                range={[i * 0.28, 1]}
                targetScale={targetScale}
                isMobile={isMobile}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
