import Image from "next/image";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { SiteMediaItem, StoryBlockData } from "@/lib/blocks/types";
import { cn } from "@/lib/utils/cn";

export interface StoryBlockProps {
  data: StoryBlockData;
  theme: OccasionTheme;
  mediaById: Readonly<Record<string, SiteMediaItem>>;
}

export function StoryBlock({ data, theme, mediaById }: StoryBlockProps) {
  if (data.chapters.length === 0) return null;

  return (
    <section
      className="border-y border-mist bg-white py-14 sm:py-20"
      aria-label="Story"
    >
      <Container className="flex flex-col gap-10">
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Our story
        </h2>

        <div className="flex flex-col gap-10 sm:gap-14">
          {data.chapters.map((chapter, index) => {
            const photo = chapter.photoId
              ? mediaById[chapter.photoId]
              : undefined;
            const reverse = index % 2 === 1;

            return (
              <article
                key={`${chapter.title}-${index}`}
                className={cn(
                  "grid grid-cols-1 items-center gap-6 md:gap-10",
                  photo ? "md:grid-cols-12" : "max-w-2xl",
                )}
              >
                {photo ? (
                  <div
                    className={cn(
                      "md:col-span-5",
                      reverse && "md:order-2",
                    )}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-mist bg-pearl">
                      <Image
                        src={photo.url}
                        alt={photo.caption ?? chapter.title}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 92vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ) : null}

                <div
                  className={cn(
                    "flex flex-col gap-3",
                    photo && "md:col-span-7",
                    photo && reverse && "md:order-1",
                  )}
                >
                  <span
                    className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: theme.softHex,
                      color:
                        theme.id === "birthday" ? "#7A4700" : theme.deepHex,
                    }}
                  >
                    Chapter {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="whitespace-pre-line text-base leading-relaxed text-ink/80">
                    {chapter.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
