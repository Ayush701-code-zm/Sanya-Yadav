"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useDark } from "./DarkProvider";

function playClickSound() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();

    // "click on" sound — sharp transient then low thud
    const makeClick = (freq: number, startTime: number, dur: number, vol: number) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.3, startTime + dur);
      gain.gain.setValueAtTime(vol, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
      osc.start(startTime);
      osc.stop(startTime + dur);
    };

    const t = ctx.currentTime;
    makeClick(2200, t,        0.012, 0.35);  // initial click transient
    makeClick(400,  t + 0.01, 0.07,  0.2);   // low thud follow-through
  } catch {}
}

export default function Lamp() {
  const { dark, toggle } = useDark();
  const lampGroupRef = useRef<HTMLDivElement>(null);
  const cordRef      = useRef<HTMLDivElement>(null);

  // subtle idle sway
  useEffect(() => {
    if (!lampGroupRef.current) return;
    gsap.to(lampGroupRef.current, {
      rotation: 1.5,
      duration: 3,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      transformOrigin: "top center",
    });
  }, []);

  const handleClick = () => {
    playClickSound();

    // cord tug animation
    gsap.timeline()
      .to(cordRef.current, { y: 14, duration: 0.1, ease: "power2.in" })
      .to(cordRef.current, { y: 0,  duration: 0.6, ease: "elastic.out(1,0.5)" });

    // lamp swing
    if (lampGroupRef.current) {
      gsap.timeline()
        .to(lampGroupRef.current, { rotation: 14, duration: 0.15, ease: "power2.out", transformOrigin: "top center" })
        .to(lampGroupRef.current, { rotation: 0,  duration: 1.4,  ease: "elastic.out(1,0.35)", transformOrigin: "top center" });
    }

    toggle();
  };

  return (
    <div
      data-lamp
      className="fixed -top-10 right-6 z-50 flex flex-col items-center cursor-pointer select-none"
      style={{ width: 148 }}
      onClick={handleClick}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* The whole lamp group swings from origin at the very top */}
      <div
        ref={lampGroupRef}
        className="flex flex-col items-center"
        style={{ transformOrigin: "50% 0%" }}
      >
        {/* Rope sits above the viewport so the black cord stays hidden */}
        <div className="relative" style={{ width: 18, height: 18 }}>
          <Image src="/lamp-rope.png" alt="" fill className="object-contain object-bottom" sizes="18px" />
        </div>

        {/* Lamp shade — lit or unlit */}
        <div
          className="relative transition-all duration-500"
          style={{
            width: 148,
            height: 122,
            filter: dark
              ? "brightness(0.55) saturate(0.4)"
              : "brightness(1.05) drop-shadow(0 8px 24px rgba(255,210,80,0.55))",
          }}
        >
          <Image
            src={dark ? "/lamp-off.png" : "/lamp-on.png"}
            alt="Lamp"
            fill
            className="object-contain transition-opacity duration-400"
            sizes="148px"
            priority
          />
        </div>

        {/* Pull cord below shade */}
        <div ref={cordRef} className="flex flex-col items-center" style={{ marginTop: -4 }}>
          {/* short cord line */}
          <div
            className="rounded-full transition-colors duration-500"
            style={{ width: 3, height: 20, background: dark ? "#555" : "#C4A86A" }}
          />
          {/* button knob */}
          <div className="relative hover:scale-110 transition-transform duration-150" style={{ width: 22, height: 22 }}>
            <Image src="/lamp-button.png" alt="Pull" fill className="object-contain" sizes="22px" />
          </div>
        </div>
      </div>

      {/* Label */}
      <p
        className="mt-2 text-[9px] tracking-[0.18em] uppercase transition-colors duration-500 text-center leading-tight"
        style={{ color: dark ? "#555" : "#9A8A72" }}
      >
        {dark ? "light" : "dark"}<br />mode
      </p>
    </div>
  );
}
