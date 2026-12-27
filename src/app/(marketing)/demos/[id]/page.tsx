import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { OccasionSync } from "@/components/layout/OccasionSync";
import { Container } from "@/components/ui/Container";
import { BRAND } from "@/data/brand";
import { FULL_DEMOS, getFullDemoById } from "@/data/demos";

export function generateStaticParams() {
  return FULL_DEMOS.map((demo) => ({ id: demo.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const demo = getFullDemoById(id);
  if (!demo) return { title: BRAND.name };

  return {
    title: `${demo.title} (Sample Demo) — ${BRAND.name}`,
    description: demo.summary,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function DemoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const demo = getFullDemoById(id);
  if (!demo) {
    notFound();
  }

  return (
    <>
      <OccasionSync occasion={demo.theme.id} />

      {/* Clear sample banner */}
      <div className="border-b border-mist bg-ink text-white">
        <Container className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor: demo.theme.hex,
                color: demo.theme.onHex,
              }}
            >
              Sample demo
            </span>
            <span className="text-white/85">{demo.sampleNote}</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/demos"
              className="rangat-focus-light font-semibold text-white/85 underline underline-offset-4 hover:text-white"
            >
              All demos
            </Link>
            <Link
              href={`/order?category=${encodeURIComponent(demo.category)}`}
              className="rangat-focus-light inline-flex min-h-9 items-center rounded-full bg-white px-4 font-semibold text-ink hover:bg-pearl"
            >
              Order this style
            </Link>
          </div>
        </Container>
      </div>

      {/* Rendered celebration blocks */}
      <BlockRenderer
        blocks={demo.blocks}
        theme={demo.theme}
        mediaById={demo.mediaById}
      />
    </>
  );
}
