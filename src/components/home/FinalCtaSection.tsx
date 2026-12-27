import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BRAND, OCCASIONS } from "@/data/brand";
import { CELEBRATION_BANNER_IMAGE } from "@/data/showcase";
import { getWhatsAppUrl } from "@/data/site";

export interface FinalCtaSectionProps {
  bannerImage?: string;
}

export function FinalCtaSection({ bannerImage }: FinalCtaSectionProps = {}) {
  const whatsappUrl = getWhatsAppUrl();
  const resolvedBanner = bannerImage || CELEBRATION_BANNER_IMAGE;

  return (
    <section
      className="relative overflow-hidden bg-[#16060D] py-20 text-[#FBF4EC] sm:py-28"
      aria-labelledby="final-cta-heading"
    >
      <Image
        src={resolvedBanner}
        alt=""
        fill
        unoptimized={resolvedBanner.startsWith("http")}
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#16060D] via-[#2A0B16]/85 to-[#16060D]/55"
      />
      <div
        aria-hidden="true"
        className="rangat-shimmer-top absolute inset-x-0 top-0 h-px"
      />

      <Container className="relative z-10">
        <div className="flex max-w-2xl flex-col items-start gap-5">
          <div className="flex items-center gap-2" aria-hidden="true">
            {OCCASIONS.map((item) => (
              <span
                key={item.id}
                className="h-3.5 w-3.5 rounded-full border border-white/25"
                style={{ backgroundColor: item.hex }}
              />
            ))}
          </div>

          <h2
            id="final-cta-heading"
            className="text-4xl font-semibold leading-[1.06] text-white sm:text-5xl lg:text-6xl"
          >
            {BRAND.offer}
          </h2>

          <p lang="gu" className="font-gu text-xl text-white/95 sm:text-2xl">
            {BRAND.taglineGu}
          </p>

          <p className="max-w-lg text-base text-white/85 sm:text-lg">
            Choose your occasion and package, send us your photos and story, and
            get a private link ready to share on WhatsApp.
          </p>

          <div className="flex w-full flex-wrap items-center gap-3 pt-2">
            <Link
              href="/order"
              className="rangat-focus-light inline-flex min-h-13 items-center justify-center rounded-full bg-white px-8 text-base font-semibold text-ink shadow-lg transition-[background-color,transform] duration-200 hover:bg-pearl motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]"
            >
              Start your website →
            </Link>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rangat-focus-light inline-flex min-h-13 items-center justify-center rounded-full border border-white/60 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm transition-[background-color,border-color,transform] duration-200 hover:border-white hover:bg-white/20 motion-safe:active:scale-[0.98]"
              >
                Order on WhatsApp
              </a>
            ) : (
              <Link
                href="/packages"
                className="rangat-focus-light inline-flex min-h-13 items-center justify-center rounded-full border border-white/60 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm transition-[background-color,border-color,transform] duration-200 hover:border-white hover:bg-white/20 motion-safe:active:scale-[0.98]"
              >
                See packages
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
