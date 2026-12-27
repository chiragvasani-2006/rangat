import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

export type SectionTone = "pearl" | "white" | "blush" | "mist" | "ink" | "accent";
export type SectionSpacing = "sm" | "md" | "lg";

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  tone?: SectionTone;
  spacing?: SectionSpacing;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  pearl: "bg-pearl text-ink",
  white: "bg-white text-ink",
  blush: "bg-blush text-ink",
  mist: "bg-mist text-ink",
  ink: "bg-ink text-white",
  accent: "bg-accent text-accent-contrast",
};

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: "py-8 sm:py-12",
  md: "py-12 sm:py-16",
  lg: "py-16 sm:py-24",
};

export function Section({
  tone = "pearl",
  spacing = "md",
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cn(
        "rangat-theme-transition",
        TONE_CLASSES[tone],
        SPACING_CLASSES[spacing],
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  );
}
