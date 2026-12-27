import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { MessageBlockData } from "@/lib/blocks/types";

export interface MessageBlockProps {
  data: MessageBlockData;
  theme: OccasionTheme;
}

export function MessageBlock({ data, theme }: MessageBlockProps) {
  return (
    <section className="bg-white py-14 sm:py-20">
      <Container>
        <div
          className="mx-auto max-w-2xl rounded-3xl border border-mist p-7 sm:p-10"
          style={{ backgroundColor: theme.softHex }}
        >
          <span
            aria-hidden="true"
            className="mb-5 block h-1 w-14 rounded-full"
            style={{ backgroundColor: theme.hex }}
          />
          {data.title ? (
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink">
              {data.title}
            </h2>
          ) : null}
          <p
            className={`whitespace-pre-line text-base leading-relaxed text-ink/85 sm:text-lg ${
              data.title ? "mt-4" : ""
            }`}
          >
            {data.body}
          </p>
        </div>
      </Container>
    </section>
  );
}
