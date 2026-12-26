"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "framer-motion";
import type { Campaign } from "@/lib/campaigns";
import { campaigns } from "@/lib/campaigns";
import { caseStudies, type CaseImage } from "@/lib/caseStudies";
import Header from "@/components/Header";
import Lamp from "@/components/Lamp";
import { getLenis } from "@/components/SmoothScroll";
import s from "./case-study.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

function vars(values: Record<string, string | number>) {
  return values as CSSProperties;
}

function Photo({ image, priority = false, sizes = "(max-width: 767px) 90vw, 45vw" }: {
  image: CaseImage;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={image.src}
      alt={image.caption}
      width={image.w}
      height={image.h}
      priority={priority}
      sizes={sizes}
      className={s.photo}
      draggable={false}
    />
  );
}

function CoverDeck({ images, onOpen }: { images: CaseImage[]; onOpen: (src: string) => void }) {
  const [front, setFront] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 560, h: 500 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const cycle = (step: number) => setFront((f) => (f + step + images.length) % images.length);

  return (
    <div className={s.deckWrap}>
      <div className={s.deck} ref={ref}>
        {images.map((image, i) => {
          const position = (i - front + images.length) % images.length;
          const isFront = position === 0;
          const ratio = image.w / image.h;
          const maxH = size.h * (isFront ? 0.9 : 0.66);
          const maxW = size.w * (isFront ? (ratio > 1.2 ? 0.66 : 0.72) : 0.46);
          const width = Math.max(80, Math.min(maxW, maxH * ratio));
          const side = position === 1 ? 1 : position === 2 ? -1 : 0;

          return (
            <motion.div
              key={image.src}
              className={s.deckItem}
              style={{ zIndex: isFront ? 5 : 3 - position }}
              initial={reduced ? false : { x: "-50%", y: "-35%", rotate: 0, opacity: 0, width }}
              animate={{
                x: "-50%",
                y: "-50%",
                left: `${50 + side * (size.w < 450 ? 23 : 27)}%`,
                top: `${50 + side * 8}%`,
                rotate: isFront ? -2 : side * 10,
                opacity: 1,
                width,
              }}
              transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 19, mass: 0.9 }}
            >
              <button
                type="button"
                className={`${s.print} ${s.deckPrint}`}
                onClick={() => (isFront ? cycle(1) : setFront(i))}
                aria-label={isFront ? `${image.caption}. Show next image` : `Bring forward: ${image.caption}`}
              >
                <Photo image={image} priority sizes="(max-width: 767px) 80vw, 40vw" />
              </button>
            </motion.div>
          );
        })}
        <Image src="/star-yellow.png" alt="" width={64} height={64} className={s.deckStar} aria-hidden />
      </div>
      <div className={s.deckControls}>
        <button type="button" onClick={() => cycle(-1)} aria-label="Previous cover image">←</button>
        <span aria-live="polite">{front + 1} / {images.length}</span>
        <button type="button" onClick={() => cycle(1)} aria-label="Next cover image">→</button>
        <button type="button" className={s.enlarge} onClick={() => onOpen(images[front].src)}>
          View full image ↗
        </button>
      </div>
    </div>
  );
}

function Lightbox({ images, index, setIndex, close }: {
  images: CaseImage[];
  index: number;
  setIndex: (index: number) => void;
  close: () => void;
}) {
  const dialog = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const image = images[index];
  const move = (step: number) => setIndex((index + step + images.length) % images.length);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = getLenis();
    lenis?.stop();
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      lenis?.start();
      previous?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setIndex((index + 1) % images.length);
      if (e.key === "ArrowLeft") setIndex((index - 1 + images.length) % images.length);
      if (e.key === "Tab") {
        const buttons = dialog.current?.querySelectorAll<HTMLButtonElement>("button");
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, index, images.length, setIndex]);

  return createPortal(
    <motion.div
      ref={dialog}
      className={s.lightbox}
      role="dialog"
      aria-modal="true"
      aria-label="Campaign image viewer"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={close}
    >
      <button ref={closeButton} type="button" className={s.close} onClick={close}>
        Close ×
      </button>
      <motion.figure
        key={image.src}
        className={s.lightboxFigure}
        initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.3, ease }}
        onClick={(e) => e.stopPropagation()}
        style={vars({ "--ratio": image.w / image.h })}
      >
        <Photo image={image} sizes="90vw" />
        <figcaption>{image.caption}</figcaption>
      </motion.figure>
      <div className={s.lightboxControls} onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
        <span>{index + 1} / {images.length}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
      </div>
    </motion.div>,
    document.body
  );
}

function CaseContent({ campaign: c }: { campaign: Campaign }) {
  const data = caseStudies[c.slug];
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const activeRef = useRef(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const reduced = useReducedMotion();

  const idx = campaigns.findIndex((x) => x.slug === c.slug);
  const next = campaigns[(idx + 1) % campaigns.length];
  const nextData = caseStudies[next.slug];

  const allImages = useMemo(() => {
    const unique = new Map<string, CaseImage>();
    [...data.cover, ...data.chapters.map((ch) => ch.image), ...data.gallery].forEach((im) => {
      if (!unique.has(im.src)) unique.set(im.src, im);
    });
    return Array.from(unique.values());
  }, [data]);

  useEffect(() => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [c.slug]);

  useEffect(() => {
    const update = () => {
      let current = 0;
      chapterRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.55) current = i;
      });
      if (current !== activeRef.current) {
        setDirection(current > activeRef.current ? 1 : -1);
        activeRef.current = current;
        setActive(current);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const open = (src: string) => {
    const index = allImages.findIndex((im) => im.src === src);
    if (index >= 0) setLightbox(index);
  };
  const close = useMemo(() => () => setLightbox(null), []);

  const current = data.chapters[active].image;

  return (
    <MotionConfig reducedMotion="user">
      <main
        className={`${s.page} grain`}
        style={vars({ "--accent": data.color, "--tint": data.tint })}
      >
        <Lamp />
        <Header />

        <section className={s.hero}>
          <div className={s.heroInner}>
            <div className={s.heroCopy}>
              <Link href="/#work" className={s.back}>← Back to work</Link>
              <p className={s.company}>Fairdeal Market</p>
              <h1 className={s.title} aria-label={data.name}>
                {data.name.split(" ").map((word, i) => (
                  <span className={s.wordMask} key={`${word}-${i}`} aria-hidden="true">
                    <motion.span
                      className={s.word}
                      initial={reduced ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, delay: 0.1 + i * 0.09, ease }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p
                className={s.intro}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease }}
              >
                {data.intro}
              </motion.p>
            </div>
            <CoverDeck images={data.cover} onOpen={open} />
          </div>
        </section>

        <div className={s.container}>
          <dl className={s.meta}>
            <div>
              <dt>Company</dt>
              <dd>Fairdeal Market</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{c.timeline}</dd>
            </div>
            <div>
              <dt>My work</dt>
              <dd>{data.channels}</dd>
            </div>
          </dl>

          <section className={s.story} aria-label="About the campaign">
            <div className={s.visualColumn}>
              <div className={s.sticky}>
                <div className={s.stage}>
                  <AnimatePresence initial={false} custom={direction}>
                    <motion.button
                      type="button"
                      key={current.src}
                      className={s.stagePrint}
                      custom={direction}
                      variants={{
                        enter: (d: number) => ({
                          y: reduced ? 0 : d * 100,
                          rotate: reduced ? 0 : d * 8,
                          opacity: 0,
                        }),
                        center: {
                          y: 0,
                          rotate: active % 2 === 0 ? -2 : 2,
                          opacity: 1,
                        },
                        leave: (d: number) => ({
                          y: reduced ? 0 : d * -100,
                          rotate: reduced ? 0 : d * -8,
                          opacity: 0,
                        }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="leave"
                      transition={{ duration: reduced ? 0 : 0.65, ease }}
                      style={vars({ "--ratio": current.w / current.h })}
                      onClick={() => open(current.src)}
                      aria-label={`Enlarge: ${current.caption}`}
                    >
                      <Photo image={current} />
                      <span className={s.printCaption}>{current.caption}</span>
                    </motion.button>
                  </AnimatePresence>
                </div>
                <div className={s.progress} aria-hidden>
                  {data.chapters.map((ch, i) => (
                    <span key={ch.title} className={i === active ? s.progressActive : ""} />
                  ))}
                </div>
              </div>
            </div>

            <div className={s.chapters}>
              {data.chapters.map((chapter, i) => (
                <article
                  key={chapter.title}
                  ref={(el) => { chapterRefs.current[i] = el; }}
                  className={`${s.chapter} ${active === i ? s.chapterActive : ""}`}
                >
                  <div className={s.chapterCopy}>
                    <span className={s.chapterNumber}>0{i + 1}</span>
                    <h2>
                      {chapter.title}
                      <svg className={s.underline} viewBox="0 0 130 12" fill="none" aria-hidden>
                        <motion.path
                          d="M2 5C20 1 40 8 65 5S110 2 128 6"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          initial={reduced ? false : { pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ duration: 0.7, delay: 0.15, ease }}
                        />
                      </svg>
                    </h2>
                    <p>{chapter.text}</p>
                  </div>
                  <button
                    type="button"
                    className={`${s.print} ${s.mobilePrint}`}
                    style={vars({ "--ratio": chapter.image.w / chapter.image.h })}
                    onClick={() => open(chapter.image.src)}
                    aria-label={`Enlarge: ${chapter.image.caption}`}
                  >
                    <Photo image={chapter.image} sizes="90vw" />
                    <span className={s.printCaption}>{chapter.image.caption}</span>
                  </button>
                </article>
              ))}
            </div>
          </section>

          <section className={s.gallerySection}>
            <h2 className={s.galleryTitle}>
              More from <em>the campaign</em>
            </h2>
            <div className={s.gallery} data-count={data.gallery.length}>
              {data.gallery.map((image, i) => {
                const tilt = [-3, 2.5, -1.5, 3][i % 4];
                return (
                  <motion.div
                    key={image.src}
                    className={s.galleryItem}
                    style={vars({ "--ratio": image.w / image.h })}
                    initial={reduced ? false : { opacity: 0, y: 45, rotate: tilt * 3 }}
                    whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease }}
                  >
                    <button
                      type="button"
                      className={`${s.print} ${s.galleryPrint}`}
                      onClick={() => open(image.src)}
                      aria-label={`Enlarge: ${image.caption}`}
                    >
                      <span className={s.tape} aria-hidden />
                      <Photo image={image} sizes="(max-width: 767px) 90vw, 33vw" />
                      <span className={s.printCaption}>{image.caption}</span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </section>

          <section className={s.nextSection}>
            <Link
              href={`/work/${next.slug}`}
              className={s.next}
              style={vars({ "--next": nextData.color })}
            >
              <div className={s.nextCopy}>
                <span>Next campaign</span>
                <h2>{nextData.name}</h2>
                <p>{nextData.intro}</p>
              </div>
              <div className={s.nextVisual}>
                <div className={s.nextPrint}>
                  <Photo image={nextData.cover[0]} sizes="(max-width: 767px) 50vw, 25vw" />
                </div>
                <span className={s.nextArrow} aria-hidden>→</span>
              </div>
            </Link>
            <div className={s.footer}>
              <Link href="/#work">← All work</Link>
              <a href="mailto:sanya.15012003@gmail.com">Say hello to Sanya ↗</a>
            </div>
          </section>
        </div>

        <AnimatePresence>
          {lightbox !== null && (
            <Lightbox
              key="lightbox"
              images={allImages}
              index={lightbox}
              setIndex={setLightbox}
              close={close}
            />
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

export default function CaseStudy({ campaign }: { campaign: Campaign }) {
  return <CaseContent key={campaign.slug} campaign={campaign} />;
}
