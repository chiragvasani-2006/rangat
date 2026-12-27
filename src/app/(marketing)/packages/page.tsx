import type { Metadata } from "next";
import { PackagesTabs } from "@/components/packages/PackagesTabs";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: `Packages — ${BRAND.name}`,
  description:
    "Compare all 15 Silver, Gold and Premium personal celebration website packages across Birthday, Wedding, Anniversary, Love story and Surprise.",
};

export default function PackagesPage() {
  return (
    <>
      <Section tone="white" spacing="md" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col gap-3">
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            All 15 packages
          </h1>
          <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
            Silver, Gold and Premium tiers for every occasion. Pick an occasion
            tab to filter and compare every feature side by side.
          </p>
          <p className="text-sm text-ink/65">
            Every package includes 1-year hosting. Items marked{" "}
            <span className="font-semibold text-ink">“Confirmed on order”</span>{" "}
            are finalised with you on WhatsApp before payment.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container>
          <PackagesTabs />
        </Container>
      </Section>
    </>
  );
}
