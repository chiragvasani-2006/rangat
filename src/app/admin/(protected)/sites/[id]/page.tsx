import { notFound } from "next/navigation";
import { SiteEditor } from "@/components/admin/SiteEditor";
import { requireAdminSession } from "@/lib/firebase/session";
import { getAdminSiteWithMedia } from "@/lib/sites/data";

export default async function AdminSiteEditorPage({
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

  return <SiteEditor site={site} />;
}
