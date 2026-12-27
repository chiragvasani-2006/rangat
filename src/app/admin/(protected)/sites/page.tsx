import Link from "next/link";
import { SiteStatusBadge } from "@/components/admin/SiteStatusBadge";
import { requireAdminSession } from "@/lib/firebase/session";
import { listSites } from "@/lib/sites/data";
import { formatIstDate } from "@/lib/utils/ist";

export default async function AdminSitesPage() {
  await requireAdminSession();

  let sites: Awaited<ReturnType<typeof listSites>> = [];
  let loadError: string | null = null;

  try {
    sites = await listSites();
  } catch {
    loadError = "Could not load sites from Firestore.";
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Celebration sites
        </h1>
        <p className="mt-1 text-sm text-ink/70">
          Create sites from order detail pages, edit blocks, upload media and
          publish ({sites.length}).
        </p>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-5 py-4 text-sm font-medium text-ink"
        >
          {loadError}
        </div>
      ) : null}

      {sites.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-mist bg-white p-12 text-center">
          <p className="font-display text-xl font-semibold text-ink">
            No celebration sites yet
          </p>
          <p className="mt-1 text-sm text-ink/70">
            Open an order in <Link href="/admin/orders" className="underline">Orders</Link> and click “Create celebration site”.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-mist bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead className="border-b border-mist bg-pearl text-xs font-semibold uppercase tracking-wider text-ink/65">
                <tr>
                  <th className="px-5 py-3">Title</th>
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Package</th>
                  <th className="px-4 py-3">Expires</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist">
                {sites.map((site) => (
                  <tr key={site.id} className="hover:bg-pearl/70">
                    <td className="px-5 py-3.5 font-semibold text-ink">
                      <Link
                        href={`/admin/sites/${site.id}`}
                        className="underline underline-offset-4"
                      >
                        {site.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-ink/75">
                      /w/{site.slug}
                    </td>
                    <td className="px-4 py-3.5 capitalize text-ink/80">
                      {site.category} · {site.tier}
                    </td>
                    <td className="px-4 py-3.5 text-ink/75">
                      {site.expiresAt ? formatIstDate(site.expiresAt) : "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <SiteStatusBadge status={site.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-3 text-xs font-semibold">
                        <Link
                          href={`/admin/sites/${site.id}/preview`}
                          className="text-ink/75 hover:text-ink"
                        >
                          Preview
                        </Link>
                        {site.status === "published" ? (
                          <Link
                            href={`/w/${site.slug}`}
                            target="_blank"
                            className="text-[#145C36] hover:underline"
                          >
                            Live ↗
                          </Link>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
