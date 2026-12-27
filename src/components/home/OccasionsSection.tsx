"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { formatINR, OCCASION_CARDS } from "@/data/catalog";
import type { Category } from "@/data/packages";
import { CATEGORY_IMAGES } from "@/data/showcase";
import { cn } from "@/lib/utils/cn";

export interface OccasionCardOverride {
  title?: string;
  summary?: string;
  imageUrl?: string;
}

export interface OccasionsSectionProps {
  overrides?: Partial<Record<Category, OccasionCardOverride>>;
}

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function OccasionsSection({ overrides }: OccasionsSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <Section
      tone="pearl"
      spacing="lg"
      className="rangat-stationery relative overflow-hidden"
      aria-labelledby="occasions-heading"
    >
      <Container className="flex flex-col gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E3CFA9] bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#8A6327]">
            <span aria-hidden="true" className="text-[#C9A46A]">✦</span>
            Five Celebration Worlds
            <span aria-hidden="true" className="text-[#C9A46A]">✦</span>
          </span>
          <h2
            id="occasions-heading"
            className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Everything your celebration{" "}
            <span className="font-script block pt-0.5 text-4xl font-normal text-accent sm:inline sm:text-5xl lg:text-[3.6rem]">
              deserves
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-[#68525A] sm:text-base">
            Each occasion has its own curated colour story, photography mood,
            and interactive celebration blocks.
          </p>
        </div>

        {/* Unique Editorial Bento Gallery:
            Mobile: crisp 1-col tall photo cards (zero clutter!)
            Desktop: 6-col asymmetric luxury magazine bento (Row 1: 3+3 or Wedding spotlight 4+2, Row 2: 2+2+2) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          {OCCASION_CARDS.map((card, index) => {
            const override = overrides?.[card.category];
            const imageSrc = override?.imageUrl || CATEGORY_IMAGES[card.category];
            const displayTitle = override?.title || `${card.label} Websites`;
            const displaySummary = override?.summary || card.summary;

            const isWeddingSpotlight = index === 1; // Wedding featured extra wide!
            const colSpanClass =
              index === 0
                ? "lg:col-span-2"
                : isWeddingSpotlight
                  ? "sm:col-span-2 lg:col-span-4"
                  : "lg:col-span-2";

            return (
              <motion.div
                key={card.category}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.06, 0.25),
                  ease: EASE_RANGAT,
                }}
                className={colSpanClass}
              >
                <Tilt3D
                  maxTilt={5}
                  className={cn(
                    "h-full rounded-[2rem]",
                    isWeddingSpotlight ? "min-h-[340px] sm:min-h-[360px]" : "min-h-[340px]",
                  )}
                >
                  <Link
                    href={`/${card.category}`}
                    data-cursor="open"
                    className="group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] border border-[#E3CFA9]/70 bg-[#1C0712] text-[#FBF4EC] shadow-[0_24px_60px_-24px_rgba(42,11,22,0.48)] transition-[border-color,box-shadow] duration-300 hover:border-gold hover:shadow-[0_32px_72px_-22px_rgba(42,11,22,0.62)]"
                  >
                    <Image
                      src={imageSrc}
                      alt={`${card.label} celebration design preview`}
                      fill
                      unoptimized={imageSrc.startsWith("http")}
                      sizes={
                        isWeddingSpotlight
                          ? "(max-width: 1024px) 95vw, 66vw"
                          : "(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-105"
                    />

                    {/* Deep warm wine gradient scrim for effortless AA+ contrast */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(28,7,18,0.28) 0%, rgba(28,7,18,0.18) 34%, rgba(28,7,18,0.88) 100%)",
                      }}
                    />

                    {/* Top gold hairline shimmer */}
                    <div
                      aria-hidden="true"
                      className="rangat-shimmer-top absolute inset-x-0 top-0 h-px opacity-80"
                    />

                    {/* Top row */}
                    <div className="relative z-10 flex items-center justify-between gap-2 p-5 sm:p-6">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm"
                        style={{ backgroundImage: card.theme.buttonGradient }}
                      >
                        <span aria-hidden="true" className="opacity-85">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>{card.theme.colourName}</span>
                      </span>

                      <span
                        lang="gu"
                        className="rounded-full border border-white/25 bg-[#1C0712]/45 px-3 py-1 font-gu text-xs text-[#FBF4EC] backdrop-blur-sm"
                      >
                        {card.gujarati}
                      </span>
                    </div>

                    {/* Bottom content */}
                    <div className="relative z-10 flex flex-col gap-2.5 p-5 sm:p-7">
                      {isWeddingSpotlight ? (
                        <span className="w-fit rounded-full border border-gold/50 bg-gold/15 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F4E1BF] backdrop-blur-sm">
                          ✦ Royal Edition
                        </span>
                      ) : null}

                      <h3
                        className={cn(
                          "font-display font-semibold leading-tight text-white",
                          isWeddingSpotlight
                            ? "text-3xl sm:text-4xl lg:text-[2.75rem]"
                            : "text-2xl sm:text-3xl",
                        )}
                      >
                        {displayTitle}
                      </h3>

                      <p
                        className={cn(
                          "text-sm leading-relaxed text-[#F5EAE0]/88",
                          isWeddingSpotlight ? "max-w-lg sm:text-base" : "max-w-sm",
                        )}
                      >
                        {displaySummary}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                        <span className="text-sm font-semibold text-[#F4E1BF] tabular-nums">
                          From {formatINR(card.startingPrice)}
                        </span>
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white transition-transform duration-200 group-hover:translate-x-0.5"
                          style={{ backgroundImage: card.theme.buttonGradient }}
                        >
                          Explore →
                        </span>
                      </div>
                    </div>
                  </Link>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center">
          <Link
            href="/packages"
            className="inline-flex min-h-11 items-center rounded-full border border-[#D9C39B] bg-white px-7 text-sm font-semibold text-ink shadow-xs transition-colors hover:border-gold hover:bg-[#FFFBF5]"
          >
            Compare all 15 packages →
          </Link>
        </div>
      </Container>
    </Section>
  );
}
