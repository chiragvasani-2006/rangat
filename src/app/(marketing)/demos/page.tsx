import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";
import { FULL_DEMOS } from "@/data/demos";
import { getShowcaseConfig } from "@/lib/admin/site-config";

export const metadata: Metadata = {
  title: `Sample Demos — ${BRAND.name}`,
  description:
    "Open 5 sample celebration websites built with RANGAT Digital — Birthday, Wedding, Anniversary, Love story and Surprise. Sample names only.",
};

export default async function DemosPage() {
  const showcase = await getShowcaseConfig();

  return (
    <>
      <Section tone="ink" spacing="md" className="rangat-velvet-grid">
        <Container className="flex max-w-3xl flex-col gap-3">
          <span className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
            Interactive gallery
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Choose a design that feels like you
          </h1>
          <p className="text-base leading-relaxed text-white/80 sm:text-lg">
            Open any of our 5 interactive demos to try IST countdowns, photo
            lightboxes, timelines, letters, gift box opening, QR codes and
            sharing on your phone.
          </p>
          <p className="text-sm text-white/65">
            All demos use fictional sample names. Swap any artwork in{" "}
            <code className="text-white/90">public/images/</code> with your own
            Canva exports anytime.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FULL_DEMOS.map((demo) => {
              const coverPhoto = showcase.categoryImages[demo.category];
              const override = showcase.categoryOverrides[demo.category];
              return (
                <Link
                  key={demo.id}
                  href={`/demos/${demo.id}`}
                  data-cursor="open"
                  className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[2rem] border border-mist bg-ink text-white shadow-[0_24px_56px_-24px_rgba(25,19,56,0.45)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:shadow-[0_32px_72px_-24px_rgba(25,19,56,0.62)] motion-safe:hover:-translate-y-1.5"
                >
                  <Image
                    src={coverPhoto}
                    alt={`${demo.title} preview photography`}
                    fill
                    unoptimized={coverPhoto.startsWith("http")}
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 31vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/20" />

                  <div className="relative z-10 flex items-center justify-between p-5">
                    <span
                      className="rounded-full px-3 py-1 text-xs font-semibold shadow-sm"
                      style={{
                        backgroundColor: demo.theme.hex,
                        color: demo.theme.onHex,
                      }}
                    >
                      {demo.theme.label} · {demo.theme.colourName}
                    </span>
                    <span className="rounded-full border border-white/30 bg-ink/45 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                      Sample
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col gap-3 p-6">
                    <div>
                      <h2 className="font-display text-3xl font-semibold leading-tight text-white">
                        {override?.title || demo.title}
                      </h2>
                      <p className="mt-1 text-xs text-white/75">
                        {demo.sampleNote}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-white/85">
                      {override?.summary || demo.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {demo.includedBlocksLabel.slice(0, 4).map((label) => (
                        <span
                          key={label}
                          className="rounded-full border border-white/25 bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm"
                        >
                          {label}
                        </span>
                      ))}
                    </div>

                    <span
                      className="mt-1 inline-flex w-fit items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-transform duration-200 group-hover:translate-x-0.5"
                      style={{
                        backgroundColor: demo.theme.hex,
                        color: demo.theme.onHex,
                      }}
                    >
                      Open live demo →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
