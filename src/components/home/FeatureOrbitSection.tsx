"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ORBIT_FEATURES, type OrbitFeature } from "@/data/showcase";
import { cn } from "@/lib/utils/cn";

const LEFT_FEATURES = ORBIT_FEATURES.filter((item) => item.side === "left");
const RIGHT_FEATURES = ORBIT_FEATURES.filter((item) => item.side === "right");

function FeaturePill({
  feature,
  active,
  onSelect,
}: {
  feature: OrbitFeature;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl border p-4 text-left cursor-pointer transition-[border-color,background-color,box-shadow,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:hover:-translate-y-0.5",
        active
          ? "border-ink bg-ink text-white shadow-[0_18px_36px_-20px_rgba(25,19,56,0.5)] rangat-focus-light"
          : "border-mist bg-white text-ink hover:border-ink/35",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-3 w-3 shrink-0 rounded-full",
          active ? "bg-accent" : "bg-accent/70",
        )}
      />
      <div className="min-w-0">
        <p className="font-sans text-sm font-bold leading-snug">
          {feature.title}
        </p>
        <p
          className={cn(
            "text-xs leading-snug",
            active ? "text-white/75" : "text-ink/65",
          )}
        >
          {feature.caption}
        </p>
      </div>
    </button>
  );
}

export function FeatureOrbitSection() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(ORBIT_FEATURES[0].id);
  const activeFeature =
    ORBIT_FEATURES.find((item) => item.id === selectedId) ?? ORBIT_FEATURES[0];

  return (
    <Section tone="pearl" spacing="lg" aria-labelledby="features-orbit-heading">
      <Container className="flex flex-col gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-mist bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink/70">
            Crafted blocks
          </span>
          <h2
            id="features-orbit-heading"
            className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Everything your guests need, beautifully together
          </h2>
          <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
            Tap any feature card to preview how it lives inside a RANGAT
            celebration website.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left column features */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {LEFT_FEATURES.map((feature) => (
              <FeaturePill
                key={feature.id}
                feature={feature}
                active={feature.id === selectedId}
                onSelect={() => setSelectedId(feature.id)}
              />
            ))}
          </div>

          {/* Center floating 3D phone */}
          <div className="flex justify-center lg:col-span-4">
            <Tilt3D maxTilt={10} className="w-full max-w-[270px]">
              <div className="rounded-[2.4rem] bg-ink p-3 shadow-[0_32px_70px_-20px_rgba(25,19,56,0.52)] ring-1 ring-white/25">
                <div className="flex min-h-[360px] flex-col items-center justify-between rounded-[1.85rem] bg-white p-5 text-center">
                  <span aria-hidden="true" className="h-1.5 w-14 rounded-full bg-mist" />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeFeature.id}
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.96 }
                      }
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col items-center gap-3 py-6"
                    >
                      <span className="rounded-full bg-accent-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">
                        {activeFeature.previewTag}
                      </span>
                      <div
                        aria-hidden="true"
                        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-accent-contrast shadow-md"
                      >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2 14.5 9.5 22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z" />
                        </svg>
                      </div>
                      <h3 className="font-display text-2xl font-semibold leading-tight text-ink">
                        {activeFeature.previewHeading}
                      </h3>
                      <p className="text-xs leading-relaxed text-ink/75">
                        {activeFeature.previewBody}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="w-full rounded-2xl bg-pearl px-3 py-2 text-[11px] font-semibold text-ink/70 border border-mist">
                    Included across RANGAT packages
                  </div>
                </div>
              </div>
            </Tilt3D>
          </div>

          {/* Right column features */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {RIGHT_FEATURES.map((feature) => (
              <FeaturePill
                key={feature.id}
                feature={feature}
                active={feature.id === selectedId}
                onSelect={() => setSelectedId(feature.id)}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
