"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useOccasionTheme } from "@/components/layout/OccasionThemeProvider";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import {
  CATEGORIES,
  formatDelivery,
  formatINR,
  formatRevisions,
  getOccasionForCategory,
  getPackagesByCategory,
  OCCASION_CARDS,
  TIER_LABELS,
} from "@/data/catalog";
import { PACKAGES, type Category, type Tier } from "@/data/packages";
import { cn } from "@/lib/utils/cn";

type Step = 1 | 2 | 3 | 4;

interface OrderFormState {
  category: Category;
  tier: Tier;
  customerName: string;
  phone: string;
  email: string;
  occasionDate: string;
  notes: string;
  consent: boolean;
  website: string; // honeypot
}

interface OrderSuccess {
  orderNo: string;
  packageName: string;
  occasion: string;
  priceAtOrder: number;
  whatsappMessage: string;
  whatsappUrl: string | null;
}

const STEP_LABELS: readonly { step: Step; label: string }[] = [
  { step: 1, label: "Occasion" },
  { step: 2, label: "Package" },
  { step: 3, label: "Details" },
  { step: 4, label: "Review" },
] as const;

function isCategory(value: string | null): value is Category {
  return value !== null && CATEGORIES.includes(value as Category);
}

function isTier(value: string | null): value is Tier {
  return value === "silver" || value === "gold" || value === "premium";
}

export function OrderWizard() {
  const searchParams = useSearchParams();
  const { setOccasion } = useOccasionTheme();

  const paramCategory = searchParams.get("category");
  const paramTier = searchParams.get("tier");

  const initialCategory: Category = isCategory(paramCategory)
    ? paramCategory
    : "birthday";
  const initialTier: Tier = isTier(paramTier) ? paramTier : "gold";
  const initialStep: Step =
    isCategory(paramCategory) && isTier(paramTier)
      ? 3
      : isCategory(paramCategory)
        ? 2
        : 1;

  const [step, setStep] = useState<Step>(initialStep);
  const [form, setForm] = useState<OrderFormState>({
    category: initialCategory,
    tier: initialTier,
    customerName: "",
    phone: "",
    email: "",
    occasionDate: "",
    notes: "",
    consent: false,
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<OrderSuccess | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const selectedTheme = getOccasionForCategory(form.category);
  const categoryPackages = getPackagesByCategory(form.category);
  const selectedPackage =
    PACKAGES.find(
      (pkg) => pkg.category === form.category && pkg.tier === form.tier,
    ) ?? categoryPackages[0];

  useEffect(() => {
    setOccasion(selectedTheme.id);
  }, [selectedTheme.id, setOccasion]);

  const updateField = <K extends keyof OrderFormState>(
    key: K,
    value: OrderFormState[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    setSubmitError(null);
  };

  const validateDetails = (): boolean => {
    const errors: Record<string, string> = {};
    const phoneDigits = form.phone.replace(/\D/g, "");

    if (form.customerName.trim().length < 2) {
      errors.customerName = "Please enter your name (at least 2 characters).";
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phone = "Please enter a valid WhatsApp number (10 to 15 digits).";
    }
    if (
      form.email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      errors.email = "Please enter a valid email address.";
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.occasionDate)) {
      errors.occasionDate = "Please choose your occasion date.";
    }
    if (!form.consent) {
      errors.consent = "Please agree so we can contact you about your order.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleDetailsNext = () => {
    if (validateDetails()) {
      setStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validateDetails()) {
      setStep(3);
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        orderNo?: string;
        packageName?: string;
        occasion?: string;
        priceAtOrder?: number;
        whatsappMessage?: string;
        whatsappUrl?: string | null;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
          setStep(3);
        }
        setSubmitError(
          payload.error ?? "We could not submit your order. Please try again.",
        );
        return;
      }

      if (!payload.orderNo || !payload.whatsappMessage) {
        setSubmitError("Order response was incomplete. Please try again.");
        return;
      }

      const result: OrderSuccess = {
        orderNo: payload.orderNo,
        packageName: payload.packageName ?? selectedPackage.name,
        occasion: payload.occasion ?? selectedTheme.label,
        priceAtOrder: payload.priceAtOrder ?? selectedPackage.price,
        whatsappMessage: payload.whatsappMessage,
        whatsappUrl: payload.whatsappUrl ?? null,
      };

      setSuccess(result);
      window.scrollTo({ top: 0, behavior: "smooth" });

      if (result.whatsappUrl) {
        window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setSubmitError(
        "Network error while saving your order. Your details are still here — please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyMessage = async () => {
    if (!success) return;
    try {
      await navigator.clipboard.writeText(success.whatsappMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-mist bg-white p-7 sm:p-10">
        <span
          className="inline-flex rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
          style={{
            backgroundColor: selectedTheme.hex,
            color: selectedTheme.onHex,
          }}
        >
          Order saved
        </span>

        <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Thank you! Your order is {success.orderNo}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-ink/80">
          Next step: send the prefilled message on WhatsApp. Payment is by UPI
          after we confirm your order details on WhatsApp.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-mist bg-pearl p-5 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-ink/60">Order number</dt>
            <dd className="mt-0.5 font-semibold text-ink tabular-nums">
              {success.orderNo}
            </dd>
          </div>
          <div>
            <dt className="text-ink/60">Package</dt>
            <dd className="mt-0.5 font-semibold text-ink">
              {success.packageName}
            </dd>
          </div>
          <div>
            <dt className="text-ink/60">Price</dt>
            <dd className="mt-0.5 font-semibold text-ink tabular-nums">
              {formatINR(success.priceAtOrder)}
            </dd>
          </div>
        </dl>

        <div className="mt-5 rounded-2xl border border-mist bg-pearl p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink/60">
            WhatsApp message
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink">
            {success.whatsappMessage}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {success.whatsappUrl ? (
            <a
              href={success.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#167C46] px-7 text-sm font-semibold text-white transition-[filter,transform] duration-200 hover:brightness-110 motion-safe:active:scale-[0.98]"
            >
              Open WhatsApp
            </a>
          ) : (
            <span className="text-xs font-medium text-ink/70">
              WhatsApp number is not configured yet — copy the message below.
            </span>
          )}

          <Button variant="outline" size="md" onClick={handleCopyMessage}>
            {copiedMessage ? "Message copied!" : "Copy message"}
          </Button>

          <Link
            href="/"
            className={buttonClasses({ variant: "ghost", size: "md" })}
          >
            Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      {/* Step indicator */}
      <ol
        aria-label="Order steps"
        className="grid grid-cols-4 gap-2 sm:gap-3"
      >
        {STEP_LABELS.map((item) => {
          const isCurrent = item.step === step;
          const isDone = item.step < step;
          return (
            <li key={item.step}>
              <button
                type="button"
                disabled={item.step > step}
                onClick={() => {
                  if (item.step < step) setStep(item.step);
                }}
                aria-current={isCurrent ? "step" : undefined}
                className={cn(
                  "flex w-full flex-col items-start gap-1 rounded-2xl border px-3 py-2.5 text-left transition-colors duration-200 sm:flex-row sm:items-center sm:gap-2.5 sm:px-4 sm:py-3",
                  isCurrent && "border-ink bg-ink text-white rangat-focus-light",
                  isDone &&
                    "border-mist bg-white text-ink cursor-pointer hover:border-ink/40",
                  !isCurrent &&
                    !isDone &&
                    "border-mist bg-white/60 text-ink/50 cursor-not-allowed",
                )}
              >
                <span className="text-xs font-semibold tabular-nums">
                  {item.step}.
                </span>
                <span className="text-xs font-semibold sm:text-sm">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {submitError ? (
        <div
          role="alert"
          className="rounded-2xl border border-sindoor/40 bg-[#FCE8EC] px-5 py-4 text-sm font-medium text-ink"
        >
          {submitError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate>
        {/* Honeypot field hidden from real visitors */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="order-website">Website</label>
          <input
            id="order-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        {/* Step 1: Occasion */}
        {step === 1 ? (
          <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Choose your occasion
              </h2>
              <p className="text-sm text-ink/75">
                Pick what you are celebrating to see matching packages.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {OCCASION_CARDS.map((card) => {
                const selected = form.category === card.category;
                return (
                  <button
                    key={card.category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("category", card.category)}
                    className={cn(
                      "flex flex-col gap-3 rounded-2xl border-2 p-5 text-left cursor-pointer transition-[border-color,background-color,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.98]",
                      selected
                        ? "border-ink bg-pearl shadow-sm"
                        : "border-mist bg-white hover:border-ink/35",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 rounded-full border border-black/10"
                        style={{ backgroundColor: card.theme.hex }}
                      />
                      <span
                        lang="gu"
                        className="font-gu text-sm font-medium text-ink/70"
                      >
                        {card.gujarati}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-xl font-semibold text-ink">
                        {card.label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-ink/70 tabular-nums">
                        From {formatINR(card.startingPrice)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <Button size="lg" onClick={() => setStep(2)}>
                Continue to packages →
              </Button>
            </div>
          </div>
        ) : null}

        {/* Step 2: Package */}
        {step === 2 ? (
          <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Choose your {selectedTheme.label.toLowerCase()} package
              </h2>
              <p className="text-sm text-ink/75">
                All prices include 1-year hosting.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {categoryPackages.map((pkg) => {
                const selected = form.tier === pkg.tier;
                const isPremium = pkg.tier === "premium";
                return (
                  <button
                    key={pkg.tier}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField("tier", pkg.tier)}
                    className={cn(
                      "flex flex-col justify-between gap-4 rounded-3xl border-2 p-5 text-left cursor-pointer transition-[border-color,transform,box-shadow] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.99]",
                      isPremium
                        ? selected
                          ? "border-gold bg-ink text-white ring-2 ring-gold"
                          : "border-ink bg-ink text-white hover:border-gold"
                        : selected
                          ? "border-ink bg-pearl ring-2 ring-ink"
                          : "border-mist bg-white text-ink hover:border-ink/40",
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                            isPremium ? "bg-gold text-ink" : "bg-mist text-ink",
                          )}
                        >
                          {TIER_LABELS[pkg.tier]}
                        </span>
                        {pkg.popular ? (
                          <span
                            className={cn(
                              "text-[11px] font-semibold uppercase tracking-wider",
                              isPremium ? "text-gold" : "text-ink/70",
                            )}
                          >
                            Popular
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
                        {formatINR(pkg.price)}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "flex flex-col gap-1 border-t pt-3 text-xs",
                        isPremium
                          ? "border-white/15 text-white/80"
                          : "border-mist text-ink/75",
                      )}
                    >
                      <span>Delivery: {formatDelivery(pkg.delivery)}</span>
                      <span>Revisions: {formatRevisions(pkg.revisions)}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button variant="outline" size="md" onClick={() => setStep(1)}>
                ← Back
              </Button>
              <Button size="lg" onClick={() => setStep(3)}>
                Continue to details →
              </Button>
            </div>
          </div>
        ) : null}

        {/* Step 3: Details */}
        {step === 3 ? (
          <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Your details
              </h2>
              <p className="text-sm text-ink/75">
                Ordering{" "}
                <strong className="font-semibold text-ink">
                  {selectedPackage.name} ({formatINR(selectedPackage.price)})
                </strong>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                label="Your name *"
                value={form.customerName}
                onChange={(event) =>
                  updateField("customerName", event.target.value)
                }
                placeholder="Full name"
                error={fieldErrors.customerName}
                autoComplete="name"
                required
              />

              <Input
                label="WhatsApp number *"
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="e.g. 919876543210"
                hint="Include country code if outside India."
                error={fieldErrors.phone}
                autoComplete="tel"
                required
              />

              <Input
                label="Occasion date *"
                type="date"
                value={form.occasionDate}
                onChange={(event) =>
                  updateField("occasionDate", event.target.value)
                }
                error={fieldErrors.occasionDate}
                required
              />

              <Input
                label="Email (optional)"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@example.com"
                error={fieldErrors.email}
                autoComplete="email"
              />

              <Textarea
                label="Tell us about your moment (optional)"
                value={form.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                placeholder="Names to feature, favourite colour idea, special requests..."
                hint="You will send photos and music on WhatsApp after confirmation."
                error={fieldErrors.notes}
                containerClassName="sm:col-span-2"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="flex items-start gap-3 text-sm text-ink/85 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consent}
                  onChange={(event) =>
                    updateField("consent", event.target.checked)
                  }
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-mist accent-accent"
                />
                <span>
                  I agree that RANGAT Digital may contact me on WhatsApp about
                  this order, and I have permission for any photos or music I
                  later share.
                </span>
              </label>
              {fieldErrors.consent ? (
                <p role="alert" className="text-sm font-medium text-sindoor">
                  {fieldErrors.consent}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button variant="outline" size="md" onClick={() => setStep(2)}>
                ← Back
              </Button>
              <Button size="lg" onClick={handleDetailsNext}>
                Review order →
              </Button>
            </div>
          </div>
        ) : null}

        {/* Step 4: Review & Submit */}
        {step === 4 ? (
          <div className="flex flex-col gap-6 rounded-3xl border border-mist bg-white p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Review your order
              </h2>
              <p className="text-sm text-ink/75">
                No online payment right now — we confirm on WhatsApp first, then
                you pay by UPI.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-3 rounded-2xl border border-mist bg-pearl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                    Package
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs font-semibold text-ink underline underline-offset-4 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
                <p className="font-display text-2xl font-semibold text-ink">
                  {selectedPackage.name}
                </p>
                <p className="text-sm text-ink/75">
                  {selectedTheme.label} · {TIER_LABELS[selectedPackage.tier]}
                </p>
                <p className="font-display text-3xl font-semibold text-ink tabular-nums">
                  {formatINR(selectedPackage.price)}
                </p>
                <p className="text-xs text-ink/70">
                  Delivery: {formatDelivery(selectedPackage.delivery)} ·
                  Revisions: {formatRevisions(selectedPackage.revisions)}
                </p>
              </div>

              <div className="flex flex-col gap-3 rounded-2xl border border-mist bg-pearl p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                    Your details
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-ink underline underline-offset-4 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
                <dl className="flex flex-col gap-2 text-sm">
                  <div>
                    <dt className="text-xs text-ink/60">Name</dt>
                    <dd className="font-semibold text-ink">
                      {form.customerName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink/60">WhatsApp</dt>
                    <dd className="font-semibold text-ink">{form.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-ink/60">Occasion date</dt>
                    <dd className="font-semibold text-ink">
                      {form.occasionDate}
                    </dd>
                  </div>
                  {form.email ? (
                    <div>
                      <dt className="text-xs text-ink/60">Email</dt>
                      <dd className="font-semibold text-ink">{form.email}</dd>
                    </div>
                  ) : null}
                  {form.notes ? (
                    <div>
                      <dt className="text-xs text-ink/60">Notes</dt>
                      <dd className="whitespace-pre-line text-ink/85">
                        {form.notes}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <Button
                variant="outline"
                size="md"
                disabled={submitting}
                onClick={() => setStep(3)}
              >
                ← Back
              </Button>
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
              >
                {submitting ? "Saving order…" : "Confirm order"}
              </Button>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}
