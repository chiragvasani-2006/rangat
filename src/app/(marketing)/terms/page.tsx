import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Terms of Service (Draft)",
  description: `Draft terms of service for ${BRAND.name} personal celebration websites.`,
};

export default function TermsPage() {
  return (
    <>
      <Section tone="white" spacing="md" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col gap-3">
          <span className="inline-flex w-fit rounded-full bg-[#FEF3E2] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7A4700] border border-[#F2920C]/40">
            Draft — awaiting owner approval
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Terms of Service
          </h1>
          <p className="text-sm text-ink/70">
            Please review and finalize these terms before public launch.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-8 rounded-3xl border border-mist bg-white p-6 text-sm leading-relaxed text-ink/85 sm:p-10 sm:text-base">
            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Your photos, videos &amp; music
              </h2>
              <p>
                By sending photos, videos, messages, or audio to {BRAND.name},
                you confirm that you own the content or have permission from the
                people/creators involved to use it on your celebration website.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Orders, payment &amp; delivery
              </h2>
              <p>
                Orders are confirmed manually on WhatsApp before work begins. In
                v1, payment is made by UPI after confirmation. Delivery days and
                revision rounds follow your chosen package; items listed as
                “Confirmed on order” are agreed on WhatsApp before payment.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Hosting &amp; expiry
              </h2>
              <p>
                Every package includes 1 year of hosting. Renewal pricing after
                year 1 and any custom domain fees are to be decided by the owner
                and confirmed before purchase.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Refunds
              </h2>
              <p>
                See our draft{" "}
                <Link href="/refund" className="font-semibold text-ink underline underline-offset-4">
                  Refund Policy
                </Link>
                . Terms are finalized by the owner before launch.
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
