import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/order/ContactForm";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND } from "@/data/brand";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  getWhatsAppUrl,
} from "@/data/site";

export const metadata: Metadata = {
  title: `Contact — ${BRAND.name}`,
  description:
    "Send a question to RANGAT Digital about personal celebration websites, delivery timelines or custom requests.",
};

export default function ContactPage() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <Section tone="white" spacing="md" className="border-b border-mist">
        <Container className="flex max-w-3xl flex-col gap-3">
          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            Contact us
          </h1>
          <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
            Have a question before ordering? Send us a note here or message us
            on WhatsApp.
          </p>
        </Container>
      </Section>

      <Section tone="pearl" spacing="lg">
        <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-3xl border border-mist bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Direct WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">
                Orders are confirmed directly on WhatsApp, and payment is by UPI
                after confirmation.
              </p>
              <div className="mt-4 flex flex-col gap-1.5 text-sm">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  WhatsApp: {CONTACT_PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all text-[#68525A] underline underline-offset-4 hover:text-ink"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#167C46] px-6 text-sm font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
                >
                  Open WhatsApp
                </a>
                <Link
                  href="/packages"
                  className={buttonClasses({ variant: "outline", size: "md" })}
                >
                  See packages
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-mist bg-mist/60 p-6">
              <h3 className="font-display text-xl font-semibold text-ink">
                Before you send photos
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Please make sure you own or have permission to share any photos,
                videos, or music you send us for your website.
              </p>
            </div>
          </aside>
        </Container>
      </Section>
    </>
  );
}
