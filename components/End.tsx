"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Stars from "./Stars";
gsap.registerPlugin(ScrollTrigger);

const endStars = [
  { src: "/star-yellow.png", size: 60, top:    "10%", right:  "6%",  rot:  12, trigger: "#contact", floatY: -10, delay: 0.1 },
  { src: "/star-pink.png",   size: 40, bottom: "20%", left:   "3%",  rot: -18, trigger: "#contact", floatY:   8, delay: 0.2 },
  { src: "/star-denim.png",  size: 34, bottom: "35%", right:  "15%", rot:  25, trigger: "#contact", floatY:  -6, delay: 0.3 },
];

export default function End() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current?.querySelectorAll(".rv") ?? [],
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 78%" } });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative px-6 md:px-14 py-24 md:py-36 bg-ink dark:bg-dkcard text-paper transition-colors duration-500 overflow-hidden">
      <Stars stars={endStars} />
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-end">
        <div>
          <span className="rv opacity-0 text-[11px] tracking-[0.25em] uppercase text-ember font-medium mb-5 block">Let&apos;s work together</span>
          <h2 className="rv opacity-0 font-display text-5xl md:text-7xl font-bold leading-[0.9] mb-8">
            Got a campaign<br /><em className="text-ember">in mind?</em>
          </h2>
          <p className="rv opacity-0 text-paper/50 text-base leading-relaxed max-w-sm mb-10">
            Open to full-time roles and freelance across digital marketing, CRM, brand strategy and retail activation.
          </p>
          <div className="rv opacity-0 flex flex-col sm:flex-row gap-3">
            <a href="mailto:sanya.15012003@gmail.com"
               className="inline-flex items-center gap-2 bg-paper text-ink text-sm font-medium px-7 py-3.5 rounded-full hover:bg-ember hover:text-paper transition-all duration-300 group">
              sanya.15012003@gmail.com <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
            </a>
            <a href="https://linkedin.com/in/sanya-yadav" target="_blank" rel="noopener noreferrer"
               className="inline-flex items-center gap-2 border border-paper/20 text-paper text-sm font-medium px-7 py-3.5 rounded-full hover:border-ember hover:text-ember transition-all duration-300">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="rv opacity-0 space-y-5">
          {[
            { label: "Currently", text: "Marketing Intern @ Fairdeal Market — B2B retail e-commerce" },
            { label: "Previously", text: "Social Media Specialist @ frdD Studio\nSocial Media Intern @ 24workclub" },
            { label: "Education",  text: "BBA · Chitkara University" },
          ].map(({ label, text }) => (
            <div key={label} className="border-t border-paper/10 pt-5">
              <p className="text-[10px] tracking-[0.2em] uppercase text-paper/30 mb-2">{label}</p>
              {text.split("\n").map((t) => (
                <p key={t} className="text-paper/70 text-sm">{t}</p>
              ))}
            </div>
          ))}
          <div className="border-t border-paper/10 pt-5">
            <a href="/Sanya_Yadav.pdf" download
               className="text-xs tracking-[0.15em] uppercase text-paper/35 hover:text-ember transition-colors">
              Download full résumé ↓
            </a>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-20 pt-7 border-t border-paper/10 flex justify-between">
        <span className="text-paper/25 text-xs">© 2026 Sanya Yadav</span>
        <span className="text-paper/25 text-xs">+91 82956 74083</span>
      </div>
    </section>
  );
}
