import type { Metadata } from "next";
import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Section } from "@/components/ui/Section";
import { BRAND, OCCASIONS } from "@/data/brand";

export const metadata: Metadata = {
  title: `About — ${BRAND.name}`,
  description: `${BRAND.name}: ${BRAND.tagline} Personal websites for birthdays, weddings, anniversaries, love stories and surprises.`,
};

export default function AboutPage() {
  return (
    <>
      <Section tone="white" spacing="lg" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col items-start gap-5">
          <Logo tone="light" size="md" />
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {BRAND.tagline}
          </h1>
          <p lang="gu" className="font-gu text-2xl text-ink/90 sm:text-3xl">
            {BRAND.taglineGu}
          </p>
          <p className="text-base leading-relaxed text-ink/80 sm:text-lg">
            {BRAND.name} creates personal celebration websites for birthdays,
            weddings, anniversaries, love stories and surprises — designed to
            feel warm, simple, and unmistakably yours.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container className="flex flex-col gap-10">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">
              Why every occasion has a colour
            </h2>
            <p className="text-base leading-relaxed text-ink/80">
              No two celebrations carry the same feeling. Each occasion starts
              with its own colour palette — English first with Gujarati accents
              that feel right at home when shared with family and friends.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {OCCASIONS.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl border border-mist bg-white"
              >
                <div
                  className="flex h-24 items-end p-4"
                  style={{ backgroundColor: item.hex, color: item.onHex }}
                >
                  <span className="font-display text-2xl font-semibold">
                    {item.colourName}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-ink">{item.label}</p>
                  <p className="text-xs text-ink/60">{item.hex}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start gap-4 rounded-3xl border border-mist bg-white p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                {BRAND.offer}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-base">
                Every website is hidden from search engines, mobile-first from
                360px up, and includes 1 year of hosting.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/packages"
                className={buttonClasses({ variant: "primary", size: "md" })}
              >
                See packages
              </Link>
              <Link
                href="/demos"
                className={buttonClasses({ variant: "outline", size: "md" })}
              >
                View demos
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
