"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import type { OccasionId, OccasionTheme } from "@/data/brand";
import { CATEGORY_IMAGES } from "@/data/showcase";
import type { Category } from "@/data/packages";

interface OccasionPreviewCopy {
  readonly eyebrow: string;
  readonly category: Category;
  readonly heading: (name: string) => string;
  readonly body: string;
  readonly gujarati: string;
  readonly pill: string;
}

const PREVIEW_COPY: Record<OccasionId, OccasionPreviewCopy> = {
  birthday: {
    eyebrow: "Birthday edition",
    category: "birthday",
    heading: (name) => `Happy Birthday, ${name}`,
    body: "A day full of laughter, memories & warm wishes.",
    gujarati: "જન્મદિવસની શુભેચ્છા",
    pill: "Wishes & photos",
  },
  wedding: {
    eyebrow: "Wedding edition",
    category: "wedding",
    heading: (name) => `${name}’s Wedding`,
    body: "Together forever, celebrated with everyone you love.",
    gujarati: "શુભ લગ્ન",
    pill: "Events & maps",
  },
  anniversary: {
    eyebrow: "Anniversary edition",
    category: "anniversary",
    heading: (name) => `Happy Anniversary, ${name}`,
    body: "Every year together, every story kept in one place.",
    gujarati: "વર્ષગાંઠની શુભેચ્છા",
    pill: "Our timeline",
  },
  love: {
    eyebrow: "Love story edition",
    category: "love-story",
    heading: (name) => `For ${name}`,
    body: "Little notes, favourite photos & the story of us.",
    gujarati: "પ્રેમની સુંદર રંગત",
    pill: "Love letters",
  },
  surprise: {
    eyebrow: "Surprise edition",
    category: "surprise",
    heading: (name) => `A Surprise for ${name}`,
    body: "Tap to unwrap a gift made just for this moment.",
    gujarati: "ખાસ સરપ્રાઇઝ",
    pill: "Gift reveal",
  },
};

const SIDE_CATEGORIES: Record<OccasionId, [Category, Category]> = {
  birthday: ["wedding", "love-story"],
  wedding: ["anniversary", "birthday"],
  anniversary: ["love-story", "wedding"],
  love: ["surprise", "anniversary"],
  surprise: ["birthday", "wedding"],
};

function MiniQrGraphic({ color }: { color: string }) {
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="7" height="7" rx="1.2" fill={color} />
      <rect x="4" y="4" width="3" height="3" fill="#fff" />
      <rect x="15" y="2" width="7" height="7" rx="1.2" fill={color} />
      <rect x="17" y="4" width="3" height="3" fill="#fff" />
      <rect x="2" y="15" width="7" height="7" rx="1.2" fill={color} />
      <rect x="4" y="17" width="3" height="3" fill="#fff" />
      <rect x="11" y="2" width="2" height="2" fill={color} />
      <rect x="11" y="6" width="2" height="4" fill={color} />
      <rect x="15" y="11" width="3" height="2" fill={color} />
      <rect x="20" y="11" width="2" height="4" fill={color} />
      <rect x="11" y="13" width="3" height="3" fill={color} />
      <rect x="16" y="16" width="2" height="2" fill={color} />
      <rect x="19" y="19" width="3" height="3" fill={color} />
      <rect x="11" y="19" width="3" height="3" fill={color} />
      <rect x="2" y="11" width="5" height="2" fill={color} />
    </svg>
  );
}

export interface PhonePreviewProps {
  name: string;
  theme: OccasionTheme;
  isLightSurface: boolean;
  imageOverrides?: Partial<Record<Category, string>>;
}

export function PhonePreview({
  name,
  theme,
  isLightSurface,
  imageOverrides,
}: PhonePreviewProps) {
  const prefersReduced = useReducedMotion();
  const displayName = name.trim() || "Someone Special";
  const copy = PREVIEW_COPY[theme.id];
  const heroPhoto = imageOverrides?.[copy.category] || CATEGORY_IMAGES[copy.category];
  const [leftCat, rightCat] = SIDE_CATEGORIES[theme.id];
  const leftPhoto = imageOverrides?.[leftCat] || CATEGORY_IMAGES[leftCat];
  const rightPhoto = imageOverrides?.[rightCat] || CATEGORY_IMAGES[rightCat];

  return (
    <div className="relative mx-auto flex w-full max-w-[330px] items-center justify-center py-4 sm:max-w-[420px] lg:max-w-[470px]">
      {/* Back-left 3D angled photo card (desktop/tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -left-2 hidden w-40 overflow-hidden rounded-3xl border border-white/40 bg-ink shadow-[0_28px_60px_-20px_rgba(25,19,56,0.5)] sm:block lg:-left-6 lg:w-44"
        style={{
          transform: "perspective(1000px) rotateY(16deg) rotate(-9deg) translateZ(-40px)",
        }}
      >
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={leftPhoto}
            alt=""
            fill
            unoptimized={leftPhoto.startsWith("http")}
            sizes="180px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-ink">
            Sample theme
          </span>
        </div>
      </div>

      {/* Back-right 3D angled invitation card (desktop/tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 -right-2 hidden w-40 overflow-hidden rounded-3xl border border-white/40 bg-ink shadow-[0_28px_60px_-20px_rgba(25,19,56,0.5)] sm:block lg:-right-6 lg:w-44"
        style={{
          transform: "perspective(1000px) rotateY(-16deg) rotate(9deg) translateZ(-40px)",
        }}
      >
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={rightPhoto}
            alt=""
            fill
            unoptimized={rightPhoto.startsWith("http")}
            sizes="180px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
          <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-ink">
            Live preview
          </span>
        </div>
      </div>

      {/* Center interactive 3D phone */}
      <Tilt3D maxTilt={8} className="relative z-10 w-full max-w-[268px] sm:max-w-[300px]">
        <Link
          href={`/demos/${copy.category}-sample`}
          data-cursor="open"
          aria-label={`Open ${theme.label} demo for ${displayName}`}
          className={`group block w-full rounded-[2.4rem] bg-ink p-2.5 shadow-[0_30px_70px_-20px_rgba(25,19,56,0.55)] ring-1 ring-white/30 sm:rounded-[2.6rem] sm:p-3 ${
            isLightSurface ? "focus-visible:outline-ink" : "rangat-focus-light"
          }`}
        >
          <div className="relative flex flex-col overflow-hidden rounded-[1.85rem] bg-white text-ink sm:rounded-[2rem]">
            {/* Phone photo hero */}
            <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-ink sm:aspect-[4/4.6]">
              <Image
                src={heroPhoto}
                alt={`${theme.label} celebration scene`}
                fill
                priority
                unoptimized={heroPhoto.startsWith("http")}
                sizes="(max-width: 640px) 268px, 300px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/15" />

              {/* Top notch */}
              <div className="absolute inset-x-0 top-2.5 flex justify-center">
                <span aria-hidden="true" className="h-1.5 w-14 rounded-full bg-white/45" />
              </div>

              <motion.div
                key={theme.id}
                initial={prefersReduced ? false : { opacity: 0.7, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-5 text-center text-white"
              >
                <span
                  className="mb-2 inline-flex rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-wider shadow-sm"
                  style={{
                    backgroundColor: theme.hex,
                    color: theme.onHex,
                  }}
                >
                  {copy.eyebrow}
                </span>
                <p lang="gu" className="font-gu text-xs font-medium text-white/90">
                  {copy.gujarati}
                </p>
                <p className="mt-1 font-display text-2xl font-semibold leading-[1.1] text-white wrap-break-word max-w-full">
                  {copy.heading(displayName)}
                </p>
              </motion.div>
            </div>

            {/* Bottom card inside phone */}
            <div className="flex flex-col gap-3 bg-white px-4 py-4">
              <p className="text-center text-xs leading-relaxed text-ink/75">
                {copy.body}
              </p>
              <div className="flex items-center justify-between rounded-2xl border border-mist bg-pearl px-3.5 py-2.5">
                <span className="text-[11px] font-semibold text-ink">
                  {copy.pill}
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ backgroundImage: theme.buttonGradient }}
                >
                  Open →
                </span>
              </div>
            </div>
          </div>
        </Link>
      </Tilt3D>

      {/* Floating QR badge (bottom-right) */}
      <div
        aria-hidden="true"
        className="rangat-glass rangat-float-slow pointer-events-none absolute right-0 bottom-5 z-20 hidden flex-col items-center gap-1 rounded-2xl border border-white/80 p-2.5 shadow-[0_18px_36px_-14px_rgba(25,19,56,0.35)] sm:flex lg:-right-1"
      >
        <MiniQrGraphic color="#191338" />
        <span className="text-[10px] font-semibold text-ink">Scan &amp; share</span>
      </div>

      {/* Floating occasion pill (top-left) */}
      <div
        aria-hidden="true"
        className="rangat-glass rangat-float-alt pointer-events-none absolute top-4 left-0 z-20 hidden items-center gap-2 rounded-full border border-[#E3CFA9] px-3.5 py-1.5 shadow-[0_14px_28px_-12px_rgba(42,11,22,0.28)] sm:flex lg:-left-5"
      >
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: theme.hex }}
        />
        <span className="text-[11px] font-semibold text-ink">
          {theme.colourName} theme
        </span>
      </div>
    </div>
  );
}
