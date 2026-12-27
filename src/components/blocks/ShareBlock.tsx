"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { ShareBlockData } from "@/lib/blocks/types";

export interface ShareBlockProps {
  data: ShareBlockData;
  theme: OccasionTheme;
  shareUrl?: string;
}

export function ShareBlock({ data, theme, shareUrl }: ShareBlockProps) {
  const [url, setUrl] = useState(shareUrl ?? "");
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const resolved = shareUrl || window.location.href;
    // Update client URL and feature-detect Web Share API after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(resolved);
    setCanNativeShare(typeof navigator.share === "function");
  }, [shareUrl]);

  const messageWithUrl = url ? `${data.text} ${url}` : data.text;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(messageWithUrl)}`;

  const handleCopy = async () => {
    const targetUrl = url || window.location.href;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = targetUrl;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    try {
      await navigator.share({
        text: data.text,
        url: url || window.location.href,
      });
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <section
      className="border-t border-mist bg-white py-14 sm:py-20"
      aria-label="Share this celebration"
    >
      <Container>
        <div
          className="mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-3xl border border-mist px-6 py-10 text-center sm:px-10"
          style={{ backgroundColor: theme.softHex }}
        >
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Share this moment
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink/80 sm:text-base">
            {data.text}
          </p>

          <div className="flex w-full flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#167C46] px-6 text-sm font-semibold text-white transition-[filter,transform] duration-200 hover:brightness-110 motion-safe:active:scale-[0.98]"
            >
              Share on WhatsApp
            </a>

            {canNativeShare ? (
              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold cursor-pointer transition-[filter,transform] duration-200 hover:brightness-95 motion-safe:active:scale-[0.98]"
                style={{ backgroundColor: theme.hex, color: theme.onHex }}
              >
                Share link
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/25 bg-white px-6 text-sm font-semibold text-ink cursor-pointer transition-colors duration-200 hover:border-ink"
            >
              {copied ? "Link copied!" : "Copy link"}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
