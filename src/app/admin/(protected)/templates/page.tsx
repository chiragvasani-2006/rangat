import { TemplatesManager } from "@/components/admin/TemplatesManager";
import { getShowcaseConfig } from "@/lib/admin/site-config";
import { requireAdminSession } from "@/lib/firebase/session";

export default async function AdminTemplatesPage() {
  await requireAdminSession();
  const showcase = await getShowcaseConfig();

  return <TemplatesManager data={showcase} />;
}
