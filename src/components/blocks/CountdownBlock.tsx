"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { CountdownBlockData } from "@/lib/blocks/types";
import {
  formatIstDateTime,
  getCountdownParts,
  type CountdownParts,
} from "@/lib/utils/ist";

export interface CountdownBlockProps {
  data: CountdownBlockData;
  theme: OccasionTheme;
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function CountdownBlock({ data, theme }: CountdownBlockProps) {
  const [parts, setParts] = useState<CountdownParts | null>(null);
  const formattedTarget = formatIstDateTime(data.target);

  useEffect(() => {
    const update = () => {
      setParts(getCountdownParts(data.target, Date.now()));
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [data.target]);

  const tiles = [
    { label: "Days", value: parts ? String(parts.days) : "—" },
    { label: "Hours", value: parts ? pad2(parts.hours) : "—" },
    { label: "Minutes", value: parts ? pad2(parts.minutes) : "—" },
    { label: "Seconds", value: parts ? pad2(parts.seconds) : "—" },
  ];

  return (
    <section
      className="border-y border-mist bg-white py-14 sm:py-20"
      aria-labelledby="countdown-heading"
    >
      <Container className="flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-2">
          <h2
            id="countdown-heading"
            className="font-display text-3xl font-semibold text-ink sm:text-4xl"
          >
            {parts?.isPast ? "It’s celebration time!" : "Counting down to the moment"}
          </h2>
          <p className="text-sm font-medium text-ink/70 sm:text-base">
            {formattedTarget}
          </p>
        </div>

        <div
          className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
          aria-live="off"
        >
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className="flex flex-col items-center justify-center rounded-3xl border border-mist px-4 py-6"
              style={{ backgroundColor: theme.softHex }}
            >
              <span className="font-display text-4xl font-semibold text-ink tabular-nums sm:text-5xl">
                {tile.value}
              </span>
              <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-ink/70">
                {tile.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
