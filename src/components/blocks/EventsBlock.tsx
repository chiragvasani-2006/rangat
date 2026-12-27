import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { EventsBlockData } from "@/lib/blocks/types";
import { formatIstDateTime } from "@/lib/utils/ist";
import { sanitizeHttpUrl } from "@/lib/utils/url";

export interface EventsBlockProps {
  data: EventsBlockData;
  theme: OccasionTheme;
}

export function EventsBlock({ data, theme }: EventsBlockProps) {
  if (data.items.length === 0) return null;

  return (
    <section
      className="border-y border-mist bg-white py-14 sm:py-20"
      aria-label="Events schedule"
    >
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col gap-1.5">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Events
          </h2>
          <p className="text-sm text-ink/70">All times are in India Standard Time (IST).</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {data.items.map((event, index) => {
            const safeMapUrl = sanitizeHttpUrl(event.mapUrl);
            return (
              <article
                key={`${event.name}-${index}`}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-mist bg-pearl p-6"
              >
                <div className="flex flex-col gap-2">
                  <span
                    className="inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      backgroundColor: theme.hex,
                      color: theme.onHex,
                    }}
                  >
                    {formatIstDateTime(event.start)}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                    {event.name}
                  </h3>
                  <p className="text-base font-semibold text-ink/85">
                    {event.venue}
                  </p>
                  {event.address ? (
                    <p className="text-sm leading-relaxed text-ink/70">
                      {event.address}
                    </p>
                  ) : null}
                </div>

                {safeMapUrl ? (
                  <div>
                    <a
                      href={safeMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-white px-5 text-sm font-semibold text-ink transition-colors duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:border-ink hover:bg-mist/40"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
