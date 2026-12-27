"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { CounterBlockData } from "@/lib/blocks/types";
import {
  formatIstDate,
  getElapsedParts,
  type ElapsedParts,
} from "@/lib/utils/ist";

export interface CounterBlockProps {
  data: CounterBlockData;
  theme: OccasionTheme;
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

export function CounterBlock({ data, theme }: CounterBlockProps) {
  const [elapsed, setElapsed] = useState<ElapsedParts | null>(null);
  const formattedSince = formatIstDate(data.since);

  useEffect(() => {
    const update = () => {
      setElapsed(getElapsedParts(data.since, Date.now()));
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [data.since]);

  const primaryTiles = [
    { label: "Years", value: elapsed ? String(elapsed.years) : "—" },
    { label: "Months", value: elapsed ? String(elapsed.months) : "—" },
    { label: "Days", value: elapsed ? String(elapsed.days) : "—" },
  ];

  return (
    <section
      className="bg-pearl py-14 sm:py-20"
      aria-labelledby="counter-heading"
    >
      <Container className="flex flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-2">
          <h2
            id="counter-heading"
            className="font-display text-3xl font-semibold text-ink sm:text-4xl"
          >
            {elapsed?.isFuture ? "Our journey begins soon" : "Together since"}
          </h2>
          <p className="text-sm font-medium text-ink/70 sm:text-base">
            {formattedSince}
          </p>
        </div>

        <div className="grid w-full max-w-xl grid-cols-3 gap-3 sm:gap-4">
          {primaryTiles.map((tile) => (
            <div
              key={tile.label}
              className="flex flex-col items-center justify-center rounded-3xl border border-mist bg-white px-3 py-6"
            >
              <span
                className="font-display text-3xl font-semibold tabular-nums sm:text-5xl"
                style={{
                  color:
                    theme.id === "birthday" ? "#8A5100" : theme.deepHex,
                }}
              >
                {tile.value}
              </span>
              <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-ink/70">
                {tile.label}
              </span>
            </div>
          ))}
        </div>

        {elapsed && !elapsed.isFuture ? (
          <p className="rounded-full border border-mist bg-white px-4 py-2 text-xs font-semibold text-ink/80 tabular-nums sm:text-sm">
            {new Intl.NumberFormat("en-IN").format(elapsed.totalDays)} total days ·{" "}
            {pad2(elapsed.hours)}h {pad2(elapsed.minutes)}m {pad2(elapsed.seconds)}s
          </p>
        ) : null}
      </Container>
    </section>
  );
}
