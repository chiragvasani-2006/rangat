import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { requireAdminSession } from "@/lib/firebase/session";
import { getAdminSiteWithMedia } from "@/lib/sites/data";
import { resolveSiteTheme } from "@/lib/sites/types";

export default async function AdminSitePreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id } = await params;
  const site = await getAdminSiteWithMedia(id);

  if (!site) {
    notFound();
  }

  const theme = resolveSiteTheme(site.theme.color);

  return (
    <div className="flex flex-col overflow-hidden rounded-3xl border border-mist bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-3 text-xs text-white sm:text-sm">
        <span>
          Admin preview ({site.status}) — <code>/w/{site.slug}</code>
        </span>
        <Link
          href={`/admin/sites/${site.id}`}
          className="rangat-focus-light rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-ink hover:bg-pearl"
        >
          ← Back to editor
        </Link>
      </div>

      <BlockRenderer
        blocks={site.blocks}
        theme={theme}
        mediaById={site.mediaById}
      />
    </div>
  );
}
