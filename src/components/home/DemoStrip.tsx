"use client";

import { useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { DEMO_ITEMS } from "@/data/catalog";
import type { Category } from "@/data/packages";
import { CATEGORY_IMAGES } from "@/data/showcase";
import { cn } from "@/lib/utils/cn";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

function getWrappedOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export interface DemoStripProps {
  imageOverrides?: Partial<Record<Category, string>>;
}

export function DemoStrip({ imageOverrides }: DemoStripProps = {}) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(1); // Wedding centered initially for striking balance
  const total = DEMO_ITEMS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  const activeDemo = DEMO_ITEMS[activeIndex] ?? DEMO_ITEMS[0];

  return (
    <Section
      tone="blush"
      spacing="lg"
      className="rangat-dot-grid overflow-hidden border-y border-mist"
      aria-labelledby="demos-heading"
    >
      <Container className="flex flex-col gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-mist bg-pearl px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink/70">
            Interactive Showcase
          </span>
          <h2
            id="demos-heading"
            className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Press play. Open a story.
          </h2>
          <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
            Explore all 5 live sample websites. Click any side card or use the
            arrows, then open the full experience.
          </p>
        </div>

        {/* Category pill tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {DEMO_ITEMS.map((demo, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={demo.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-xs font-semibold cursor-pointer transition-all duration-200 sm:text-sm",
                  selected
                    ? "border-transparent shadow-md"
                    : "border-mist bg-white text-ink hover:border-ink/35",
                )}
                style={
                  selected
                    ? {
                        backgroundImage: demo.theme.buttonGradient,
                        color: "#FFFFFF",
                      }
                    : undefined
                }
              >
                {demo.theme.label}
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Fan / Coverflow */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="3D sample demo gallery, use left and right arrows to browse"
          className="relative flex h-[430px] w-full items-center justify-center outline-offset-4 sm:h-[470px]"
          style={{ perspective: "1300px" }}
        >
          {DEMO_ITEMS.map((demo, index) => {
            const offset = getWrappedOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const photo = imageOverrides?.[demo.category] || CATEGORY_IMAGES[demo.category];

            const translateX = offset * 205;
            const translateZ = isActive ? 90 : absOffset === 1 ? -60 : -180;
            const rotateY = offset * -18;
            const scale = isActive ? 1 : absOffset === 1 ? 0.85 : 0.72;
            const opacity = isActive ? 1 : absOffset === 1 ? 0.82 : 0.45;
            const zIndex = 30 - absOffset * 10;

            return (
              <motion.div
                key={demo.id}
                initial={false}
                animate={
                  prefersReduced
                    ? {
                        opacity: isActive ? 1 : 0,
                        scale: 1,
                        x: 0,
                        z: 0,
                        rotateY: 0,
                      }
                    : {
                        x: translateX,
                        z: translateZ,
                        rotateY,
                        scale,
                        opacity,
                      }
                }
                transition={{
                  duration: 0.6,
                  ease: EASE_RANGAT,
                }}
                style={{
                  zIndex,
                  transformStyle: "preserve-3d",
                  pointerEvents: prefersReduced && !isActive ? "none" : "auto",
                }}
                className="absolute w-[250px] sm:w-[290px]"
              >
                {isActive ? (
                  <Link
                    href={`/demos/${demo.id}`}
                    data-cursor="open"
                    className="group relative block aspect-[3/4] overflow-hidden rounded-[2rem] border-2 border-white bg-ink shadow-[0_36px_80px_-24px_rgba(25,19,56,0.58)]"
                  >
                    <Image
                      src={photo}
                      alt={`${demo.title} sample artwork`}
                      fill
                      unoptimized={photo.startsWith("http")}
                      sizes="290px"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/15" />

                    <span
                      className="absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] font-semibold shadow-sm"
                      style={{
                        backgroundColor: demo.theme.hex,
                        color: demo.theme.onHex,
                      }}
                    >
                      Sample · {demo.theme.colourName}
                    </span>

                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 text-white">
                      <p className="font-display text-2xl font-semibold leading-tight text-white">
                        {demo.sampleHeading}
                      </p>
                      <p className="text-xs text-white/80">
                        {demo.highlights.join(" · ")}
                      </p>
                      <span
                        className="mt-1 inline-flex w-fit items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
                        style={{
                          backgroundColor: demo.theme.hex,
                          color: demo.theme.onHex,
                        }}
                      >
                        Open demo →
                      </span>
                    </div>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Focus ${demo.title} demo`}
                    className="relative block aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-white/60 bg-ink text-left cursor-pointer shadow-[0_24px_50px_-22px_rgba(25,19,56,0.4)]"
                  >
                    <Image
                      src={photo}
                      alt=""
                      fill
                      unoptimized={photo.startsWith("http")}
                      sizes="260px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/15" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <p className="font-display text-xl font-semibold text-white">
                        {demo.title}
                      </p>
                    </div>
                  </button>
                )}
              </motion.div>
            );
          })}

          {/* Prev / Next floating arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous demo"
            className="absolute left-1 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-mist bg-white/95 text-lg font-semibold text-ink shadow-md cursor-pointer transition-colors hover:border-ink sm:left-4"
          >
            ←
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next demo"
            className="absolute right-1 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-mist bg-white/95 text-lg font-semibold text-ink shadow-md cursor-pointer transition-colors hover:border-ink sm:right-4"
          >
            →
          </button>
        </div>

        {/* Active demo caption & CTA */}
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-sm font-medium text-ink/75">
            {activeDemo.sampleSubline}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href={`/demos/${activeDemo.id}`}
              className="inline-flex min-h-11 items-center rounded-full px-6 text-sm font-semibold transition-[filter] duration-200 hover:brightness-95"
              style={{
                backgroundImage: activeDemo.theme.buttonGradient,
                color: "#FFFFFF",
              }}
            >
              Open {activeDemo.theme.label} demo →
            </Link>
            <Link
              href="/demos"
              className={buttonClasses({ variant: "outline", size: "md" })}
            >
              View all 5 demos
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
