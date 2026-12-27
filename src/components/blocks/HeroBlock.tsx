import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { HeroBlockData, SiteMediaItem } from "@/lib/blocks/types";

export interface HeroBlockProps {
  data: HeroBlockData;
  theme: OccasionTheme;
  mediaById: Readonly<Record<string, SiteMediaItem>>;
}

export function HeroBlock({ data, theme, mediaById }: HeroBlockProps) {
  const photo = data.photoId ? mediaById[data.photoId] : undefined;

  return (
    <section
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        backgroundColor: theme.hex,
        color: theme.onHex,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 80% 18%, rgba(255,255,255,0.65), transparent 55%)",
        }}
      />

      <Container className="relative z-10">
        <div
          className={
            photo
              ? "grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
              : "mx-auto flex max-w-3xl flex-col items-center text-center"
          }
        >
          <div
            className={
              photo
                ? "flex flex-col items-start gap-4 lg:col-span-7"
                : "flex flex-col items-center gap-4"
            }
          >
            <svg
              width="48"
              height="48"
              viewBox="-24 -24 48 48"
              aria-hidden="true"
              className="opacity-90"
            >
              <ellipse cy="-10" rx="5.5" ry="10.5" fill="currentColor" fillOpacity="0.95" />
              <ellipse cy="-10" rx="5.5" ry="10.5" fill="currentColor" fillOpacity="0.72" transform="rotate(72)" />
              <ellipse cy="-10" rx="5.5" ry="10.5" fill="currentColor" fillOpacity="0.52" transform="rotate(144)" />
              <ellipse cy="-10" rx="5.5" ry="10.5" fill="currentColor" fillOpacity="0.72" transform="rotate(216)" />
              <ellipse cy="-10" rx="5.5" ry="10.5" fill="currentColor" fillOpacity="0.95" transform="rotate(288)" />
              <circle r="3.5" fill={theme.hex} />
            </svg>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
              {data.heading}
            </h1>

            {data.subheading ? (
              <p className="max-w-xl text-base leading-relaxed opacity-90 sm:text-xl">
                {data.subheading}
              </p>
            ) : null}
          </div>

          {photo ? (
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border-4 border-white/30 bg-white/10 shadow-[0_28px_60px_-20px_rgba(25,19,56,0.45)]">
                <Image
                  src={photo.url}
                  alt={photo.caption ?? data.heading}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 90vw, 384px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
