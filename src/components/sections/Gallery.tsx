"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage, type Tone } from "@/components/ui/SmartImage";

/**
 * GALLERY CONTENT — drop images into /public/images/gallery/ with these names.
 * Captions and alt text are editable starter copy.
 */
const shots: { file: string; alt: string; caption: string; ratio: string; tone: Tone }[] = [
  { file: "window-seat.jpg", alt: "A two-seat table by a tall window with linen curtains", caption: "The window seat", ratio: "aspect-[3/4]", tone: "room" },
  { file: "stone-counter.jpg", alt: "The pale stone counter with ceramic cups lined up", caption: "Counter, early", ratio: "aspect-[4/5]", tone: "stone" },
  { file: "matcha-whisk.jpg", alt: "Matcha being whisked in a ceramic bowl", caption: "Whisked to order", ratio: "aspect-square", tone: "matcha" },
  { file: "croffle-plate.jpg", alt: "A brown butter croffle on a speckled plate", caption: "Brown butter croffle", ratio: "aspect-[4/5]", tone: "latte" },
  { file: "afternoon-light.jpg", alt: "Afternoon light and leaf shadows across a wooden bench", caption: "4 pm light", ratio: "aspect-[3/4]", tone: "cream" },
  { file: "bingsu.jpg", alt: "Injeolmi bingsu topped with roasted soybean powder", caption: "Injeolmi bingsu", ratio: "aspect-square", tone: "sesame" },
  { file: "shelf-ceramics.jpg", alt: "Handmade ceramics on an open oak shelf", caption: "Our cups", ratio: "aspect-[4/5]", tone: "stone" },
  { file: "strawberry-matcha.jpg", alt: "Layered strawberry matcha in a tall glass", caption: "Strawberry matcha", ratio: "aspect-[3/4]", tone: "berry" },
  { file: "doorway.jpg", alt: "The café doorway with a small sign reading MEW", caption: "Come in", ratio: "aspect-[4/5]", tone: "room" },
];

function Column({ items, y, offset }: { items: typeof shots; y: MotionValue<number>; offset?: string }) {
  return (
    <motion.ul style={{ y }} className={`flex flex-col gap-6 md:gap-8 ${offset ?? ""}`}>
      {items.map((s) => (
        <li key={s.file}>
          <figure className="group" data-cursor="view">
            <div className="overflow-hidden rounded-[2px]">
              <SmartImage
                src={`/images/gallery/${s.file}`}
                alt={s.alt}
                label={`gallery/${s.file}`}
                tone={s.tone}
                sizes="(min-width: 768px) 33vw, 50vw"
                className={s.ratio}
                imgClassName="group-hover:scale-[1.05]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-espresso/60">
              <span>{s.caption}</span>
              <span className="h-px w-6 bg-espresso/25 transition-all duration-700 ease-silk group-hover:w-12" aria-hidden />
            </figcaption>
          </figure>
        </li>
      ))}
    </motion.ul>
  );
}

/** 06 — Atmosphere gallery: staggered columns drifting at different speeds. */
export function Gallery({ standalone = false }: { standalone?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [140, -140]);
  const y3 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -80]);

  return (
    <section ref={ref} id="gallery" className={standalone ? "pb-40 pt-10" : "overflow-hidden py-28 md:py-44"} aria-labelledby="gallery-title">
      <div className="container">
        {!standalone && (
          <div className="mb-16 md:mb-24">
            <SectionHeading
              index="05"
              eyebrow="Atmosphere"
              title="Pale stone, warm wood, and a lot of light."
              korean="분위기"
            />
          </div>
        )}
        <h2 id="gallery-title" className="sr-only">Gallery</h2>

        {/* md+: three parallax columns */}
        <div className="hidden grid-cols-3 gap-8 md:grid">
          <Column items={shots.filter((_, i) => i % 3 === 0)} y={y1} />
          <Column items={shots.filter((_, i) => i % 3 === 1)} y={y2} offset="mt-24" />
          <Column items={shots.filter((_, i) => i % 3 === 2)} y={y3} offset="mt-10" />
        </div>
        {/* mobile: two calm columns */}
        <div className="grid grid-cols-2 gap-4 md:hidden">
          <Column items={shots.filter((_, i) => i % 2 === 0)} y={y1} />
          <Column items={shots.filter((_, i) => i % 2 === 1)} y={y1} offset="mt-12" />
        </div>
      </div>
    </section>
  );
}
