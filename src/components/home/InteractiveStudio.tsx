"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { formatINR, OCCASION_CARDS } from "@/data/catalog";
import type { Category } from "@/data/packages";
import {
  CATEGORY_IMAGES,
  STUDIO_BLOCKS,
  type StudioBlockId,
} from "@/data/showcase";
import { cn } from "@/lib/utils/cn";

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export interface InteractiveStudioProps {
  imageOverrides?: Partial<Record<Category, string>>;
}

export function InteractiveStudio({ imageOverrides }: InteractiveStudioProps = {}) {
  const prefersReduced = useReducedMotion();
  const [category, setCategory] = useState<Category>("wedding");
  const [recipientName, setRecipientName] = useState("Diya & Kabir");
  const [enabledBlocks, setEnabledBlocks] = useState<StudioBlockId[]>([
    "countdown",
    "gallery",
    "music",
    "qr",
  ]);

  const cardMeta =
    OCCASION_CARDS.find((item) => item.category === category) ??
    OCCASION_CARDS[0];
  const photo = imageOverrides?.[category] || CATEGORY_IMAGES[category];
  const displayName = recipientName.trim() || "Someone Special";

  const toggleBlock = (id: StudioBlockId) => {
    setEnabledBlocks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <Section
      tone="ink"
      spacing="lg"
      className="rangat-velvet-grid relative overflow-hidden"
      aria-labelledby="studio-heading"
    >
      {/* Ambient occasion-coloured spotlight behind phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[10%] h-[460px] w-[460px] rounded-full opacity-28 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: cardMeta.theme.hex }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[5%] h-[360px] w-[360px] rounded-full opacity-18 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: cardMeta.theme.hex }}
      />

      <Container className="relative z-10 flex flex-col gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
            Interactive Studio
          </span>
          <h2
            id="studio-heading"
            className="text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Preview your celebration website live
          </h2>
          <p className="text-sm leading-relaxed text-white/75 sm:text-base">
            Switch the occasion, type a name, and toggle celebration blocks to
            see how your link comes together on a phone.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Controls panel */}
          <div className="flex flex-col gap-6 rounded-3xl border border-white/15 bg-white/6 p-6 backdrop-blur-md sm:p-8 lg:col-span-6">
            {/* Step 1: Occasion */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
                1. Choose occasion
              </span>
              <div className="flex flex-wrap gap-2">
                {OCCASION_CARDS.map((item) => {
                  const selected = item.category === category;
                  return (
                    <button
                      key={item.category}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setCategory(item.category)}
                      className={cn(
                        "rangat-focus-light inline-flex min-h-10 items-center gap-2 rounded-full border px-3.5 text-xs font-semibold cursor-pointer transition-[background-color,border-color,color] duration-200 sm:text-sm",
                        selected
                          ? "border-transparent shadow-md"
                          : "border-white/20 bg-white/6 text-white hover:border-white/45",
                      )}
                      style={
                        selected
                          ? {
                              backgroundColor: item.theme.hex,
                              color: item.theme.onHex,
                            }
                          : undefined
                      }
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-2.5 w-2.5 rounded-full border",
                          selected ? "border-white/70 bg-white/30" : "border-black/15",
                        )}
                        style={
                          selected
                            ? { backgroundColor: item.theme.onHex }
                            : { backgroundColor: item.theme.hex }
                        }
                      />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Name */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="studio-recipient-name"
                className="text-xs font-semibold uppercase tracking-wider text-white/70"
              >
                2. Personalise heading
              </label>
              <input
                id="studio-recipient-name"
                value={recipientName}
                onChange={(event) => setRecipientName(event.target.value)}
                maxLength={36}
                placeholder="Type a name or couple..."
                className="rangat-focus-light min-h-12 w-full rounded-2xl border border-white/20 bg-white/10 px-4 text-base text-white placeholder:text-white/45 cursor-text transition-colors duration-200 focus-visible:border-white"
              />
            </div>

            {/* Step 3: Blocks */}
            <div className="flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/70">
                3. Toggle experience blocks
              </span>
              <div className="flex flex-wrap gap-2">
                {STUDIO_BLOCKS.map((block) => {
                  const active = enabledBlocks.includes(block.id);
                  return (
                    <button
                      key={block.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleBlock(block.id)}
                      className={cn(
                        "rangat-focus-light inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold cursor-pointer transition-colors duration-200",
                        active
                          ? "border-gold bg-gold/20 text-white"
                          : "border-white/15 bg-white/4 text-white/65 hover:border-white/35 hover:text-white",
                      )}
                    >
                      <span aria-hidden="true">{active ? "✓" : "+"}</span>
                      {block.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
              <div>
                <p className="text-xs text-white/60">Starting price</p>
                <p className="font-display text-2xl font-semibold text-white tabular-nums">
                  {formatINR(cardMeta.startingPrice)}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={`/order?category=${encodeURIComponent(category)}`}
                  className="rangat-focus-light inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition-[filter,transform] duration-200 hover:brightness-95 motion-safe:active:scale-[0.98]"
                  style={{
                    backgroundColor: cardMeta.theme.hex,
                    color: cardMeta.theme.onHex,
                  }}
                >
                  Order this style →
                </Link>
              </div>
            </div>
          </div>

          {/* 3D Phone live output */}
          <div className="flex justify-center lg:col-span-6">
            <Tilt3D maxTilt={10} className="w-full max-w-[310px] sm:max-w-[330px]">
              <div className="rounded-[2.6rem] border border-white/25 bg-[#0F0B24] p-3 shadow-[0_38px_90px_-20px_rgba(0,0,0,0.68)]">
                <div className="flex flex-col overflow-hidden rounded-[2rem] bg-white text-ink">
                  {/* Live photo header */}
                  <div className="relative h-56 w-full overflow-hidden bg-ink">
                    <Image
                      src={photo}
                      alt={`${cardMeta.label} preview artwork`}
                      fill
                      unoptimized={photo.startsWith("http")}
                      sizes="330px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/20" />
                    <div className="absolute inset-x-0 top-2.5 flex justify-center">
                      <span aria-hidden="true" className="h-1.5 w-14 rounded-full bg-white/40" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-center text-white">
                      <span
                        className="inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: cardMeta.theme.hex,
                          color: cardMeta.theme.onHex,
                        }}
                      >
                        {cardMeta.label} · {cardMeta.theme.colourName}
                      </span>
                      <p className="mt-1.5 font-display text-2xl font-semibold leading-tight text-white wrap-break-word">
                        {displayName}
                      </p>
                      <p lang="gu" className="font-gu text-xs text-white/85">
                        {cardMeta.gujarati}
                      </p>
                    </div>
                  </div>

                  {/* Live toggled block stack */}
                  <div className="flex min-h-[210px] flex-col gap-2 bg-pearl p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/55">
                      Enabled blocks ({enabledBlocks.length})
                    </p>

                    <AnimatePresence initial={false}>
                      {enabledBlocks.length === 0 ? (
                        <motion.p
                          key="empty"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="rounded-xl border border-dashed border-mist bg-white p-4 text-center text-xs text-ink/60"
                        >
                          Toggle any block on the left to preview it here.
                        </motion.p>
                      ) : (
                        enabledBlocks.map((id) => {
                          const label =
                            STUDIO_BLOCKS.find((b) => b.id === id)?.label ?? id;
                          return (
                            <motion.div
                              key={id}
                              layout={!prefersReduced}
                              initial={
                                prefersReduced
                                  ? false
                                  : { opacity: 0, y: 8, scale: 0.97 }
                              }
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={
                                prefersReduced
                                  ? undefined
                                  : { opacity: 0, scale: 0.95 }
                              }
                              transition={{ duration: 0.25, ease: EASE_RANGAT }}
                              className="flex items-center justify-between rounded-xl border border-mist bg-white px-3.5 py-2.5 text-xs font-semibold text-ink shadow-xs"
                            >
                              <span className="flex items-center gap-2">
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: cardMeta.theme.hex }}
                                />
                                {label}
                              </span>
                              <span className="text-[10px] font-medium text-ink/55">
                                Live
                              </span>
                            </motion.div>
                          );
                        })
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </Tilt3D>
          </div>
        </div>
      </Container>
    </Section>
  );
}
