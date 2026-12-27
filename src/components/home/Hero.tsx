"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useOccasionTheme } from "@/components/layout/OccasionThemeProvider";
import { PhonePreview } from "@/components/home/PhonePreview";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import {
  BRAND,
  OCCASIONS,
  OCCASION_MAP,
  type OccasionId,
} from "@/data/brand";
import { getWhatsAppUrl } from "@/data/site";
import type { Category } from "@/data/packages";
import { cn } from "@/lib/utils/cn";

interface SpreadState {
  id: number;
  occasion: OccasionId;
  x: number;
  y: number;
  radius: number;
}

const EASE_RANGAT: readonly [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];
const SPREAD_DURATION_MS = 700;

const HERO_PILLS = [
  "No coding required",
  "Mobile-first design",
  "1-year hosting included",
] as const;

const LANTERNS = [
  { left: "12%", bottom: "12%", delay: "0s", size: 12 },
  { left: "46%", bottom: "18%", delay: "3.2s", size: 10 },
  { left: "84%", bottom: "10%", delay: "5.4s", size: 14 },
  { left: "66%", bottom: "22%", delay: "1.8s", size: 9 },
] as const;

export interface HeroProps {
  imageOverrides?: Partial<Record<Category, string>>;
}

export function Hero({ imageOverrides }: HeroProps = {}) {
  const { occasion, theme, setOccasion } = useOccasionTheme();
  const prefersReduced = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const swatchRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const spreadCounterRef = useRef(0);
  const settleTimerRef = useRef<number | null>(null);

  const [name, setName] = useState("");
  const [baseOccasion, setBaseOccasion] = useState<OccasionId>(occasion);
  const [spread, setSpread] = useState<SpreadState | null>(null);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  const triggerOccasionSpread = useCallback(
    (next: OccasionId, originX?: number, originY?: number) => {
      setOccasion(next);

      if (prefersReduced || !heroRef.current) {
        setBaseOccasion(next);
        setSpread(null);
        return;
      }

      const rect = heroRef.current.getBoundingClientRect();
      const x = originX ?? rect.width / 2;
      const y = originY ?? rect.height / 2;

      const d1 = Math.hypot(x, y);
      const d2 = Math.hypot(rect.width - x, y);
      const d3 = Math.hypot(x, rect.height - y);
      const d4 = Math.hypot(rect.width - x, rect.height - y);
      const radius = Math.ceil(Math.max(d1, d2, d3, d4));

      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }

      spreadCounterRef.current += 1;
      const spreadId = spreadCounterRef.current;

      setSpread({ id: spreadId, occasion: next, x, y, radius });

      settleTimerRef.current = window.setTimeout(() => {
        setBaseOccasion(next);
        setSpread((current) => (current?.id === spreadId ? null : current));
        settleTimerRef.current = null;
      }, SPREAD_DURATION_MS);
    },
    [prefersReduced, setOccasion],
  );

  const handleSwatchClick = (
    event: MouseEvent<HTMLButtonElement>,
    next: OccasionId,
  ) => {
    if (!heroRef.current) {
      triggerOccasionSpread(next);
      return;
    }

    const heroRect = heroRef.current.getBoundingClientRect();
    const btnRect = event.currentTarget.getBoundingClientRect();
    const isKeyboardTrigger = event.clientX === 0 && event.clientY === 0;

    const x = isKeyboardTrigger
      ? btnRect.left - heroRect.left + btnRect.width / 2
      : event.clientX - heroRect.left;
    const y = isKeyboardTrigger
      ? btnRect.top - heroRect.top + btnRect.height / 2
      : event.clientY - heroRect.top;

    triggerOccasionSpread(next, x, y);
  };

  const handleSwatchKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % OCCASIONS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + OCCASIONS.length) % OCCASIONS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = OCCASIONS.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const targetButton = swatchRefs.current[nextIndex];
    const targetOccasion = OCCASIONS[nextIndex];
    if (!targetButton || !targetOccasion) return;

    targetButton.focus();

    if (heroRef.current) {
      const heroRect = heroRef.current.getBoundingClientRect();
      const btnRect = targetButton.getBoundingClientRect();
      triggerOccasionSpread(
        targetOccasion.id,
        btnRect.left - heroRect.left + btnRect.width / 2,
        btnRect.top - heroRect.top + btnRect.height / 2,
      );
    } else {
      triggerOccasionSpread(targetOccasion.id);
    }
  };

  const baseTheme = OCCASION_MAP[baseOccasion];
  const spreadTheme = spread ? OCCASION_MAP[spread.occasion] : null;
  const whatsappUrl = getWhatsAppUrl(
    `Hello RANGAT, I'd like a ${theme.label} website${name.trim() ? ` for ${name.trim()}` : ""}.`,
  );

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-title"
      className="relative -mt-19 overflow-hidden border-b border-mist pt-24 pb-16 sm:-mt-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
      style={{ background: baseTheme.heroGlow }}
    >
      {/* Spreading silk-tinted colour wash from the tap point (clip-path circle, 700ms) */}
      {spread && spreadTheme ? (
        <motion.div
          key={spread.id}
          aria-hidden="true"
          initial={{
            clipPath: `circle(0px at ${spread.x}px ${spread.y}px)`,
          }}
          animate={{
            clipPath: `circle(${spread.radius}px at ${spread.x}px ${spread.y}px)`,
          }}
          transition={{ duration: SPREAD_DURATION_MS / 1000, ease: EASE_RANGAT }}
          className="pointer-events-none absolute inset-0 z-0 will-change-[clip-path]"
          style={{ background: spreadTheme.heroGlow }}
        />
      ) : null}

      {/* Luxury stationery diamond-lattice texture layer */}
      <div
        aria-hidden="true"
        className="rangat-stationery pointer-events-none absolute inset-0 z-0 opacity-95"
      />

      {/* Soft jewel ambient halo behind right 3D phone fan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[8%] z-0 h-[440px] w-[440px] rounded-full opacity-22 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: theme.hex }}
      />

      {/* Subtle warm rising golden lantern sparks (motion-safe only) */}
      {LANTERNS.map((lantern, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="rangat-lantern pointer-events-none absolute z-0 hidden rounded-full bg-gradient-to-t from-[#E5A03A] to-[#FFF2CF] opacity-0 sm:block"
          style={{
            left: lantern.left,
            bottom: lantern.bottom,
            width: lantern.size,
            height: lantern.size * 1.35,
            animationDelay: lantern.delay,
            boxShadow: "0 0 18px 4px rgba(229, 160, 58, 0.45)",
          }}
        />
      ))}

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Luxury editorial serif + romantic script accent */}
          <div className="flex flex-col items-start gap-4 sm:gap-6 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E3CFA9] bg-white/85 px-3.5 py-1 text-xs font-semibold text-[#8A6327] shadow-[0_8px_20px_-14px_rgba(138,99,39,0.55)] backdrop-blur-sm sm:px-4 sm:py-1.5">
              <span aria-hidden="true" className="text-[#C9A46A]">
                ✦
              </span>
              <span lang="gu" className="font-gu text-xs font-medium text-ink sm:text-sm">
                {BRAND.taglineGu}
              </span>
              <span aria-hidden="true" className="text-[#C9A46A]">
                ✦
              </span>
            </span>

            <div className="flex flex-col gap-2 sm:gap-3">
              <h1
                id="hero-title"
                className="font-display text-[2.35rem] font-semibold leading-[1.03] tracking-tight text-ink sm:text-[3.5rem] lg:text-[4rem]"
              >
                Every Moment Deserves{" "}
                <span
                  className="font-script block pt-0.5 text-[2.75rem] font-normal leading-[1.05] sm:text-[3.9rem] lg:text-[4.45rem]"
                  style={{ color: theme.hex }}
                >
                  Its Own Colour.
                </span>
              </h1>
              <p className="max-w-lg text-sm leading-relaxed text-[#68525A] sm:text-lg">
                Personal websites for birthdays, weddings, anniversaries and
                surprises, designed with warmth for you.
              </p>
            </div>

            {/* Subtle gold-bordered capability pills (tablet & desktop to keep 360px hero super clean) */}
            <div className="hidden flex-wrap gap-2 sm:flex">
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E3CFA9] bg-white/85 px-3 py-1 text-xs font-semibold text-[#5A3F32]"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={theme.hex}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {pill}
                </span>
              ))}
            </div>

            {/* Name input — compact on mobile so preview card shines right below */}
            <div className="w-full max-w-md">
              <label
                htmlFor="hero-person-name"
                className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#8A6327] sm:mb-2 sm:text-xs"
              >
                Whose moment is it?
              </label>
              <Input
                id="hero-person-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Type a name to preview live..."
                maxLength={40}
                autoComplete="off"
                className="min-h-11 border-[#DFCBB0] shadow-[0_10px_28px_-18px_rgba(42,11,22,0.35)] sm:min-h-12"
              />
            </div>

            {/* Occasion colour swatches */}
            <div className="flex w-full flex-col gap-2.5">
              <span
                id="hero-occasion-label"
                className="text-xs font-semibold uppercase tracking-wider text-[#8A6327]"
              >
                Pick an occasion colour
              </span>
              <div
                role="radiogroup"
                aria-labelledby="hero-occasion-label"
                className="flex flex-wrap gap-1.5 sm:gap-2"
              >
                {OCCASIONS.map((item, index) => {
                  const selected = item.id === occasion;
                  return (
                    <button
                      key={item.id}
                      ref={(node) => {
                        swatchRefs.current[index] = node;
                      }}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onClick={(event) => handleSwatchClick(event, item.id)}
                      onKeyDown={(event) => handleSwatchKeyDown(event, index)}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold cursor-pointer transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.97] sm:min-h-11 sm:gap-2 sm:px-3.5 sm:text-sm",
                        selected
                          ? "border-transparent text-white shadow-[0_10px_24px_-10px_rgba(42,11,22,0.5)]"
                          : "border-[#E3CFA9] bg-white/90 text-ink hover:border-gold hover:bg-white",
                      )}
                      style={
                        selected
                          ? { backgroundImage: item.buttonGradient }
                          : undefined
                      }
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 rounded-full border",
                          selected ? "border-white/70" : "border-black/15",
                        )}
                        style={{
                          backgroundColor: selected ? "#FFFFFF" : item.hex,
                        }}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex w-full flex-wrap items-center gap-3 pt-1">
              <Link
                href="/packages"
                className="inline-flex min-h-13 items-center justify-center rounded-full px-8 text-base font-semibold text-white whitespace-nowrap shadow-[0_16px_34px_-12px_rgba(122,15,46,0.55)] transition-[filter,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:brightness-110 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]"
                style={{ backgroundImage: theme.buttonGradient }}
              >
                See packages →
              </Link>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center rounded-full border border-[#D9C39B] bg-white px-7 text-base font-semibold text-ink whitespace-nowrap shadow-[0_8px_22px_-16px_rgba(90,40,20,0.4)] transition-[border-color,background-color,transform] duration-200 hover:border-gold hover:bg-[#FFFBF5] motion-safe:active:scale-[0.98]"
                >
                  Order on WhatsApp
                </a>
              ) : (
                <Link
                  href="/order"
                  className="inline-flex min-h-13 items-center justify-center rounded-full border border-[#D9C39B] bg-white px-7 text-base font-semibold text-ink whitespace-nowrap shadow-[0_8px_22px_-16px_rgba(90,40,20,0.4)] transition-[border-color,background-color,transform] duration-200 hover:border-gold hover:bg-[#FFFBF5] motion-safe:active:scale-[0.98]"
                >
                  Order on WhatsApp
                </Link>
              )}

              <Link
                href="/demos"
                className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-semibold text-[#8A6327] underline underline-offset-4 transition-opacity duration-200 hover:opacity-75"
              >
                View demo
              </Link>
            </div>
          </div>

          {/* Right column: 3D layered luxury phone fan showcase */}
          <div className="lg:col-span-6">
            <PhonePreview
              name={name}
              theme={theme}
              isLightSurface
              imageOverrides={imageOverrides}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
