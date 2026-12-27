import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { PasscodeGate } from "@/components/sites/PasscodeGate";
import { Logo } from "@/components/ui/Logo";
import { getUnlockCookieName, verifyUnlockToken } from "@/lib/sites/crypto";
import { getPublicSiteBySlug } from "@/lib/sites/data";
import { resolveSiteTheme } from "@/lib/sites/types";
import { formatIstDate } from "@/lib/utils/ist";

export const metadata: Metadata = {
  title: "Celebration Website",
  robots: {
    index: false,
    follow: false,
  },
};

async function CelebrationSiteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const site = await getPublicSiteBySlug(slug);
  if (!site || site.status === "draft") {
    notFound();
  }

  const theme = resolveSiteTheme(site.theme.color);

  if (site.isExpired) {
    return (
      <div
        className="flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center"
        style={{ backgroundColor: theme.softHex }}
      >
        <div className="flex max-w-md flex-col items-center gap-4 rounded-3xl border border-mist bg-white p-8 shadow-sm">
          <Logo tone="light" size="sm" />
          <h1 className="font-display text-3xl font-semibold text-ink">
            This celebration link has expired
          </h1>
          <p className="text-sm leading-relaxed text-ink/75">
            {site.title} was hosted
            {site.expiresAt ? ` until ${formatIstDate(site.expiresAt)}` : ""}.
            Please contact the host if you’d like to view it again.
          </p>
        </div>
      </div>
    );
  }

  if (site.passcodeHash) {
    const cookieStore = await cookies();
    const token = cookieStore.get(getUnlockCookieName(site.id))?.value;
    const isUnlocked =
      typeof token === "string" &&
      verifyUnlockToken(token, site.id, site.passcodeHash);

    if (!isUnlocked) {
      return <PasscodeGate slug={site.slug} title={site.title} theme={theme} />;
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-pearl text-ink">
      <main className="flex-1">
        <BlockRenderer
          blocks={site.blocks}
          theme={theme}
          mediaById={site.mediaById}
        />
      </main>
      <footer className="border-t border-mist bg-white py-5 text-center text-xs text-ink/65">
        Made with RANGAT Digital
      </footer>
    </div>
  );
}

export default function CustomerSitePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-pearl text-sm font-medium text-ink/70">
          Opening celebration…
        </div>
      }
    >
      <CelebrationSiteContent params={params} />
    </Suspense>
  );
}
