import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { SiteMediaItem, VideoBlockData } from "@/lib/blocks/types";

export interface VideoBlockProps {
  data: VideoBlockData;
  theme: OccasionTheme;
  mediaById: Readonly<Record<string, SiteMediaItem>>;
}

export function VideoBlock({ data, theme, mediaById }: VideoBlockProps) {
  const videos = data.mediaIds
    .map((id) => mediaById[id])
    .filter((item): item is SiteMediaItem =>
      Boolean(item && item.kind === "video"),
    );

  return (
    <section
      className="border-y border-mist bg-white py-14 sm:py-20"
      aria-label="Videos"
    >
      <Container className="flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Videos
          </h2>
          {videos.length > 0 ? (
            <p className="text-sm text-ink/70">Tap play to load and watch.</p>
          ) : null}
        </div>

        {videos.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-mist px-6 py-14 text-center"
            style={{ backgroundColor: theme.softHex }}
          >
            <p className="font-display text-xl font-semibold text-ink">
              Videos will appear here
            </p>
            <p className="mt-1 text-sm text-ink/75">
              Video clips added for this celebration load on tap to save mobile
              data.
            </p>
          </div>
        ) : (
          <div
            className={
              videos.length === 1
                ? "mx-auto w-full max-w-3xl"
                : "grid grid-cols-1 gap-5 md:grid-cols-2"
            }
          >
            {videos.map((video, index) => (
              <figure
                key={video.id}
                className="overflow-hidden rounded-3xl border border-mist bg-ink"
              >
                <video
                  src={video.url}
                  controls
                  playsInline
                  preload="none"
                  aria-label={video.caption ?? `Celebration video ${index + 1}`}
                  className="aspect-video w-full bg-ink object-contain"
                />
                {video.caption ? (
                  <figcaption className="bg-pearl px-5 py-3 text-sm text-ink/80">
                    {video.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
