"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(ref.current, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" });
    gsap.to(avatarRef.current, {
      rotate: 4,
      duration: 2.8,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
  }, []);

  return (
    <header ref={ref} className="site-header">
      <div className="site-header-inner">
        <a href="/" className="site-avatar" aria-label="Sanya Yadav">
          <div ref={avatarRef} className="site-avatar-inner">
            <Image src="/avatar.png" alt="Sanya" width={72} height={72} className="w-full h-full object-contain" priority />
          </div>
        </a>

        <nav className="site-nav">
          <a href="/#work">Work</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="site-header-spacer" />
      </div>
      <div className="site-header-scallop" aria-hidden />
    </header>
  );
}
