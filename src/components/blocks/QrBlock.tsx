"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { QrBlockData } from "@/lib/blocks/types";

export interface QrBlockProps {
  data: QrBlockData;
  theme: OccasionTheme;
  shareUrl?: string;
}

export function QrBlock({ data, theme, shareUrl }: QrBlockProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [resolvedUrl, setResolvedUrl] = useState<string>(shareUrl ?? "");

  useEffect(() => {
    const url = shareUrl || window.location.href;
    let active = true;

    QRCode.toDataURL(url, {
      width: 320,
      margin: 2,
      color: {
        dark: "#191338",
        light: "#FFFFFF",
      },
    })
      .then((dataUrl) => {
        if (!active) return;
        setResolvedUrl(url);
        setQrDataUrl(dataUrl);
      })
      .catch(() => {
        if (active) setQrDataUrl(null);
      });

    return () => {
      active = false;
    };
  }, [shareUrl]);

  return (
    <section className="bg-pearl py-14 sm:py-20" aria-label="QR code invitation">
      <Container>
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-mist bg-white p-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            {data.label ?? "Scan to open"}
          </h2>

          <div className="flex h-56 w-56 items-center justify-center overflow-hidden rounded-2xl border border-mist bg-white p-2">
            {qrDataUrl ? (
              <Image
                src={qrDataUrl}
                alt={`QR code for ${resolvedUrl || "this celebration"}`}
                width={208}
                height={208}
                unoptimized
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-xs font-medium text-ink/60">
                Preparing QR code…
              </span>
            )}
          </div>

          <p className="max-w-xs text-xs leading-relaxed text-ink/70 break-all">
            {resolvedUrl || "Share this page directly with guests."}
          </p>

          {qrDataUrl ? (
            <a
              href={qrDataUrl}
              download="rangat-qr.png"
              className="inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition-[filter,transform] duration-200 hover:brightness-95 motion-safe:active:scale-[0.98]"
              style={{ backgroundColor: theme.hex, color: theme.onHex }}
            >
              Download QR
            </a>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
