import type { ReactNode } from "react";
import Analytics from "@/components/layout/Analytics";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { BrandPreloader } from "@/components/motion/BrandPreloader";
import { CustomCursor } from "@/components/motion/CustomCursor";

export default function MarketingLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-pearl text-ink">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 rangat-focus-light"
      >
        Skip to content
      </a>
      <Analytics />
      <BrandPreloader />
      <CustomCursor />
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
