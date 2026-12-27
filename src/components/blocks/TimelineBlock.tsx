"use client";

import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { TimelineBlockData } from "@/lib/blocks/types";
import { formatIstDate } from "@/lib/utils/ist";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export interface TimelineBlockProps {
  data: TimelineBlockData;
  theme: OccasionTheme;
}

export function TimelineBlock({ data, theme }: TimelineBlockProps) {
  const prefersReduced = useReducedMotion();

  if (data.items.length === 0) return null;

  return (
    <section className="bg-pearl py-14 sm:py-20" aria-label="Timeline">
      <Container className="flex flex-col gap-8">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Timeline
        </h2>

        <ol className="relative flex flex-col gap-6 border-l-2 border-mist pl-6 sm:pl-8">
          {data.items.map((item, index) => (
            <motion.li
              key={`${item.date}-${item.title}-${index}`}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.05, 0.2),
                ease: EASE_RANGAT,
              }}
              className="relative rounded-3xl border border-mist bg-white p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[33px] h-4 w-4 rounded-full border-2 border-white shadow-sm sm:-left-[41px]"
                style={{ backgroundColor: theme.hex }}
              />
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{
                  color:
                    theme.id === "birthday" ? "#8A5100" : theme.deepHex,
                }}
              >
                {formatIstDate(item.date)}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
                {item.title}
              </h3>
              {item.body ? (
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/80 sm:text-base">
                  {item.body}
                </p>
              ) : null}
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
