import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { MapBlockData } from "@/lib/blocks/types";
import { sanitizeHttpUrl } from "@/lib/utils/url";

export interface MapBlockProps {
  data: MapBlockData;
  theme: OccasionTheme;
}

export function MapBlock({ data, theme }: MapBlockProps) {
  const safeMapUrl = sanitizeHttpUrl(data.mapUrl);

  return (
    <section className="bg-pearl py-14 sm:py-20" aria-label="Venue location">
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-3xl border border-mist bg-white p-8 text-center sm:p-10">
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: theme.softHex, color: "#191338" }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>

          <h2 className="font-display text-3xl font-semibold text-ink">
            {data.venue}
          </h2>

          {data.address ? (
            <p className="max-w-md text-sm leading-relaxed text-ink/75 sm:text-base">
              {data.address}
            </p>
          ) : null}

          {safeMapUrl ? (
            <a
              href={safeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-12 items-center justify-center rounded-full px-7 text-sm font-semibold transition-[filter,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:brightness-95 motion-safe:active:scale-[0.98]"
              style={{
                backgroundColor: theme.hex,
                color: theme.onHex,
              }}
            >
              Open in Google Maps →
            </a>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
