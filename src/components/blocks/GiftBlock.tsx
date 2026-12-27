"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { GiftBlockData } from "@/lib/blocks/types";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export interface GiftBlockProps {
  data: GiftBlockData;
  theme: OccasionTheme;
}

export function GiftBlock({ data, theme }: GiftBlockProps) {
  const prefersReduced = useReducedMotion();
  const [openedCount, setOpenedCount] = useState(0);

  if (data.reveals.length === 0) return null;

  const isOpen = openedCount > 0;
  const isFinished = openedCount >= data.reveals.length;
  const currentMessage =
    openedCount > 0 ? data.reveals[openedCount - 1] : null;

  const handleOpenNext = () => {
    if (isFinished) {
      setOpenedCount(0);
    } else {
      setOpenedCount((prev) => prev + 1);
    }
  };

  return (
    <section className="bg-pearl py-14 sm:py-20" aria-label="Gift opening">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-mist bg-white px-6 py-12 text-center sm:px-10">
          <button
            type="button"
            onClick={handleOpenNext}
            aria-label={
              isFinished
                ? "Close gift and replay"
                : isOpen
                  ? `Open next gift note (${openedCount} of ${data.reveals.length} opened)`
                  : "Tap to open the gift box"
            }
            className="group flex flex-col items-center gap-3 rounded-3xl p-4 cursor-pointer focus-visible:outline-offset-4"
          >
            {/* Interactive SVG gift box */}
            <div className="relative flex h-32 w-32 items-end justify-center">
              <motion.svg
                width="116"
                height="116"
                viewBox="0 0 120 120"
                aria-hidden="true"
                className="overflow-visible"
              >
                {/* Lid */}
                <motion.g
                  initial={false}
                  animate={
                    prefersReduced
                      ? { y: isOpen ? -14 : 0 }
                      : {
                          y: isOpen ? -24 : 0,
                          rotate: isOpen ? -16 : 0,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                  }}
                  style={{ transformOrigin: "20px 44px" }}
                >
                  {/* Bow */}
                  <path
                    d="M60 32 C46 14, 30 20, 42 32 Z"
                    fill={theme.hex}
                    opacity="0.9"
                  />
                  <path
                    d="M60 32 C74 14, 90 20, 78 32 Z"
                    fill={theme.hex}
                    opacity="0.9"
                  />
                  <rect
                    x="18"
                    y="32"
                    width="84"
                    height="18"
                    rx="6"
                    fill="#191338"
                  />
                  <rect
                    x="53"
                    y="32"
                    width="14"
                    height="18"
                    fill={theme.hex}
                  />
                </motion.g>

                {/* Box body */}
                <rect
                  x="24"
                  y="52"
                  width="72"
                  height="54"
                  rx="8"
                  fill={theme.softHex}
                  stroke="#191338"
                  strokeWidth="3"
                />
                <rect
                  x="53"
                  y="52"
                  width="14"
                  height="54"
                  fill={theme.hex}
                />
              </motion.svg>
            </div>

            <span
              className="inline-flex min-h-11 items-center rounded-full px-6 text-sm font-semibold transition-[filter,transform] duration-200 group-hover:brightness-95 motion-safe:active:scale-[0.98]"
              style={{ backgroundColor: theme.hex, color: theme.onHex }}
            >
              {isFinished
                ? "Replay gift box"
                : isOpen
                  ? "Open next reveal"
                  : "Tap to unwrap"}
            </span>
          </button>

          <div
            aria-live="polite"
            className="flex min-h-24 w-full flex-col items-center justify-center rounded-2xl px-5 py-4"
            style={{ backgroundColor: theme.softHex }}
          >
            <AnimatePresence mode="wait">
              {currentMessage ? (
                <motion.p
                  key={openedCount}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_RANGAT }}
                  className="whitespace-pre-line font-display text-xl font-semibold leading-snug text-ink sm:text-2xl"
                >
                  {currentMessage}
                </motion.p>
              ) : (
                <motion.p
                  key="prompt"
                  initial={false}
                  animate={{ opacity: 1 }}
                  className="text-sm font-medium text-ink/75"
                >
                  {data.reveals.length === 1
                    ? "1 hidden note inside."
                    : `${data.reveals.length} hidden notes inside — tap to reveal one by one.`}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {data.reveals.length > 1 ? (
            <div className="flex items-center gap-2" aria-hidden="true">
              {data.reveals.map((_, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2.5 rounded-full transition-colors duration-200"
                  style={{
                    backgroundColor:
                      idx < openedCount ? theme.hex : "#E9E6F2",
                  }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
