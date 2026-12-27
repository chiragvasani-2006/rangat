"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { useOccasionTheme } from "@/components/layout/OccasionThemeProvider";
import { ComparisonTable } from "@/components/packages/ComparisonTable";
import { PackageCard } from "@/components/packages/PackageCard";
import {
  getOccasionForCategory,
  getPackagesByCategory,
  OCCASION_CARDS,
} from "@/data/catalog";
import { PACKAGES, type Category } from "@/data/packages";
import { cn } from "@/lib/utils/cn";

type TabValue = "all" | Category;

interface TabOption {
  value: TabValue;
  label: string;
  count: number;
  hex?: string;
}

const TAB_OPTIONS: readonly TabOption[] = [
  { value: "all", label: "All occasions", count: PACKAGES.length },
  ...OCCASION_CARDS.map((card) => ({
    value: card.category,
    label: card.label,
    count: getPackagesByCategory(card.category).length,
    hex: card.theme.hex,
  })),
];

export function PackagesTabs() {
  const { setOccasion } = useOccasionTheme();
  const [activeTab, setActiveTab] = useState<TabValue>("all");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = (value: TabValue) => {
    setActiveTab(value);
    if (value !== "all") {
      setOccasion(getOccasionForCategory(value).id);
    }
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TAB_OPTIONS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TAB_OPTIONS.length) % TAB_OPTIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TAB_OPTIONS.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const target = TAB_OPTIONS[nextIndex];
    const button = tabRefs.current[nextIndex];
    if (!target || !button) return;

    button.focus();
    selectTab(target.value);
  };

  const visibleCategories: readonly Category[] =
    activeTab === "all"
      ? OCCASION_CARDS.map((card) => card.category)
      : [activeTab];

  return (
    <div className="flex flex-col gap-10">
      {/* Accessible tablist */}
      <div
        role="tablist"
        aria-label="Filter packages by occasion"
        className="flex flex-wrap gap-2"
      >
        {TAB_OPTIONS.map((tab, index) => {
          const selected = tab.value === activeTab;
          return (
            <button
              key={tab.value}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.value}`}
              aria-selected={selected}
              aria-controls="packages-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(tab.value)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold cursor-pointer transition-[background-color,border-color,color] duration-200 ease-[cubic-bezier(.22,1,.36,1)]",
                selected
                  ? "border-ink bg-ink text-white rangat-focus-light"
                  : "border-mist bg-white text-ink hover:border-ink/40",
              )}
            >
              {tab.hex ? (
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: tab.hex }}
                />
              ) : null}
              <span>{tab.label}</span>
              <span
                className={cn(
                  "text-xs tabular-nums",
                  selected ? "text-white/75" : "text-ink/55",
                )}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab panel */}
      <div
        id="packages-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="flex flex-col gap-16"
      >
        {visibleCategories.map((category) => {
          const cardMeta = OCCASION_CARDS.find(
            (item) => item.category === category,
          );
          if (!cardMeta) return null;

          const packages = getPackagesByCategory(category);

          return (
            <section
              key={category}
              id={category}
              aria-labelledby={`heading-${category}`}
              className="flex scroll-mt-24 flex-col gap-6"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-mist pb-4 sm:flex-row sm:items-end">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 rounded-full"
                      style={{ backgroundColor: cardMeta.theme.hex }}
                    />
                    <span
                      lang="gu"
                      className="font-gu text-base font-medium text-ink/80"
                    >
                      {cardMeta.gujarati}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                      {cardMeta.theme.colourName}
                    </span>
                  </div>
                  <h2
                    id={`heading-${category}`}
                    className="font-display text-3xl font-semibold text-ink"
                  >
                    {cardMeta.label} packages
                  </h2>
                </div>
                <Link
                  href={`/${category}`}
                  className="inline-flex min-h-10 items-center text-sm font-semibold text-ink underline underline-offset-4 transition-opacity duration-200 hover:opacity-75"
                >
                  Open {cardMeta.label.toLowerCase()} page →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {packages.map((pkg) => (
                  <PackageCard
                    key={`${pkg.category}-${pkg.tier}`}
                    pkg={pkg}
                  />
                ))}
              </div>

              {activeTab !== "all" ? (
                <div className="flex flex-col gap-3 pt-2">
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    Compare {cardMeta.label.toLowerCase()} tiers
                  </h3>
                  <ComparisonTable category={category} />
                </div>
              ) : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}
