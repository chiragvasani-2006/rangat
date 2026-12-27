import Link from "next/link";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/admin/StatusBadge";
import { buttonClasses } from "@/components/ui/Button";
import { formatINR } from "@/data/catalog";
import { listEnquiries, listOrders } from "@/lib/admin/data";
import { ORDER_STATUSES, ORDER_STATUS_LABELS } from "@/lib/admin/types";
import { requireAdminSession } from "@/lib/firebase/session";
import { formatIstDate } from "@/lib/utils/ist";

export default async function AdminDashboardPage() {
  await requireAdminSession();

  let orders: Awaited<ReturnType<typeof listOrders>> = [];
  let enquiries: Awaited<ReturnType<typeof listEnquiries>> = [];
  let loadError: string | null = null;

  try {
    [orders, enquiries] = await Promise.all([listOrders(), listEnquiries()]);
  } catch (error) {
    loadError =
      error instanceof Error
        ? "Could not load Firestore data yet. Check Firebase Admin credentials and rules."
        : "Could not load dashboard data.";
  }

  const counts = new Map<string, number>();
  for (const status of ORDER_STATUSES) counts.set(status, 0);
  let unpaidCount = 0;
  let paidCount = 0;

  for (const order of orders) {
    counts.set(order.status, (counts.get(order.status) ?? 0) + 1);
    if (order.paymentStatus === "unpaid") unpaidCount += 1;
    if (order.paymentStatus === "paid") paidCount += 1;
  }

  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;
  const recentOrders = orders.slice(0, 8);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-ink/70">
            Overview of orders, payments and new enquiries.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/orders"
            className={buttonClasses({ variant: "ink", size: "sm" })}
          >
            All orders ({orders.length})
          </Link>
          <Link
            href="/admin/enquiries"
            className={buttonClasses({ variant: "outline", size: "sm" })}
          >
            Enquiries ({newEnquiriesCount} new)
          </Link>
        </div>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-5 py-4 text-sm font-medium text-ink"
        >
          {loadError}
        </div>
      ) : null}

      {/* Summary metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-mist bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            Total orders
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-ink tabular-nums">
            {orders.length}
          </p>
        </div>
        <div className="rounded-2xl border border-mist bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            Unpaid
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-sindoor tabular-nums">
            {unpaidCount}
          </p>
        </div>
        <div className="rounded-2xl border border-mist bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            Paid
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-[#167C46] tabular-nums">
            {paidCount}
          </p>
        </div>
        <div className="rounded-2xl border border-mist bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            New enquiries
          </p>
          <p className="mt-2 font-display text-3xl font-semibold text-ink tabular-nums">
            {newEnquiriesCount}
          </p>
        </div>
      </div>

      {/* Orders by status */}
      <section aria-labelledby="status-counts-heading" className="flex flex-col gap-3">
        <h2
          id="status-counts-heading"
          className="font-display text-2xl font-semibold text-ink"
        >
          Orders by status
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {ORDER_STATUSES.map((status) => (
            <Link
              key={status}
              href={`/admin/orders?status=${status}`}
              className="flex flex-col gap-1 rounded-2xl border border-mist bg-white p-4 transition-colors duration-200 hover:border-ink/40"
            >
              <span className="text-xs font-semibold text-ink/65">
                {ORDER_STATUS_LABELS[status]}
              </span>
              <span className="font-display text-2xl font-semibold text-ink tabular-nums">
                {counts.get(status) ?? 0}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent orders */}
      <section aria-labelledby="recent-orders-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2
            id="recent-orders-heading"
            className="font-display text-2xl font-semibold text-ink"
          >
            Recent orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-sm font-semibold text-ink underline underline-offset-4"
          >
            View all →
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-mist bg-white p-10 text-center">
            <p className="font-display text-xl font-semibold text-ink">
              No orders yet
            </p>
            <p className="mt-1 text-sm text-ink/70">
              New orders placed on /order will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-mist bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="border-b border-mist bg-pearl text-xs font-semibold uppercase tracking-wider text-ink/65">
                  <tr>
                    <th className="px-5 py-3">Order</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Package</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Payment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-pearl/70">
                      <td className="px-5 py-3.5 font-semibold tabular-nums">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="text-ink underline underline-offset-4"
                        >
                          {order.orderNo}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-ink">
                        {order.customerName}
                      </td>
                      <td className="px-4 py-3.5 text-ink/80 capitalize">
                        {order.category} · {order.tier}
                      </td>
                      <td className="px-4 py-3.5 text-ink/75">
                        {order.occasionDate
                          ? formatIstDate(order.occasionDate)
                          : "—"}
                      </td>
                      <td className="px-4 py-3.5 font-semibold tabular-nums text-ink">
                        {formatINR(order.priceAtOrder)}
                      </td>
                      <td className="px-4 py-3.5">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-4 py-3.5">
                        <PaymentStatusBadge status={order.paymentStatus} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
