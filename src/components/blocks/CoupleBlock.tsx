import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { CoupleBlockData } from "@/lib/blocks/types";

export interface CoupleBlockProps {
  data: CoupleBlockData;
  theme: OccasionTheme;
}

export function CoupleBlock({ data, theme }: CoupleBlockProps) {
  return (
    <section className="bg-pearl py-14 sm:py-20" aria-label="Couple">
      <Container>
        <div className="mx-auto grid max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-mist bg-white p-8 text-center">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full font-display text-xl font-semibold"
              style={{ backgroundColor: theme.softHex, color: "#191338" }}
              aria-hidden="true"
            >
              {data.a.trim().charAt(0).toUpperCase()}
            </span>
            <h2 className="font-display text-3xl font-semibold text-ink">
              {data.a}
            </h2>
            {data.aboutA ? (
              <p className="max-w-xs text-sm leading-relaxed text-ink/75 sm:text-base">
                {data.aboutA}
              </p>
            ) : null}
          </div>

          <div className="flex items-center justify-center">
            <span
              aria-hidden="true"
              className="flex h-14 w-14 items-center justify-center rounded-full font-display text-2xl font-semibold shadow-sm"
              style={{ backgroundColor: theme.hex, color: theme.onHex }}
            >
              &amp;
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-mist bg-white p-8 text-center">
            <span
              className="flex h-12 w-12 items-center justify-center rounded-full font-display text-xl font-semibold"
              style={{ backgroundColor: theme.softHex, color: "#191338" }}
              aria-hidden="true"
            >
              {data.b.trim().charAt(0).toUpperCase()}
            </span>
            <h2 className="font-display text-3xl font-semibold text-ink">
              {data.b}
            </h2>
            {data.aboutB ? (
              <p className="max-w-xs text-sm leading-relaxed text-ink/75 sm:text-base">
                {data.aboutB}
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
