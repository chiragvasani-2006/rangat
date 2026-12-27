import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
  description: `Draft privacy policy for ${BRAND.name} explaining what we collect, why, and how to request deletion.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Section tone="white" spacing="md" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col gap-3">
          <span className="inline-flex w-fit rounded-full bg-[#FEF3E2] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7A4700] border border-[#F2920C]/40">
            Draft — awaiting owner approval
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-ink/70">
            Please review and finalize this policy before public launch.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-8 rounded-3xl border border-mist bg-white p-6 text-sm leading-relaxed text-ink/85 sm:p-10 sm:text-base">
            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                What we collect
              </h2>
              <p>
                When you place an order or send an enquiry, we collect your
                name, phone or WhatsApp number, optional email address, occasion
                date, and any notes you share. When we build your celebration
                website, we also store the photos, videos, audio, and messages
                you send us for that site.
              </p>
              <p>
                Our public marketing pages use Firebase Analytics to understand
                general page visits. Analytics is never loaded on private
                customer celebration websites (<code>/w/[slug]</code>) or on the
                admin dashboard.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Why we collect it
              </h2>
              <p>
                We use your contact details solely to confirm your order on
                WhatsApp, coordinate previews and revisions, and share your
                celebration website link. Your buyer phone number and email are
                never published on your celebration website.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Privacy of celebration websites
              </h2>
              <p>
                Every customer website at <code>/w/[slug]</code> is marked{" "}
                <code>noindex</code> so search engines are asked not to list it.
                Anyone with the link can open it unless a passcode is set.
              </p>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Deletion on request
              </h2>
              <p>
                You can ask us to delete your celebration website, photos,
                videos, audio files, or enquiry details at any time by reaching
                us through the{" "}
                <Link href="/contact" className="font-semibold text-ink underline underline-offset-4">
                  Contact page
                </Link>{" "}
                or WhatsApp.
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
