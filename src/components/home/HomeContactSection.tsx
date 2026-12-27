import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/order/ContactForm";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { BRAND, OCCASIONS } from "@/data/brand";
import { CELEBRATION_BANNER_IMAGE } from "@/data/showcase";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  getWhatsAppUrl,
} from "@/data/site";

export interface HomeContactSectionProps {
  bannerImage?: string;
}

export function HomeContactSection({ bannerImage }: HomeContactSectionProps = {}) {
  const whatsappUrl = getWhatsAppUrl();
  const resolvedBanner = bannerImage || CELEBRATION_BANNER_IMAGE;

  return (
    <Section
      tone="pearl"
      spacing="lg"
      className="border-t border-mist"
      aria-labelledby="home-contact-heading"
    >
      <Container className="flex flex-col gap-10">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <span className="inline-flex rounded-full border border-mist bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ink/70">
            Get in touch
          </span>
          <h2
            id="home-contact-heading"
            className="text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Let’s create something beautiful.
          </h2>
          <p className="text-sm leading-relaxed text-ink/75 sm:text-base">
            Have a question about packages, custom colour themes, or delivery
            dates? Send us a message directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="flex flex-col overflow-hidden rounded-3xl border border-mist bg-white lg:col-span-5">
            <div className="relative h-48 w-full overflow-hidden bg-ink">
              <Image
                src={resolvedBanner}
                alt="Colorful silk celebration ribbons in RANGAT occasion colours"
                fill
                unoptimized={resolvedBanner.startsWith("http")}
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-2">
                {OCCASIONS.map((item) => (
                  <span
                    key={item.id}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: item.hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8">
              <div className="flex flex-col gap-2">
                <p lang="gu" className="font-gu text-xl text-ink">
                  {BRAND.taglineGu}
                </p>
                <p className="text-sm leading-relaxed text-ink/75">
                  We confirm every order personally on WhatsApp before you pay
                  by UPI. Your photos and private links are kept hidden from
                  search engines.
                </p>
              </div>

              <div className="flex flex-col gap-2 text-sm text-ink/85">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="break-all font-medium text-[#68525A] underline underline-offset-4 hover:text-ink"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#167C46] px-6 text-sm font-semibold text-white transition-[filter] hover:brightness-110"
                >
                  Chat on WhatsApp
                </a>
                <Link
                  href="/demos"
                  className={buttonClasses({ variant: "outline", size: "md" })}
                >
                  Open demos
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
