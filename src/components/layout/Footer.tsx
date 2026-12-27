import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { BRAND, OCCASIONS } from "@/data/brand";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  FOOTER_EXPLORE_LINKS,
  FOOTER_INFO_LINKS,
  getWhatsAppUrl,
} from "@/data/site";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="border-t border-[#3A1A22] bg-[#12060B] text-[#FBF4EC]">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="flex flex-col gap-4 md:col-span-6">
            <Link
              href="/"
              className="rangat-focus-light inline-flex w-fit rounded-lg"
              aria-label="RANGAT Digital home"
            >
              <Logo tone="dark" size="md" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#CBB9A8] sm:text-base">
              {BRAND.tagline}
            </p>
            <p lang="gu" className="font-gu text-lg text-[#EAD9C8]">
              {BRAND.taglineGu}
            </p>
            <div
              className="flex items-center gap-2 pt-1"
              aria-label="RANGAT occasion colours"
            >
              {OCCASIONS.map((item) => (
                <span
                  key={item.id}
                  title={`${item.label} — ${item.colourName}`}
                  className="h-3.5 w-3.5 rounded-full border border-white/20"
                  style={{ backgroundColor: item.hex }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-white/60">
              Explore
            </h2>
            <ul className="flex flex-col gap-2">
              {FOOTER_EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rangat-focus-light inline-flex min-h-9 items-center text-sm font-medium text-white/85 transition-colors duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-white/60">
              Info
            </h2>
            <ul className="flex flex-col gap-2">
              {FOOTER_INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rangat-focus-light inline-flex min-h-9 items-center text-sm font-medium text-white/85 transition-colors duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rangat-focus-light inline-flex min-h-9 items-center text-sm font-medium text-[#D5C3B3] transition-colors duration-200 hover:text-white"
                >
                  WhatsApp: {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="rangat-focus-light inline-flex min-h-9 items-center break-all text-sm font-medium text-[#D5C3B3] transition-colors duration-200 hover:text-white"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#3A1A22] pt-6 text-xs text-[#CBB9A8]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <p>{BRAND.offer}</p>
        </div>
      </Container>
    </footer>
  );
}
