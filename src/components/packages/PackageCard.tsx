import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import {
  formatDelivery,
  formatINR,
  formatRevisions,
  getOccasionForCategory,
  TIER_LABELS,
} from "@/data/catalog";
import type { Package } from "@/data/packages";
import { cn } from "@/lib/utils/cn";

export interface PackageCardProps {
  pkg: Package;
  maxFeatures?: number;
  showOccasionLabel?: boolean;
  className?: string;
}

export function PackageCard({
  pkg,
  maxFeatures,
  showOccasionLabel = false,
  className,
}: PackageCardProps) {
  const occasionTheme = getOccasionForCategory(pkg.category);
  const features = maxFeatures ? pkg.features.slice(0, maxFeatures) : pkg.features;
  const remainingCount = maxFeatures
    ? Math.max(0, pkg.features.length - maxFeatures)
    : 0;

  const isSilver = pkg.tier === "silver";
  const isGold = pkg.tier === "gold";
  const isPremium = pkg.tier === "premium";

  const orderHref = `/order?category=${encodeURIComponent(pkg.category)}&tier=${encodeURIComponent(pkg.tier)}`;

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(.22,1,.36,1)]",
        isSilver && "border border-mist bg-white text-ink",
        isGold &&
          "border-2 bg-white text-ink shadow-[0_18px_40px_-20px_rgba(25,19,56,0.28)] motion-safe:hover:-translate-y-1",
        isPremium &&
          "border border-gold bg-ink text-white shadow-[0_22px_48px_-24px_rgba(25,19,56,0.55)]",
        className,
      )}
      style={isGold ? { borderColor: occasionTheme.hex } : undefined}
    >
      {/* Gold occasion colour top strip */}
      {isGold ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5"
          style={{ backgroundColor: occasionTheme.hex }}
        />
      ) : null}

      {/* Premium gold top rule */}
      {isPremium ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-0 h-0.5 bg-gold"
        />
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex rounded-full px-3 py-1 text-xs font-semibold",
              isSilver && "bg-mist text-ink",
              isPremium && "bg-gold text-ink",
            )}
            style={
              isGold
                ? {
                    backgroundColor: occasionTheme.hex,
                    color: occasionTheme.onHex,
                  }
                : undefined
            }
          >
            {TIER_LABELS[pkg.tier]}
          </span>
          {showOccasionLabel ? (
            <span
              className={cn(
                "text-xs font-semibold",
                isPremium ? "text-white/75" : "text-ink/70",
              )}
            >
              {occasionTheme.label}
            </span>
          ) : null}
        </div>
        {pkg.popular ? (
          <span
            className={cn(
              "text-xs font-semibold uppercase tracking-wider",
              isPremium ? "text-gold" : "text-ink/75",
            )}
          >
            Popular
          </span>
        ) : null}
      </div>

      <h3
        className={cn(
          "mt-4 font-display text-2xl font-semibold leading-tight",
          isPremium ? "text-white" : "text-ink",
        )}
      >
        {pkg.name}
      </h3>

      <p
        className={cn(
          "mt-3 font-display text-4xl font-semibold tabular-nums",
          isPremium ? "text-white" : "text-ink",
        )}
      >
        {formatINR(pkg.price)}
      </p>

      <dl
        className={cn(
          "mt-4 grid grid-cols-2 gap-3 rounded-2xl p-3 text-xs",
          isPremium ? "bg-white/8 text-white/85" : "bg-pearl text-ink/80",
        )}
      >
        <div>
          <dt className={isPremium ? "text-white/60" : "text-ink/60"}>
            Delivery
          </dt>
          <dd className="mt-0.5 font-semibold">
            {formatDelivery(pkg.delivery)}
          </dd>
        </div>
        <div>
          <dt className={isPremium ? "text-white/60" : "text-ink/60"}>
            Revisions
          </dt>
          <dd className="mt-0.5 font-semibold">
            {formatRevisions(pkg.revisions)}
          </dd>
        </div>
      </dl>

      <ul className="mt-5 flex flex-1 flex-col gap-2.5 text-sm">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
              style={{
                backgroundColor: isPremium ? "#C9A24A" : occasionTheme.hex,
              }}
            />
            <span className={isPremium ? "text-white/90" : "text-ink/85"}>
              {feature}
            </span>
          </li>
        ))}
        {remainingCount > 0 ? (
          <li
            className={cn(
              "pt-1 text-xs font-semibold",
              isPremium ? "text-white/70" : "text-ink/65",
            )}
          >
            + {remainingCount} more features included
          </li>
        ) : null}
      </ul>

      <div className="mt-6 pt-2">
        {isGold ? (
          <Link
            href={orderHref}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold transition-[filter,transform] duration-200 ease-[cubic-bezier(.22,1,.36,1)] hover:brightness-95 motion-safe:active:scale-[0.98]"
            style={{
              backgroundColor: occasionTheme.hex,
              color: occasionTheme.onHex,
            }}
          >
            Choose {TIER_LABELS[pkg.tier]}
          </Link>
        ) : (
          <Link
            href={orderHref}
            className={buttonClasses({
              variant: isPremium ? "gold" : "outline",
              size: "md",
              fullWidth: true,
              className: isPremium ? "min-h-12 rangat-focus-light" : "min-h-12",
            })}
          >
            Choose {TIER_LABELS[pkg.tier]}
          </Link>
        )}
      </div>
    </article>
  );
}
