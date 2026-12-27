"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SiteStatusBadge } from "@/components/admin/SiteStatusBadge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { OCCASIONS } from "@/data/brand";
import type { SiteBlock, SiteBlockType, SiteMediaItem } from "@/lib/blocks/types";
import {
  deleteSiteMedia,
  registerSiteMedia,
  saveSiteBlocks,
  setSiteStatus,
  updateSiteMeta,
  updateSitePasscode,
  updateSiteSlug,
} from "@/lib/sites/actions";
import {
  ALL_BLOCK_TYPES,
  BLOCK_TYPE_LABELS,
  createDefaultBlock,
} from "@/lib/sites/templates";
import {
  UPLOAD_LIMITS,
  type MediaKind,
  type PublicSiteRecord,
  type SiteStatus,
} from "@/lib/sites/types";
import { cn } from "@/lib/utils/cn";

interface EditableBlock {
  uid: string;
  type: SiteBlockType;
  enabled: boolean;
  dataText: string;
}

function toDateInput(iso: string): string {
  const match = iso.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : "";
}

function blocksToEditable(blocks: readonly SiteBlock[]): EditableBlock[] {
  return [...blocks]
    .sort((a, b) => a.order - b.order)
    .map((block, index) => ({
      uid: `${block.type}-${index}-${block.order}`,
      type: block.type,
      enabled: block.enabled,
      dataText: JSON.stringify(block.data, null, 2),
    }));
}

export function SiteEditor({ site }: { site: PublicSiteRecord }) {
  const router = useRouter();
  const blockCounterRef = useRef(100);
  const [isPending, startTransition] = useTransition();

  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Meta fields
  const [title, setTitle] = useState(site.title);
  const [color, setColor] = useState(site.theme.color);
  const [eventDate, setEventDate] = useState(toDateInput(site.eventDate));
  const [expiresAt, setExpiresAt] = useState(toDateInput(site.expiresAt));

  // Slug & passcode
  const [slug, setSlug] = useState(site.slug);
  const [currentSlug, setCurrentSlug] = useState(site.slug);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [hasPasscode, setHasPasscode] = useState(site.hasPasscode);

  // Status
  const [status, setStatus] = useState<SiteStatus>(site.status);

  // Media upload
  const [uploadKind, setUploadKind] = useState<MediaKind>("image");
  const [uploadCaption, setUploadCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [media, setMedia] = useState<SiteMediaItem[]>(site.media);
  const [copiedMediaId, setCopiedMediaId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Blocks
  const [blocks, setBlocks] = useState<EditableBlock[]>(() =>
    blocksToEditable(site.blocks),
  );
  const [newBlockType, setNewBlockType] = useState<SiteBlockType>("message");

  const flash = (msg: string) => {
    setError(null);
    setNotice(msg);
  };

  const fail = (msg: string) => {
    setNotice(null);
    setError(msg);
  };

  const handleSaveMeta = () => {
    startTransition(async () => {
      const res = await updateSiteMeta(site.id, {
        title,
        color,
        eventDate,
        expiresAt,
      });
      if (!res.ok) return fail(res.error ?? "Failed to save settings.");
      flash("Site settings saved.");
      router.refresh();
    });
  };

  const handleSaveSlug = () => {
    startTransition(async () => {
      const res = await updateSiteSlug(site.id, slug);
      if (!res.ok) return fail(res.error ?? "Failed to update slug.");
      if (res.slug) {
        setSlug(res.slug);
        setCurrentSlug(res.slug);
      }
      flash(`Slug updated to /w/${res.slug ?? slug}.`);
      router.refresh();
    });
  };

  const handleSetPasscode = () => {
    startTransition(async () => {
      const res = await updateSitePasscode(site.id, passcodeInput);
      if (!res.ok) return fail(res.error ?? "Failed to set passcode.");
      setHasPasscode(true);
      setPasscodeInput("");
      flash("Passcode saved (stored hashed). Existing unlock cookies reset.");
      router.refresh();
    });
  };

  const handleRemovePasscode = () => {
    startTransition(async () => {
      const res = await updateSitePasscode(site.id, null);
      if (!res.ok) return fail(res.error ?? "Failed to remove passcode.");
      setHasPasscode(false);
      setPasscodeInput("");
      flash("Passcode removed. Anyone with the link can open it.");
      router.refresh();
    });
  };

  const handleStatusChange = (next: SiteStatus) => {
    startTransition(async () => {
      const res = await setSiteStatus(site.id, next);
      if (!res.ok) return fail(res.error ?? "Failed to change status.");
      setStatus(next);
      flash(
        next === "published"
          ? `Site published at /w/${currentSlug}.`
          : next === "expired"
            ? "Site marked as expired."
            : "Site moved back to draft.",
      );
      router.refresh();
    });
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      fail("Choose a file to upload first.");
      return;
    }

    const limits = UPLOAD_LIMITS[uploadKind];
    if (file.size > limits.maxBytes) {
      fail(`File exceeds ${uploadKind} limit (${limits.label}).`);
      return;
    }
    if (!(limits.allowedTypes as readonly string[]).includes(file.type)) {
      fail(`Unsupported ${uploadKind} file type (${file.type || "unknown"}).`);
      return;
    }

    setUploading(true);
    setError(null);
    setNotice(null);

    try {
      const urlRes = await fetch(`/api/admin/sites/${site.id}/upload-url`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: file.name,
          contentType: file.type,
          size: file.size,
          kind: uploadKind,
        }),
      });

      const urlPayload = (await urlRes.json()) as {
        error?: string;
        mediaId?: string;
        storagePath?: string;
        uploadUrl?: string;
        contentType?: string;
      };

      if (
        !urlRes.ok ||
        !urlPayload.uploadUrl ||
        !urlPayload.mediaId ||
        !urlPayload.storagePath
      ) {
        fail(urlPayload.error ?? "Could not prepare upload URL.");
        return;
      }

      const putRes = await fetch(urlPayload.uploadUrl, {
        method: "PUT",
        headers: {
          "Content-Type": urlPayload.contentType ?? file.type,
        },
        body: file,
      });

      if (!putRes.ok) {
        fail("Upload to Storage failed. Check Storage CORS and Blaze setup.");
        return;
      }

      const regRes = await registerSiteMedia(site.id, {
        mediaId: urlPayload.mediaId,
        storagePath: urlPayload.storagePath,
        kind: uploadKind,
        caption: uploadCaption,
        order: media.length + 1,
      });

      if (!regRes.ok) {
        fail(regRes.error ?? "File uploaded, but metadata failed to save.");
        return;
      }

      setUploadCaption("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      flash(`Uploaded ${uploadKind} (${urlPayload.mediaId}).`);
      router.refresh();
    } catch {
      fail("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteMedia = (mediaId: string) => {
    startTransition(async () => {
      const res = await deleteSiteMedia(site.id, mediaId);
      if (!res.ok) return fail(res.error ?? "Could not delete media.");
      setMedia((prev) => prev.filter((item) => item.id !== mediaId));
      flash("Media deleted from Storage and Firestore.");
      router.refresh();
    });
  };

  const handleAddBlock = () => {
    blockCounterRef.current += 1;
    const starter = createDefaultBlock(
      newBlockType,
      blocks.length + 1,
      eventDate ? `${eventDate}T00:00:00+05:30` : site.eventDate,
    );
    setBlocks((prev) => [
      ...prev,
      {
        uid: `${starter.type}-${blockCounterRef.current}`,
        type: starter.type,
        enabled: starter.enabled,
        dataText: JSON.stringify(starter.data, null, 2),
      },
    ]);
  };

  const handleMoveBlock = (index: number, direction: -1 | 1) => {
    setBlocks((prev) => {
      const next = [...prev];
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= next.length) return prev;
      const temp = next[index]!;
      next[index] = next[targetIndex]!;
      next[targetIndex] = temp;
      return next;
    });
  };

  const handleSaveBlocks = () => {
    const parsedBlocks: SiteBlock[] = [];

    for (let i = 0; i < blocks.length; i += 1) {
      const item = blocks[i]!;
      try {
        const parsedData: unknown = JSON.parse(item.dataText);
        if (!parsedData || typeof parsedData !== "object" || Array.isArray(parsedData)) {
          fail(`Block ${i + 1} (${BLOCK_TYPE_LABELS[item.type]}) data must be a JSON object.`);
          return;
        }
        parsedBlocks.push({
          type: item.type,
          enabled: item.enabled,
          order: i + 1,
          data: parsedData,
        } as SiteBlock);
      } catch {
        fail(`Invalid JSON in block ${i + 1} (${BLOCK_TYPE_LABELS[item.type]}).`);
        return;
      }
    }

    startTransition(async () => {
      const res = await saveSiteBlocks(site.id, parsedBlocks);
      if (!res.ok) return fail(res.error ?? "Failed to save blocks.");
      flash("Blocks saved.");
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-mist bg-white p-6">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/sites"
              className="text-xs font-semibold text-ink/65 underline underline-offset-4 hover:text-ink"
            >
              ← All sites
            </Link>
            <SiteStatusBadge status={status} />
            {hasPasscode ? (
              <span className="rounded-full bg-mist px-2.5 py-0.5 text-xs font-semibold text-ink">
                Passcode on
              </span>
            ) : null}
          </div>
          <h1 className="font-display text-3xl font-semibold text-ink">
            {site.title}
          </h1>
          <p className="text-xs text-ink/65">
            Public path: <code className="font-semibold text-ink">/w/{currentSlug}</code>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/admin/sites/${site.id}/preview`}
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            Preview draft
          </Link>
          {status === "published" ? (
            <Link
              href={`/w/${currentSlug}`}
              target="_blank"
              className={buttonClasses({ variant: "secondary", size: "sm" })}
            >
              Open live site ↗
            </Link>
          ) : null}
          {status !== "published" ? (
            <Button
              size="sm"
              variant="primary"
              disabled={isPending}
              onClick={() => handleStatusChange("published")}
            >
              Publish
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              disabled={isPending}
              onClick={() => handleStatusChange("draft")}
            >
              Unpublish
            </Button>
          )}
          {status !== "expired" ? (
            <Button
              size="sm"
              variant="ghost"
              disabled={isPending}
              onClick={() => handleStatusChange("expired")}
            >
              Mark expired
            </Button>
          ) : null}
        </div>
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

      {/* Settings + Slug + Passcode */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="flex flex-col gap-4 rounded-3xl border border-mist bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Site settings
          </h2>

          <Input
            label="Site title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-ink">Theme colour</span>
            <div className="flex flex-wrap items-center gap-2">
              {OCCASIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setColor(item.hex)}
                  aria-label={`${item.label} ${item.colourName}`}
                  className={cn(
                    "inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold cursor-pointer",
                    color.toUpperCase() === item.hex.toUpperCase()
                      ? "border-ink ring-2 ring-ink"
                      : "border-mist bg-pearl",
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full"
                    style={{ backgroundColor: item.hex }}
                  />
                  {item.colourName}
                </button>
              ))}
              <input
                type="text"
                aria-label="Custom hex colour"
                value={color}
                onChange={(event) => setColor(event.target.value)}
                className="min-h-9 w-28 rounded-xl border border-mist bg-pearl px-3 text-xs font-semibold text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Event date (IST)"
              type="date"
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
            />
            <Input
              label="Expiry date (IST)"
              type="date"
              value={expiresAt}
              onChange={(event) => setExpiresAt(event.target.value)}
            />
          </div>

          <div>
            <Button
              size="md"
              variant="ink"
              disabled={isPending}
              onClick={handleSaveMeta}
            >
              Save settings
            </Button>
          </div>
        </section>

        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Slug */}
          <section className="flex flex-col gap-3 rounded-3xl border border-mist bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Public slug
            </h2>
            <Input
              label="URL path (/w/...)"
              value={slug}
              onChange={(event) => setSlug(event.target.value)}
              hint="Reserved atomically so two sites cannot share a link."
            />
            <div>
              <Button
                size="sm"
                variant="ink"
                disabled={isPending}
                onClick={handleSaveSlug}
              >
                Update slug
              </Button>
            </div>
          </section>

          {/* Passcode */}
          <section className="flex flex-col gap-3 rounded-3xl border border-mist bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Passcode (optional)
            </h2>
            <Input
              label={hasPasscode ? "Set new passcode" : "Enable passcode"}
              type="password"
              value={passcodeInput}
              onChange={(event) => setPasscodeInput(event.target.value)}
              placeholder="At least 4 characters"
              hint="Stored only as a salted scrypt hash."
            />
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="ink"
                disabled={isPending || passcodeInput.trim().length < 4}
                onClick={handleSetPasscode}
              >
                {hasPasscode ? "Replace passcode" : "Set passcode"}
              </Button>
              {hasPasscode ? (
                <Button
                  size="sm"
                  variant="outline"
                  disabled={isPending}
                  onClick={handleRemovePasscode}
                >
                  Remove passcode
                </Button>
              ) : null}
            </div>
          </section>
        </div>
      </div>

      {/* Media uploads */}
      <section className="flex flex-col gap-5 rounded-3xl border border-mist bg-white p-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ink">
            Media library
          </h2>
          <p className="mt-1 text-sm text-ink/70">
            Admin-only signed URL uploads. Limits: Image 8 MB · Video 100 MB ·
            Audio 10 MB.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-mist bg-pearl p-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-2">
            <label
              htmlFor="media-kind"
              className="mb-1.5 block text-xs font-semibold text-ink"
            >
              Type
            </label>
            <select
              id="media-kind"
              value={uploadKind}
              onChange={(event) => setUploadKind(event.target.value as MediaKind)}
              className="min-h-11 w-full rounded-xl border border-mist bg-white px-3 text-sm text-ink"
            >
              <option value="image">Image (8 MB)</option>
              <option value="video">Video (100 MB)</option>
              <option value="audio">Audio (10 MB)</option>
            </select>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="media-file"
              className="mb-1.5 block text-xs font-semibold text-ink"
            >
              File
            </label>
            <input
              ref={fileInputRef}
              id="media-file"
              type="file"
              accept={UPLOAD_LIMITS[uploadKind].allowedTypes.join(",")}
              className="block w-full text-xs text-ink file:mr-3 file:min-h-10 file:rounded-full file:border-0 file:bg-ink file:px-4 file:text-xs file:font-semibold file:text-white"
            />
          </div>

          <div className="md:col-span-4">
            <Input
              label="Caption (optional)"
              value={uploadCaption}
              onChange={(event) => setUploadCaption(event.target.value)}
              placeholder="Short caption or song title"
            />
          </div>

          <div className="md:col-span-2">
            <Button
              size="md"
              variant="primary"
              fullWidth
              disabled={uploading}
              onClick={handleUpload}
            >
              {uploading ? "Uploading…" : "Upload"}
            </Button>
          </div>
        </div>

        {media.length === 0 ? (
          <p className="text-sm text-ink/65">
            No media uploaded yet. Uploaded images, videos and music will appear
            here with IDs you can paste into gallery, hero, story, video or
            music blocks.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {media.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 overflow-hidden rounded-2xl border border-mist bg-pearl p-3"
              >
                {item.kind === "image" ? (
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                    <Image
                      src={item.url}
                      alt={item.caption ?? item.id}
                      fill
                      unoptimized
                      sizes="240px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex h-24 items-center justify-center rounded-xl bg-ink text-xs font-semibold uppercase tracking-wider text-white">
                    {item.kind}
                  </div>
                )}

                <p className="truncate text-[11px] font-semibold text-ink">
                  {item.id}
                </p>
                {item.caption ? (
                  <p className="truncate text-xs text-ink/70">{item.caption}</p>
                ) : null}

                <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(item.id).catch(() => undefined);
                      setCopiedMediaId(item.id);
                      window.setTimeout(() => setCopiedMediaId(null), 1500);
                    }}
                    className="rounded-full border border-mist bg-white px-3 py-1 text-[11px] font-semibold text-ink cursor-pointer"
                  >
                    {copiedMediaId === item.id ? "Copied!" : "Copy ID"}
                  </button>
                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleDeleteMedia(item.id)}
                    className="text-[11px] font-semibold text-sindoor cursor-pointer disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Blocks editor */}
      <section className="flex flex-col gap-5 rounded-3xl border border-mist bg-white p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Page blocks ({blocks.length})
            </h2>
            <p className="mt-1 text-sm text-ink/70">
              Toggle, reorder, add, or edit block JSON data, then save.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Choose block type to add"
              value={newBlockType}
              onChange={(event) =>
                setNewBlockType(event.target.value as SiteBlockType)
              }
              className="min-h-10 rounded-xl border border-mist bg-pearl px-3 text-sm text-ink"
            >
              {ALL_BLOCK_TYPES.map((type) => (
                <option key={type} value={type}>
                  {BLOCK_TYPE_LABELS[type]}
                </option>
              ))}
            </select>
            <Button size="sm" variant="outline" onClick={handleAddBlock}>
              + Add block
            </Button>
            <Button
              size="sm"
              variant="ink"
              disabled={isPending}
              onClick={handleSaveBlocks}
            >
              Save blocks
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {blocks.map((block, index) => (
            <div
              key={block.uid}
              className="flex flex-col gap-3 rounded-2xl border border-mist bg-pearl p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-sm font-semibold text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={block.enabled}
                      onChange={(event) =>
                        setBlocks((prev) =>
                          prev.map((item) =>
                            item.uid === block.uid
                              ? { ...item, enabled: event.target.checked }
                              : item,
                          ),
                        )
                      }
                      className="h-4 w-4 accent-accent"
                    />
                    <span>
                      {index + 1}. {BLOCK_TYPE_LABELS[block.type]}
                    </span>
                  </label>
                  <span className="text-[11px] text-ink/55 font-mono">
                    {block.type}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => handleMoveBlock(index, -1)}
                    className="rounded-lg border border-mist bg-white px-2.5 py-1 text-xs font-semibold text-ink cursor-pointer disabled:opacity-35"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={index === blocks.length - 1}
                    onClick={() => handleMoveBlock(index, 1)}
                    className="rounded-lg border border-mist bg-white px-2.5 py-1 text-xs font-semibold text-ink cursor-pointer disabled:opacity-35"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setBlocks((prev) =>
                        prev.filter((item) => item.uid !== block.uid),
                      )
                    }
                    className="rounded-lg border border-sindoor/30 bg-white px-2.5 py-1 text-xs font-semibold text-sindoor cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <textarea
                aria-label={`${BLOCK_TYPE_LABELS[block.type]} JSON data`}
                rows={5}
                value={block.dataText}
                onChange={(event) =>
                  setBlocks((prev) =>
                    prev.map((item) =>
                      item.uid === block.uid
                        ? { ...item, dataText: event.target.value }
                        : item,
                    ),
                  )
                }
                className="w-full resize-y rounded-xl border border-mist bg-white p-3 font-mono text-xs leading-relaxed text-ink"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <Button
            size="md"
            variant="ink"
            disabled={isPending}
            onClick={handleSaveBlocks}
          >
            Save all blocks
          </Button>
        </div>
      </section>
    </div>
  );
}
