"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import {
  updateOrderPaymentStatus,
  updateOrderRevisions,
  updateOrderStatus,
} from "@/lib/admin/actions";
import {
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUSES,
  PAYMENT_STATUS_LABELS,
  type OrderStatus,
  type PaymentStatus,
} from "@/lib/admin/types";

export interface OrderControlsProps {
  orderId: string;
  initialStatus: OrderStatus;
  initialPaymentStatus: PaymentStatus;
  initialRevisionsUsed: number;
  maxRevisions: number | null;
}

export function OrderControls({
  orderId,
  initialStatus,
  initialPaymentStatus,
  initialRevisionsUsed,
  maxRevisions,
}: OrderControlsProps) {
  const [status, setStatus] = useState<OrderStatus>(initialStatus);
  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>(initialPaymentStatus);
  const [revisionsUsed, setRevisionsUsed] = useState(initialRevisionsUsed);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const runAction = (
    fn: () => Promise<{ ok: boolean; error?: string }>,
    successMsg: string,
  ) => {
    setFeedback(null);
    setError(null);
    startTransition(async () => {
      const result = await fn();
      if (!result.ok) {
        setError(result.error ?? "Update failed.");
        return;
      }
      setFeedback(successMsg);
    });
  };

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6">
      <h2 className="font-display text-2xl font-semibold text-ink">
        Manage order
      </h2>

      {feedback ? (
        <p
          role="status"
          className="rounded-xl border border-[#167C46]/30 bg-[#E6F4EC] px-4 py-2.5 text-sm font-medium text-[#145C36]"
        >
          {feedback}
        </p>
      ) : null}

      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-sindoor/40 bg-[#FCE8EC] px-4 py-2.5 text-sm font-medium text-ink"
        >
          {error}
        </p>
      ) : null}

      {/* Order status */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="admin-order-status"
          className="text-sm font-semibold text-ink"
        >
          Order status
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <select
            id="admin-order-status"
            value={status}
            disabled={isPending}
            onChange={(event) => setStatus(event.target.value as OrderStatus)}
            className="min-h-11 flex-1 rounded-xl border border-mist bg-pearl px-3.5 text-sm font-medium text-ink"
          >
            {ORDER_STATUSES.map((item) => (
              <option key={item} value={item}>
                {ORDER_STATUS_LABELS[item]}
              </option>
            ))}
          </select>
          <Button
            size="sm"
            variant="ink"
            disabled={isPending}
            onClick={() =>
              runAction(
                () => updateOrderStatus(orderId, status),
                "Order status updated.",
              )
            }
          >
            Save
          </Button>
        </div>
      </div>

      {/* Payment status */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="admin-payment-status"
          className="text-sm font-semibold text-ink"
        >
          Payment status
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <select
            id="admin-payment-status"
            value={paymentStatus}
            disabled={isPending}
            onChange={(event) =>
              setPaymentStatus(event.target.value as PaymentStatus)
            }
            className="min-h-11 flex-1 rounded-xl border border-mist bg-pearl px-3.5 text-sm font-medium text-ink"
          >
            {PAYMENT_STATUSES.map((item) => (
              <option key={item} value={item}>
                {PAYMENT_STATUS_LABELS[item]}
              </option>
            ))}
          </select>
          <Button
            size="sm"
            variant="ink"
            disabled={isPending}
            onClick={() =>
              runAction(
                () => updateOrderPaymentStatus(orderId, paymentStatus),
                "Payment status updated.",
              )
            }
          >
            Save
          </Button>
        </div>
      </div>

      {/* Revisions used */}
      <div className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-ink">
          Revisions used{" "}
          <span className="font-normal text-ink/60">
            (Included:{" "}
            {maxRevisions === null ? "Confirmed on order" : maxRevisions})
          </span>
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isPending || revisionsUsed <= 0}
            aria-label="Decrease revisions used"
            onClick={() => setRevisionsUsed((prev) => Math.max(0, prev - 1))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-mist bg-pearl text-lg font-semibold text-ink cursor-pointer disabled:opacity-40"
          >
            −
          </button>
          <span className="min-w-12 text-center font-display text-2xl font-semibold text-ink tabular-nums">
            {revisionsUsed}
          </span>
          <button
            type="button"
            disabled={isPending || revisionsUsed >= 99}
            aria-label="Increase revisions used"
            onClick={() => setRevisionsUsed((prev) => Math.min(99, prev + 1))}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-mist bg-pearl text-lg font-semibold text-ink cursor-pointer disabled:opacity-40"
          >
            +
          </button>
          <Button
            size="sm"
            variant="ink"
            disabled={isPending}
            className="ml-auto"
            onClick={() =>
              runAction(
                () => updateOrderRevisions(orderId, revisionsUsed),
                "Revisions updated.",
              )
            }
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
