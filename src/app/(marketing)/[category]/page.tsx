import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { OccasionSync } from "@/components/layout/OccasionSync";
import { ComparisonTable } from "@/components/packages/ComparisonTable";
import { PackageCard } from "@/components/packages/PackageCard";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";
import {
  CATEGORIES,
  DEMO_ITEMS,
  FAQ_ITEMS,
  formatINR,
  getPackagesByCategory,
  OCCASION_CARDS,
} from "@/data/catalog";
import type { Category } from "@/data/packages";
import { getWhatsAppUrl } from "@/data/site";
import { CATEGORY_IMAGES } from "@/data/showcase";
import { cn } from "@/lib/utils/cn";

function isCategory(value: string): value is Category {
  return CATEGORIES.includes(value as Category);
}

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  if (!isCategory(category)) {
    return { title: BRAND.name };
  }

  const meta = OCCASION_CARDS.find((item) => item.category === category);
  if (!meta) return { title: BRAND.name };

  return {
    title: `${meta.label} Websites — ${BRAND.name}`,
    description: `${meta.label} celebration websites in ${meta.theme.colourName}. Packages starting from ${formatINR(meta.startingPrice)}.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!isCategory(category)) {
    notFound();
  }

  const meta = OCCASION_CARDS.find((item) => item.category === category);
  if (!meta) {
    notFound();
  }

  const packages = getPackagesByCategory(category);
  const demo = DEMO_ITEMS.find((item) => item.category === category);
  const otherOccasions = OCCASION_CARDS.filter(
    (item) => item.category !== category,
  );
  const isLightSurface = meta.theme.onHex === "#191338";
  const focusClass = isLightSurface
    ? "focus-visible:outline-ink"
    : "rangat-focus-light";
  const whatsappUrl = getWhatsAppUrl(
    `Hello RANGAT, I'm interested in a ${meta.label} website.`,
  );

  return (
    <>
      <OccasionSync occasion={meta.theme.id} />

      {/* Occasion Hero */}
      <section
        className="py-12 sm:py-16 lg:py-20"
        style={{
          backgroundColor: meta.theme.hex,
          color: meta.theme.onHex,
        }}
      >
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
              <span
                lang="gu"
                className="font-gu text-xl font-medium"
              >
                {meta.gujarati}
              </span>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span className="uppercase tracking-wider opacity-90">
                {meta.theme.colourName}
              </span>
            </div>

            <h1 className="text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              {meta.label} websites
            </h1>

            <p className="max-w-xl text-base leading-relaxed opacity-90 sm:text-lg">
              {meta.summary} Packages start from{" "}
              <strong className="font-semibold tabular-nums">
                {formatINR(meta.startingPrice)}
              </strong>{" "}
              with 1-year hosting included.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#category-packages"
                className={cn(
                  "inline-flex min-h-12 items-center justify-center rounded-full px-7 text-sm font-semibold transition-[background-color,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.98] sm:text-base",
                  isLightSurface
                    ? "bg-ink text-white hover:bg-ink/90 focus-visible:outline-ink"
                    : "bg-white text-ink hover:bg-pearl rangat-focus-light",
                )}
              >
                See packages
              </a>
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center rounded-full border px-7 text-sm font-semibold transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.98] sm:text-base",
                    focusClass,
                    isLightSurface
                      ? "border-ink/55 text-ink hover:border-ink hover:bg-ink/8"
                      : "border-white/70 text-white hover:border-white hover:bg-white/14",
                  )}
                >
                  Order on WhatsApp
                </a>
              ) : (
                <Link
                  href={`/order?category=${encodeURIComponent(category)}`}
                  className={cn(
                    "inline-flex min-h-12 items-center justify-center rounded-full border px-7 text-sm font-semibold transition-[background-color,border-color,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.98] sm:text-base",
                    focusClass,
                    isLightSurface
                      ? "border-ink/55 text-ink hover:border-ink hover:bg-ink/8"
                      : "border-white/70 text-white hover:border-white hover:bg-white/14",
                  )}
                >
                  Order now
                </Link>
              )}
            </div>
          </div>

          {demo ? (
            <div className="lg:col-span-5">
              <Link
                href={`/demos/${demo.id}`}
                data-cursor="open"
                className={cn(
                  "group relative mx-auto block aspect-[3/4] max-w-[320px] overflow-hidden rounded-[2rem] border-2 border-white/40 bg-ink text-white shadow-[0_32px_72px_-20px_rgba(25,19,56,0.58)] transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:hover:-translate-y-1.5",
                  focusClass,
                )}
              >
                <Image
                  src={CATEGORY_IMAGES[category]}
                  alt={`${meta.label} celebration scene`}
                  fill
                  priority
                  sizes="320px"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/15" />

                <span
                  className="absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider shadow-sm"
                  style={{
                    backgroundColor: meta.theme.hex,
                    color: meta.theme.onHex,
                  }}
                >
                  Sample demo
                </span>

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white">
                  <p className="font-display text-3xl font-semibold leading-tight text-white">
                    {demo.sampleHeading}
                  </p>
                  <p className="text-xs text-white/80">
                    {demo.highlights.join(" · ")}
                  </p>
                  <span
                    className="mt-2 inline-flex w-fit items-center gap-1 rounded-full px-5 py-2 text-xs font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{
                      backgroundColor: meta.theme.hex,
                      color: meta.theme.onHex,
                    }}
                  >
                    Open live demo →
                  </span>
                </div>
              </Link>
            </div>
          ) : null}
        </Container>
      </section>

      {/* 3 packages */}
      <Section
        id="category-packages"
        tone="pearl"
        spacing="lg"
        className="scroll-mt-20"
        aria-labelledby="tier-cards-heading"
      >
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2
              id="tier-cards-heading"
              className="text-3xl font-semibold text-ink sm:text-4xl"
            >
              Choose your {meta.label.toLowerCase()} package
            </h2>
            <p className="text-base text-ink/75">
              Every tier includes 1-year hosting and works smoothly on phones.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {packages.map((pkg) => (
              <PackageCard key={`${pkg.category}-${pkg.tier}`} pkg={pkg} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Comparison Table */}
      <Section
        tone="white"
        spacing="lg"
        className="border-y border-mist"
        aria-labelledby="comparison-heading"
      >
        <Container className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2
              id="comparison-heading"
              className="text-3xl font-semibold text-ink sm:text-4xl"
            >
              Compare Silver, Gold and Premium
            </h2>
            <p className="text-sm text-ink/75 sm:text-base">
              Gold includes everything in Silver; Premium includes everything in
              Gold. Scroll inside the table on narrow screens.
            </p>
          </div>

          <ComparisonTable category={category} />
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="pearl" spacing="lg" aria-labelledby="cat-faq-heading">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <h2
              id="cat-faq-heading"
              className="text-3xl font-semibold text-ink sm:text-4xl"
            >
              FAQ
            </h2>
            <p className="text-base text-ink/75">
              Quick answers about ordering, payment and privacy.
            </p>
          </div>
          <div className="flex flex-col divide-y divide-mist rounded-3xl border border-mist bg-white px-5 sm:px-8 lg:col-span-8">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-mist bg-pearl font-sans text-lg font-medium text-ink transition-transform duration-200 ease-[cubic-bezier(.22,1,.36,1)] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-3 pb-1 text-sm leading-relaxed text-ink/80 sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* Other occasions */}
      <Section
        tone="mist"
        spacing="md"
        aria-labelledby="other-occasions-heading"
      >
        <Container className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2
              id="other-occasions-heading"
              className="text-2xl font-semibold text-ink sm:text-3xl"
            >
              Explore other occasions
            </h2>
            <Link
              href="/packages"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              All 15 packages
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherOccasions.map((item) => (
              <Link
                key={item.category}
                href={`/${item.category}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white px-5 py-4 transition-[border-color,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:border-ink/30 motion-safe:hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 rounded-full"
                    style={{ backgroundColor: item.theme.hex }}
                  />
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">
                      {item.label}
                    </p>
                    <p className="text-xs text-ink/65 tabular-nums">
                      From {formatINR(item.startingPrice)}
                    </p>
                  </div>
                </div>
                <span aria-hidden="true" className="text-sm font-semibold text-ink/70">
                  →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
