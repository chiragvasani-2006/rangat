"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { SurpriseBlockData } from "@/lib/blocks/types";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export interface SurpriseBlockProps {
  data: SurpriseBlockData;
  theme: OccasionTheme;
}

export function SurpriseBlock({ data, theme }: SurpriseBlockProps) {
  const prefersReduced = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      className="border-y border-mist bg-white py-14 sm:py-20"
      aria-label="Surprise reveal"
    >
      <Container>
        <div
          className="relative mx-auto flex max-w-2xl flex-col items-center overflow-hidden rounded-3xl border border-mist px-6 py-12 text-center sm:px-10 sm:py-16"
          style={{
            backgroundColor: revealed ? theme.softHex : theme.hex,
            color: revealed ? "#191338" : theme.onHex,
          }}
        >
          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.div
                key="sealed"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: EASE_RANGAT }}
                className="flex flex-col items-center gap-5"
              >
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 items-center justify-center rounded-full border border-current/25 bg-white/15"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2 14.5 9.5 22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
                  </svg>
                </span>
                <p className="font-display text-2xl font-semibold sm:text-3xl">
                  A little surprise is waiting
                </p>
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className={`inline-flex min-h-12 items-center justify-center rounded-full px-8 text-base font-semibold cursor-pointer transition-[transform,filter] duration-200 hover:brightness-95 motion-safe:active:scale-[0.98] ${
                    theme.onHex === "#191338"
                      ? "bg-ink text-white focus-visible:outline-ink"
                      : "bg-white text-ink rangat-focus-light"
                  }`}
                >
                  {data.buttonLabel}
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="revealed"
                role="status"
                aria-live="polite"
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, clipPath: "circle(0% at 50% 50%)" }
                }
                animate={{
                  opacity: 1,
                  clipPath: "circle(150% at 50% 50%)",
                }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.65, ease: EASE_RANGAT }}
                className="flex flex-col items-center gap-5"
              >
                <span
                  className="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ backgroundColor: theme.hex, color: theme.onHex }}
                >
                  Surprise!
                </span>
                <p className="whitespace-pre-line font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                  {data.reveal}
                </p>
                <button
                  type="button"
                  onClick={() => setRevealed(false)}
                  className="mt-2 inline-flex min-h-10 items-center rounded-full border border-ink/25 bg-white px-5 text-sm font-semibold text-ink cursor-pointer transition-colors duration-200 hover:border-ink"
                >
                  Hide again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
