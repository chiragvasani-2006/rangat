import Link from "next/link";
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from "@/components/admin/StatusBadge";
import { formatINR } from "@/data/catalog";
import { listOrders } from "@/lib/admin/data";
import {
  isOrderStatus,
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
} from "@/lib/admin/types";
import { requireAdminSession } from "@/lib/firebase/session";
import { cn } from "@/lib/utils/cn";
import { formatIstDate } from "@/lib/utils/ist";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireAdminSession();
  const { status } = await searchParams;
  const activeFilter = isOrderStatus(status) ? status : undefined;

  let orders: Awaited<ReturnType<typeof listOrders>> = [];
  let loadError: string | null = null;

  try {
    orders = await listOrders(activeFilter);
  } catch {
    loadError = "Could not load orders from Firestore.";
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Orders
        </h1>
        <p className="mt-1 text-sm text-ink/70">
          {activeFilter
            ? `Showing ${ORDER_STATUS_LABELS[activeFilter].toLowerCase()} orders (${orders.length}).`
            : `Showing all recent orders (${orders.length}).`}
        </p>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        <Link
          href="/admin/orders"
          className={cn(
            "inline-flex min-h-9 items-center rounded-full border px-4 text-xs font-semibold transition-colors",
            !activeFilter
              ? "border-ink bg-ink text-white rangat-focus-light"
              : "border-mist bg-white text-ink hover:border-ink/40",
          )}
        >
          All
        </Link>
        {ORDER_STATUSES.map((item) => {
          const selected = activeFilter === item;
          return (
            <Link
              key={item}
              href={`/admin/orders?status=${item}`}
              className={cn(
                "inline-flex min-h-9 items-center rounded-full border px-4 text-xs font-semibold transition-colors",
                selected
                  ? "border-ink bg-ink text-white rangat-focus-light"
                  : "border-mist bg-white text-ink hover:border-ink/40",
              )}
            >
              {ORDER_STATUS_LABELS[item]}
            </Link>
          );
        })}
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-5 py-4 text-sm font-medium text-ink"
        >
          {loadError}
        </div>
      ) : null}

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-mist bg-white p-12 text-center">
          <p className="font-display text-xl font-semibold text-ink">
            No orders found
          </p>
          <p className="mt-1 text-sm text-ink/70">
            {activeFilter
              ? "No orders match this status filter right now."
              : "Orders placed through /order will appear here."}
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-mist bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead className="border-b border-mist bg-pearl text-xs font-semibold uppercase tracking-wider text-ink/65">
                <tr>
                  <th className="px-5 py-3">Order</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Package</th>
                  <th className="px-4 py-3">Occasion date</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Revisions</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-mist">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-pearl/70">
                    <td className="px-5 py-3.5 font-semibold tabular-nums">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-ink underline underline-offset-4"
                      >
                        {order.orderNo}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-ink">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-ink/65">{order.phone}</p>
                    </td>
                    <td className="px-4 py-3.5 capitalize text-ink/80">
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
                    <td className="px-4 py-3.5 tabular-nums text-ink/80">
                      {order.revisionsUsed}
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
    </div>
  );
}
