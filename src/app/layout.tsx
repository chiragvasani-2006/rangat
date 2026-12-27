import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Great_Vibes,
  Noto_Serif_Gujarati,
} from "next/font/google";
import { OccasionThemeProvider } from "@/components/layout/OccasionThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { BRAND, DEFAULT_OCCASION } from "@/data/brand";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const notoSerifGujarati = Noto_Serif_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif-gujarati",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Personal websites for birthdays, weddings, anniversaries, love stories and surprises, designed for you.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Personal websites for birthdays, weddings, anniversaries, love stories and surprises, designed for you.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Personal websites for birthdays, weddings, anniversaries, love stories and surprises, designed for you.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-occasion={DEFAULT_OCCASION}
      className={`${cormorant.variable} ${greatVibes.variable} ${dmSans.variable} ${notoSerifGujarati.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-pearl text-ink font-sans">
        <MotionProvider>
          <OccasionThemeProvider defaultOccasion={DEFAULT_OCCASION}>
            {children}
          </OccasionThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
