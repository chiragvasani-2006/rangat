"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { GalleryBlockData, SiteMediaItem } from "@/lib/blocks/types";

export interface GalleryBlockProps {
  data: GalleryBlockData;
  theme: OccasionTheme;
  mediaById: Readonly<Record<string, SiteMediaItem>>;
}

export function GalleryBlock({ data, theme, mediaById }: GalleryBlockProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const photos = data.mediaIds
    .map((id) => mediaById[id])
    .filter((item): item is SiteMediaItem =>
      Boolean(item && item.kind === "image"),
    );

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length,
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section className="bg-pearl py-14 sm:py-20" aria-label="Photo gallery">
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Memories
          </h2>
          {photos.length > 0 ? (
            <p className="text-sm text-ink/70">
              {photos.length} {photos.length === 1 ? "photo" : "photos"} — tap
              any photo to view larger.
            </p>
          ) : null}
        </div>

        {photos.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-mist px-6 py-14 text-center"
            style={{ backgroundColor: theme.softHex }}
          >
            <p className="font-display text-xl font-semibold text-ink">
              Photos will appear here
            </p>
            <p className="mt-1 text-sm text-ink/75">
              Images added for this celebration will show in this gallery.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={
                  photo.caption
                    ? `Open photo: ${photo.caption}`
                    : `Open photo ${index + 1}`
                }
                className="group relative aspect-square overflow-hidden rounded-2xl border border-mist bg-white text-left cursor-pointer"
              >
                <Image
                  src={photo.url}
                  alt={photo.caption ?? `Celebration memory ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 48vw, 33vw"
                  className="object-cover transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-[1.03]"
                />
                {photo.caption ? (
                  <span className="sr-only">{photo.caption}</span>
                ) : null}
              </button>
            ))}
          </div>
        )}
      </Container>

      <AnimatePresence>
        {activePhoto && activeIndex !== null ? (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption ?? "Photo preview"}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/92 p-4 backdrop-blur-sm"
          >
            <div
              className="relative flex w-full max-w-4xl flex-col items-center gap-4"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex w-full items-center justify-between text-sm text-white/85">
                <span className="tabular-nums">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="rangat-focus-light inline-flex min-h-10 items-center rounded-full border border-white/30 bg-white/10 px-4 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Close
                </button>
              </div>

              <div className="relative h-[68vh] w-full overflow-hidden rounded-2xl bg-black/30">
                <Image
                  src={activePhoto.url}
                  alt={activePhoto.caption ?? `Celebration memory ${activeIndex + 1}`}
                  fill
                  unoptimized
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              {activePhoto.caption ? (
                <p className="max-w-xl text-center text-sm text-white/90 sm:text-base">
                  {activePhoto.caption}
                </p>
              ) : null}

              {photos.length > 1 ? (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + photos.length) % photos.length,
                      )
                    }
                    className="rangat-focus-light inline-flex min-h-11 items-center rounded-full border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % photos.length)
                    }
                    className="rangat-focus-light inline-flex min-h-11 items-center rounded-full border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
                  >
                    Next →
                  </button>
                </div>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
