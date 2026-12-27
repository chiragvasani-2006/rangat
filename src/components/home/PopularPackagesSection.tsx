"use client";

import { useState } from "react";
import Link from "next/link";
import { useOccasionTheme } from "@/components/layout/OccasionThemeProvider";
import { PackageCard } from "@/components/packages/PackageCard";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { getPackagesByCategory, OCCASION_CARDS } from "@/data/catalog";
import type { Category } from "@/data/packages";
import { cn } from "@/lib/utils/cn";

export function PopularPackagesSection() {
  const { setOccasion } = useOccasionTheme();
  const [category, setCategory] = useState<Category>("birthday");

  const activeMeta =
    OCCASION_CARDS.find((item) => item.category === category) ??
    OCCASION_CARDS[0];
  const tierPackages = getPackagesByCategory(category);

  return (
    <Section
      tone="ink"
      spacing="lg"
      className="rangat-velvet-grid relative overflow-hidden"
      aria-labelledby="popular-packages-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: activeMeta.theme.hex }}
      />

      <Container className="relative z-10 flex flex-col gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
            Transparent pricing
          </span>
          <h2
            id="popular-packages-heading"
            className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Choose the perfect plan
          </h2>
          <p className="text-sm leading-relaxed text-white/75 sm:text-base">
            Switch occasions to compare Silver, Gold and Premium packages. Every
            price is exact with 1-year hosting included.
          </p>
        </div>

        {/* Occasion switcher pills */}
        <div
          role="tablist"
          aria-label="Choose occasion to view packages"
          className="flex flex-wrap justify-center gap-2"
        >
          {OCCASION_CARDS.map((card) => {
            const selected = card.category === category;
            return (
              <button
                key={card.category}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setCategory(card.category);
                  setOccasion(card.theme.id);
                }}
                className={cn(
                  "rangat-focus-light inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold cursor-pointer transition-all duration-200",
                  selected
                    ? "border-transparent shadow-md"
                    : "border-white/20 bg-white/8 text-white hover:border-white/45",
                )}
                style={
                  selected
                    ? {
                        backgroundColor: card.theme.hex,
                        color: card.theme.onHex,
                      }
                    : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2.5 w-2.5 rounded-full border",
                    selected ? "border-white/70" : "border-black/15",
                  )}
                  style={
                    selected
                      ? { backgroundColor: card.theme.onHex }
                      : { backgroundColor: card.theme.hex }
                  }
                />
                {card.label}
              </button>
            );
          })}
        </div>

        {/* 3 tier cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tierPackages.map((pkg) => (
            <PackageCard
              key={`${pkg.category}-${pkg.tier}`}
              pkg={pkg}
              maxFeatures={7}
              className={
                pkg.tier === "premium"
                  ? "bg-white/6 border-gold shadow-none"
                  : ""
              }
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href={`/${category}`}
            className="rangat-focus-light inline-flex min-h-11 items-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Full {activeMeta.label} comparison →
          </Link>
          <Link
            href="/packages"
            className="rangat-focus-light inline-flex min-h-11 items-center rounded-full bg-gold px-6 text-sm font-semibold text-ink transition-[filter] hover:brightness-95"
          >
            Compare all 15 packages
          </Link>
        </div>
      </Container>
    </Section>
  );
}
