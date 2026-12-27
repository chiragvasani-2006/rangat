export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Demos", href: "/demos" },
  { label: "Packages", href: "/packages" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_EXPLORE_LINKS: readonly NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Demos", href: "/demos" },
  { label: "Packages", href: "/packages" },
  { label: "Order", href: "/order" },
] as const;

export const FOOTER_INFO_LINKS: readonly NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refund", href: "/refund" },
] as const;

export const CONTACT_PHONE_DISPLAY = "+91 95106 53051";
export const CONTACT_WHATSAPP_DIGITS = "919510653051";
export const CONTACT_EMAIL = "vasanichirag6665@gmail.com";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi RANGAT Digital, I'd like to create a personal celebration website.";

export function getWhatsAppUrl(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
): string {
  const envRaw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const envDigits = envRaw.replace(/\D/g, "");
  const digits = envDigits.length >= 10 ? envDigits : CONTACT_WHATSAPP_DIGITS;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
