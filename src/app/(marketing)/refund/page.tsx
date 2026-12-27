import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Refund Policy (Draft)",
  description: `Draft refund policy for ${BRAND.name}.`,
};

export default function RefundPage() {
  return (
    <>
      <Section tone="white" spacing="md" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col gap-3">
          <span className="inline-flex w-fit rounded-full bg-[#FEF3E2] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7A4700] border border-[#F2920C]/40">
            Draft — to be decided by owner
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Refund Policy
          </h1>
          <p className="text-sm text-ink/70">
            Final refund and advance-payment terms will be published here once
            approved by the owner.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6 text-sm leading-relaxed text-ink/85 sm:p-10 sm:text-base">
            <p>
              Because each celebration website is custom-designed around your
              personal photos and story, refund and advance-payment rules are
              currently being finalized by the owner of {BRAND.name}.
            </p>
            <p>
              Before you send any UPI payment, we will confirm the exact scope,
              delivery timeline, revision count, and cancellation terms with you
              directly on WhatsApp.
            </p>
            <p>
              Questions? Reach out via our{" "}
              <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
                Contact page
              </Link>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
