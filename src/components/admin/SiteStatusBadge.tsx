import { SITE_STATUS_LABELS, type SiteStatus } from "@/lib/sites/types";
import { cn } from "@/lib/utils/cn";

const STYLES: Record<SiteStatus, string> = {
  draft: "bg-mist text-ink border-ink/20",
  published: "bg-[#E6F4EC] text-[#145C36] border-[#167C46]/35",
  expired: "bg-[#FCE8EC] text-[#8F0E25] border-[#B4132F]/35",
};

export function SiteStatusBadge({ status }: { status: SiteStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
        STYLES[status],
      )}
    >
      {SITE_STATUS_LABELS[status]}
    </span>
  );
}
