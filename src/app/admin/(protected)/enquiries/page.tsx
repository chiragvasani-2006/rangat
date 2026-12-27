import Link from "next/link";
import { EnquiryStatusButton } from "@/components/admin/EnquiryStatusButton";
import { EnquiryStatusBadge } from "@/components/admin/StatusBadge";
import { listEnquiries } from "@/lib/admin/data";
import { isEnquiryStatus } from "@/lib/admin/types";
import { requireAdminSession } from "@/lib/firebase/session";
import { cn } from "@/lib/utils/cn";
import { formatIstDateTime } from "@/lib/utils/ist";

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireAdminSession();
  const { status } = await searchParams;
  const activeFilter = isEnquiryStatus(status) ? status : undefined;

  let enquiries: Awaited<ReturnType<typeof listEnquiries>> = [];
  let loadError: string | null = null;

  try {
    enquiries = await listEnquiries(activeFilter);
  } catch {
    loadError = "Could not load enquiries from Firestore.";
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Enquiries
        </h1>
        <p className="mt-1 text-sm text-ink/70">
          Messages submitted through the /contact form ({enquiries.length}).
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { label: "All", href: "/admin/enquiries", selected: !activeFilter },
          {
            label: "New",
            href: "/admin/enquiries?status=new",
            selected: activeFilter === "new",
          },
          {
            label: "Replied",
            href: "/admin/enquiries?status=replied",
            selected: activeFilter === "replied",
          },
        ].map((pill) => (
          <Link
            key={pill.label}
            href={pill.href}
            className={cn(
              "inline-flex min-h-9 items-center rounded-full border px-4 text-xs font-semibold transition-colors",
              pill.selected
                ? "border-ink bg-ink text-white rangat-focus-light"
                : "border-mist bg-white text-ink hover:border-ink/40",
            )}
          >
            {pill.label}
          </Link>
        ))}
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-5 py-4 text-sm font-medium text-ink"
        >
          {loadError}
        </div>
      ) : null}

      {enquiries.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-mist bg-white p-12 text-center">
          <p className="font-display text-xl font-semibold text-ink">
            No enquiries yet
          </p>
          <p className="mt-1 text-sm text-ink/70">
            Questions sent through /contact will show up here.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {enquiries.map((item) => {
            const digits = item.phone.replace(/\D/g, "");
            const waHref = digits
              ? `https://wa.me/${digits}?text=${encodeURIComponent(
                  `Hi ${item.name}, thanks for messaging RANGAT Digital!`,
                )}`
              : null;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-mist bg-white p-6 sm:flex-row sm:items-start"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="font-display text-xl font-semibold text-ink">
                      {item.name}
                    </h2>
                    <EnquiryStatusBadge status={item.status} />
                  </div>
                  <p className="text-xs text-ink/65 tabular-nums">
                    {item.phone}
                    {item.createdAt
                      ? ` · ${formatIstDateTime(item.createdAt)}`
                      : ""}
                  </p>
                  <p className="max-w-2xl whitespace-pre-line text-sm leading-relaxed text-ink/85 sm:text-base">
                    {item.message}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                  <EnquiryStatusButton
                    enquiryId={item.id}
                    status={item.status}
                  />
                  {waHref ? (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center rounded-full bg-[#167C46] px-4 text-xs font-semibold text-white transition-[filter] hover:brightness-110"
                    >
                      Reply on WhatsApp
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
