"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { LettersBlockData } from "@/lib/blocks/types";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export interface LettersBlockProps {
  data: LettersBlockData;
  theme: OccasionTheme;
}

export function LettersBlock({ data, theme }: LettersBlockProps) {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenIndex(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openIndex]);

  if (data.items.length === 0) return null;

  const activeLetter = openIndex !== null ? data.items[openIndex] : null;

  return (
    <section
      className="border-y border-mist bg-white py-14 sm:py-20"
      aria-label="Personal letters"
    >
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Letters for you
          </h2>
          <p className="text-sm text-ink/70">Tap any envelope to read.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((letter, index) => (
            <button
              key={`${letter.title}-${index}`}
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group flex min-h-36 flex-col justify-between gap-4 rounded-3xl border border-mist bg-pearl p-6 text-left cursor-pointer transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:border-ink/35 hover:shadow-[0_14px_28px_-18px_rgba(25,19,56,0.28)] motion-safe:hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ backgroundColor: theme.softHex, color: "#191338" }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="text-xs font-semibold text-ink/60 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {letter.title}
                </h3>
                <span
                  className="mt-1 inline-block text-xs font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{
                    color:
                      theme.id === "birthday" ? "#8A5100" : theme.deepHex,
                  }}
                >
                  Open letter →
                </span>
              </div>
            </button>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {activeLetter ? (
          <motion.div
            key="letter-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeLetter.title}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpenIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_RANGAT }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-mist bg-pearl shadow-2xl"
            >
              <div
                className="flex items-center justify-between gap-4 border-b border-mist px-6 py-4"
                style={{ backgroundColor: theme.softHex }}
              >
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {activeLetter.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  className="inline-flex min-h-10 shrink-0 items-center rounded-full border border-ink/25 bg-white px-4 text-sm font-semibold text-ink cursor-pointer hover:border-ink"
                >
                  Close
                </button>
              </div>
              <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
                <p className="whitespace-pre-line text-base leading-relaxed text-ink/85 sm:text-lg">
                  {activeLetter.body}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
