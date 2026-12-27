import {
  formatDelivery,
  formatINR,
  formatRevisions,
  getOccasionForCategory,
  getPackagesByCategory,
  TIER_LABELS,
} from "@/data/catalog";
import type { Category, Package, Tier } from "@/data/packages";
import { cn } from "@/lib/utils/cn";

const TIER_ORDER: readonly Tier[] = ["silver", "gold", "premium"] as const;

interface FeatureRow {
  label: string;
  silver: boolean;
  gold: boolean;
  premium: boolean;
}

function isInheritanceLine(feature: string): boolean {
  const normalized = feature.trim().toLowerCase();
  return (
    normalized === "everything in silver" || normalized === "everything in gold"
  );
}

function buildComparisonRows(packages: Package[]): FeatureRow[] {
  const byTier = new Map<Tier, Package>();
  for (const pkg of packages) {
    byTier.set(pkg.tier, pkg);
  }

  const silverSet = new Set(
    (byTier.get("silver")?.features ?? []).filter((f) => !isInheritanceLine(f)),
  );
  const goldOwn = (byTier.get("gold")?.features ?? []).filter(
    (f) => !isInheritanceLine(f),
  );
  const goldSet = new Set([...silverSet, ...goldOwn]);
  const premiumOwn = (byTier.get("premium")?.features ?? []).filter(
    (f) => !isInheritanceLine(f),
  );
  const premiumSet = new Set([...goldSet, ...premiumOwn]);

  const orderedLabels: string[] = [];
  const seen = new Set<string>();

  for (const feature of [...silverSet, ...goldOwn, ...premiumOwn]) {
    if (!seen.has(feature)) {
      seen.add(feature);
      orderedLabels.push(feature);
    }
  }

  return orderedLabels.map((label) => ({
    label,
    silver: silverSet.has(label),
    gold: goldSet.has(label),
    premium: premiumSet.has(label),
  }));
}

function CheckMark({ included, accentHex }: { included: boolean; accentHex: string }) {
  if (!included) {
    return (
      <span className="text-ink/35" aria-label="Not included">
        —
      </span>
    );
  }

  return (
    <span
      aria-label="Included"
      className="inline-flex h-6 w-6 items-center justify-center rounded-full"
      style={{ backgroundColor: accentHex }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </span>
  );
}

export interface ComparisonTableProps {
  category: Category;
  className?: string;
}

export function ComparisonTable({ category, className }: ComparisonTableProps) {
  const packages = getPackagesByCategory(category);
  const theme = getOccasionForCategory(category);
  const byTier = new Map<Tier, Package>();
  for (const pkg of packages) {
    byTier.set(pkg.tier, pkg);
  }

  const orderedPackages = TIER_ORDER.map((tier) => byTier.get(tier)).filter(
    (pkg): pkg is Package => Boolean(pkg),
  );
  const rows = buildComparisonRows(orderedPackages);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border border-mist bg-white",
        className,
      )}
    >
      <div
        className="overflow-x-auto focus-visible:outline-offset-[-2px]"
        tabIndex={0}
        role="region"
        aria-label={`${theme.label} package comparison table`}
      >
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-mist bg-pearl">
              <th
                scope="col"
                className="w-[40%] px-5 py-4 font-sans text-xs font-semibold uppercase tracking-wider text-ink/70"
              >
                Feature
              </th>
              {orderedPackages.map((pkg) => {
                const isGold = pkg.tier === "gold";
                const isPremium = pkg.tier === "premium";
                return (
                  <th
                    key={pkg.tier}
                    scope="col"
                    className={cn(
                      "w-[20%] px-4 py-4 text-center",
                      isGold && "bg-accent-soft/60",
                      isPremium && "bg-ink text-white",
                    )}
                    style={
                      isGold
                        ? { backgroundColor: theme.softHex }
                        : undefined
                    }
                  >
                    <span
                      className={cn(
                        "block text-xs font-semibold uppercase tracking-wider",
                        isPremium ? "text-gold" : "text-ink/70",
                      )}
                    >
                      {TIER_LABELS[pkg.tier]}
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold tabular-nums">
                      {formatINR(pkg.price)}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-mist">
            <tr className="bg-white">
              <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                Delivery time
              </th>
              {orderedPackages.map((pkg) => (
                <td
                  key={pkg.tier}
                  className={cn(
                    "px-4 py-3.5 text-center text-xs font-medium",
                    pkg.tier === "premium" ? "bg-ink/95 text-white/90" : "text-ink/80",
                  )}
                  style={
                    pkg.tier === "gold"
                      ? { backgroundColor: theme.softHex }
                      : undefined
                  }
                >
                  {formatDelivery(pkg.delivery)}
                </td>
              ))}
            </tr>
            <tr className="bg-white">
              <th scope="row" className="px-5 py-3.5 font-semibold text-ink">
                Revisions
              </th>
              {orderedPackages.map((pkg) => (
                <td
                  key={pkg.tier}
                  className={cn(
                    "px-4 py-3.5 text-center text-xs font-medium",
                    pkg.tier === "premium" ? "bg-ink/95 text-white/90" : "text-ink/80",
                  )}
                  style={
                    pkg.tier === "gold"
                      ? { backgroundColor: theme.softHex }
                      : undefined
                  }
                >
                  {formatRevisions(pkg.revisions)}
                </td>
              ))}
            </tr>
            {rows.map((row) => (
              <tr key={row.label} className="bg-white hover:bg-pearl/70">
                <th
                  scope="row"
                  className="px-5 py-3 font-medium text-ink/85"
                >
                  {row.label}
                </th>
                <td className="px-4 py-3 text-center text-ink">
                  <CheckMark included={row.silver} accentHex="#E9E6F2" />
                </td>
                <td
                  className="px-4 py-3 text-center"
                  style={{
                    backgroundColor: theme.softHex,
                    color: theme.onHex,
                  }}
                >
                  <CheckMark included={row.gold} accentHex={theme.hex} />
                </td>
                <td className="bg-ink/95 px-4 py-3 text-center text-ink">
                  <CheckMark included={row.premium} accentHex="#C9A24A" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
