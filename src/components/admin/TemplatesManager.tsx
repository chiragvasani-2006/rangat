"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { OCCASION_CARDS } from "@/data/catalog";
import type { Category } from "@/data/packages";
import {
  resetCategoryShowcase,
  saveBannerShowcase,
  saveCategoryShowcase,
} from "@/lib/admin/site-config-actions";
import type { ResolvedShowcaseData } from "@/lib/admin/site-config";
import { UPLOAD_LIMITS } from "@/lib/sites/types";

interface CategoryDraft {
  title: string;
  summary: string;
  imageUrl: string;
  storagePath: string;
}

export function TemplatesManager({ data }: { data: ResolvedShowcaseData }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const [bannerUrl, setBannerUrl] = useState(
    data.raw.bannerImageUrl ?? data.bannerImage,
  );
  const [bannerStoragePath, setBannerStoragePath] = useState(
    data.raw.bannerStoragePath ?? "",
  );

  const [drafts, setDrafts] = useState<Record<Category, CategoryDraft>>(() => {
    const initial = {} as Record<Category, CategoryDraft>;
    for (const card of OCCASION_CARDS) {
      const saved = data.raw.categories[card.category];
      initial[card.category] = {
        title: saved?.title ?? `${card.label} Websites`,
        summary: saved?.summary ?? card.summary,
        imageUrl: saved?.imageUrl ?? "",
        storagePath: saved?.storagePath ?? "",
      };
    }
    return initial;
  });

  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const flash = (msg: string) => {
    setError(null);
    setNotice(msg);
  };
  const fail = (msg: string) => {
    setNotice(null);
    setError(msg);
  };

  const uploadImage = async (
    target: string,
    onDone: (storagePath: string) => void,
  ) => {
    const input = fileRefs.current[target];
    const file = input?.files?.[0];
    if (!file) return fail("Choose an image file first.");

    if (file.size > UPLOAD_LIMITS.image.maxBytes) {
      return fail(`Image exceeds ${UPLOAD_LIMITS.image.label} limit.`);
    }

    setUploadingKey(target);
    setError(null);
    setNotice(null);

    try {
      const res = await fetch("/api/admin/showcase/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type,
          size: file.size,
          target,
        }),
      });
      const payload = (await res.json()) as {
        error?: string;
        uploadUrl?: string;
        storagePath?: string;
        contentType?: string;
      };
      if (!res.ok || !payload.uploadUrl || !payload.storagePath) {
        return fail(payload.error ?? "Could not prepare upload URL.");
      }

      const put = await fetch(payload.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": payload.contentType ?? file.type },
        body: file,
      });
      if (!put.ok) {
        return fail("Upload failed. Check Storage CORS and Blaze plan.");
      }

      onDone(payload.storagePath);
      if (input) input.value = "";
      flash("Image uploaded! Click Save to publish it live on the website.");
    } catch {
      fail("Network error during upload.");
    } finally {
      setUploadingKey(null);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Templates &amp; Images
        </h1>
        <p className="mt-1 text-sm text-[#68525A]">
          Update the images, titles, and descriptions shown across the homepage,
          Five Celebration Worlds, and `/demos`. You can upload directly to
          Firebase Storage (JPG/PNG/WebP up to 8 MB) or paste an image path/URL.
        </p>
      </div>

      {notice ? (
        <div
          role="status"
          className="rounded-2xl border border-[#167C46]/30 bg-[#E6F4EC] px-5 py-3 text-sm font-medium text-[#145C36]"
        >
          {notice}
        </div>
      ) : null}
      {error ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-5 py-3 text-sm font-medium text-ink"
        >
          {error}
        </div>
      ) : null}

      {/* Global Banner */}
      <section className="grid grid-cols-1 gap-6 rounded-3xl border border-mist bg-white p-6 md:grid-cols-12">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-ink md:col-span-5">
          <Image
            src={data.bannerImage}
            alt="Global celebration banner"
            fill
            unoptimized
            sizes="420px"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-between gap-4 md:col-span-7">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Global banner image
            </h2>
            <p className="mt-1 text-xs text-[#68525A]">
              Used on the Contact card and the Final CTA banner.
            </p>
          </div>
          <Input
            label="Image URL or local path"
            value={bannerUrl}
            onChange={(e) => setBannerUrl(e.target.value)}
            placeholder="/images/celebration-flatlay.jpg"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={(el) => {
                fileRefs.current.banner = el;
              }}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="text-xs text-ink file:mr-2 file:min-h-9 file:rounded-full file:border-0 file:bg-ink file:px-4 file:text-xs file:font-semibold file:text-white"
            />
            <Button
              size="sm"
              variant="outline"
              disabled={uploadingKey === "banner"}
              onClick={() =>
                uploadImage("banner", (path) => setBannerStoragePath(path))
              }
            >
              {uploadingKey === "banner" ? "Uploading…" : "Upload image"}
            </Button>
            <Button
              size="sm"
              variant="primary"
              disabled={isPending}
              onClick={() =>
                startTransition(async () => {
                  const res = await saveBannerShowcase({
                    bannerImageUrl: bannerUrl,
                    bannerStoragePath,
                  });
                  if (!res.ok) return fail(res.error ?? "Save failed.");
                  flash("Banner updated!");
                  router.refresh();
                })
              }
            >
              Save banner
            </Button>
          </div>
        </div>
      </section>

      {/* 5 Occasion Cards & Templates */}
      <div className="flex flex-col gap-5">
        {OCCASION_CARDS.map((card) => {
          const draft = drafts[card.category];
          const previewSrc = data.categoryImages[card.category];

          return (
            <section
              key={card.category}
              className="grid grid-cols-1 gap-6 rounded-3xl border border-mist bg-white p-6 md:grid-cols-12"
            >
              <div className="relative aspect-[3/4] max-h-80 overflow-hidden rounded-2xl bg-ink md:col-span-3">
                <Image
                  src={previewSrc}
                  alt={card.label}
                  fill
                  unoptimized
                  sizes="280px"
                  className="object-cover"
                />
                <span
                  className="absolute top-3 left-3 rounded-full px-3 py-0.5 text-[11px] font-semibold text-white"
                  style={{ backgroundImage: card.theme.buttonGradient }}
                >
                  {card.label}
                </span>
              </div>

              <div className="flex flex-col gap-4 md:col-span-9">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    {card.label} template ({card.theme.colourName})
                  </h2>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() =>
                      startTransition(async () => {
                        const res = await resetCategoryShowcase(card.category);
                        if (!res.ok) return fail(res.error ?? "Reset failed.");
                        setDrafts((prev) => ({
                          ...prev,
                          [card.category]: {
                            title: `${card.label} Websites`,
                            summary: card.summary,
                            imageUrl: "",
                            storagePath: "",
                          },
                        }));
                        flash(`${card.label} reset to default.`);
                        router.refresh();
                      })
                    }
                    className="text-xs font-semibold text-[#68525A] underline underline-offset-4 cursor-pointer hover:text-ink"
                  >
                    Reset to default
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input
                    label="Card heading"
                    value={draft.title}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [card.category]: { ...draft, title: e.target.value },
                      }))
                    }
                  />
                  <Input
                    label="Custom image URL (optional)"
                    value={draft.imageUrl}
                    onChange={(e) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [card.category]: { ...draft, imageUrl: e.target.value },
                      }))
                    }
                    placeholder={`/images/${card.category}-hero.jpg`}
                  />
                </div>

                <Textarea
                  label="Short description"
                  rows={2}
                  value={draft.summary}
                  onChange={(e) =>
                    setDrafts((prev) => ({
                      ...prev,
                      [card.category]: { ...draft, summary: e.target.value },
                    }))
                  }
                />

                <div className="flex flex-wrap items-center gap-3">
                  <input
                    ref={(el) => {
                      fileRefs.current[card.category] = el;
                    }}
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    className="text-xs text-ink file:mr-2 file:min-h-9 file:rounded-full file:border-0 file:bg-ink file:px-4 file:text-xs file:font-semibold file:text-white"
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={uploadingKey === card.category}
                    onClick={() =>
                      uploadImage(card.category, (path) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [card.category]: { ...draft, storagePath: path },
                        })),
                      )
                    }
                  >
                    {uploadingKey === card.category
                      ? "Uploading…"
                      : "Upload new image"}
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    disabled={isPending}
                    onClick={() =>
                      startTransition(async () => {
                        const res = await saveCategoryShowcase({
                          category: card.category,
                          title: draft.title,
                          summary: draft.summary,
                          imageUrl: draft.imageUrl,
                          storagePath: draft.storagePath,
                        });
                        if (!res.ok) return fail(res.error ?? "Save failed.");
                        flash(`${card.label} template saved!`);
                        router.refresh();
                      })
                    }
                  >
                    Save {card.label}
                  </Button>
                </div>

                {draft.storagePath ? (
                  <p className="text-[11px] text-[#68525A]">
                    Uploaded file: <code>{draft.storagePath}</code>
                  </p>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
