import Link from "next/link";
import { notFound } from "next/navigation";
import { CreateSiteButton } from "@/components/admin/CreateSiteButton";
import { OrderControls } from "@/components/admin/OrderControls";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/admin/StatusBadge";
import { formatDelivery, formatINR, TIER_LABELS } from "@/data/catalog";
import { PACKAGES } from "@/data/packages";
import { getOrderById } from "@/lib/admin/data";
import { formatIstDate, formatIstDateTime } from "@/lib/utils/ist";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    notFound();
  }

  const pkg = PACKAGES.find(
    (item) => item.category === order.category && item.tier === order.tier,
  );
  const waDigits = order.phone.replace(/\D/g, "");
  const whatsappReplyHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hi ${order.customerName}, regarding your RANGAT Digital order ${order.orderNo}:`,
      )}`
    : null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link
            href="/admin/orders"
            className="text-sm font-medium text-ink/70 underline underline-offset-4 hover:text-ink"
          >
            ← Back to orders
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-3xl font-semibold text-ink tabular-nums sm:text-4xl">
              {order.orderNo}
            </h1>
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
          </div>
        </div>

        {whatsappReplyHref ? (
          <a
            href={whatsappReplyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#167C46] px-6 text-sm font-semibold text-white transition-[filter] duration-200 hover:brightness-110"
          >
            Message on WhatsApp
          </a>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="rounded-3xl border border-mist bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Customer details
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Name
                </dt>
                <dd className="mt-1 font-semibold text-ink">
                  {order.customerName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  WhatsApp number
                </dt>
                <dd className="mt-1 font-semibold text-ink tabular-nums">
                  {order.phone}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Email
                </dt>
                <dd className="mt-1 text-ink/85">{order.email ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Occasion date
                </dt>
                <dd className="mt-1 font-semibold text-ink">
                  {order.occasionDate
                    ? formatIstDate(order.occasionDate)
                    : "—"}
                </dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-mist pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                Notes
              </p>
              <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ink/85">
                {order.notes || "No notes provided."}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-mist bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Package &amp; timestamps
            </h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Package
                </dt>
                <dd className="mt-1 font-semibold text-ink">
                  {pkg?.name ?? `${order.category} (${TIER_LABELS[order.tier]})`}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Price at order
                </dt>
                <dd className="mt-1 font-display text-2xl font-semibold text-ink tabular-nums">
                  {formatINR(order.priceAtOrder)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Delivery target
                </dt>
                <dd className="mt-1 text-ink/85">
                  {formatDelivery(pkg?.delivery ?? null)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Created
                </dt>
                <dd className="mt-1 text-ink/85">
                  {order.createdAt ? formatIstDateTime(order.createdAt) : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Updated
                </dt>
                <dd className="mt-1 text-ink/85">
                  {order.updatedAt ? formatIstDateTime(order.updatedAt) : "—"}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Consent recorded
                </dt>
                <dd className="mt-1 text-ink/85">
                  {order.consentAt ? formatIstDateTime(order.consentAt) : "—"}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="rounded-3xl border border-mist bg-white p-6">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Celebration site
            </h2>
            <p className="mt-1.5 text-sm text-ink/70">
              {order.siteId
                ? "This order already has a celebration site ready to edit and publish."
                : "Create a private draft site linked to this order."}
            </p>
            <div className="mt-4">
              <CreateSiteButton
                orderId={order.id}
                existingSiteId={order.siteId}
              />
            </div>
          </div>

          <OrderControls
            orderId={order.id}
            initialStatus={order.status}
            initialPaymentStatus={order.paymentStatus}
            initialRevisionsUsed={order.revisionsUsed}
            maxRevisions={pkg?.revisions ?? null}
          />
        </div>
      </div>
    </div>
  );
}
