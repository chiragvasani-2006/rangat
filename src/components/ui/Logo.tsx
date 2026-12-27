import { cn } from "@/lib/utils/cn";

export interface LogoProps {
  /** "light" renders Wine-Ink text (for light backgrounds). "dark" renders ivory-white text (for dark backgrounds). */
  tone?: "light" | "dark";
  variant?: "full" | "mark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const FULL_HEIGHT_CLASS: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-9 w-auto",
  md: "h-12 w-auto",
  lg: "h-16 w-auto",
};

const MARK_SIZE_CLASS: Record<NonNullable<LogoProps["size"]>, string> = {
  sm: "h-9 w-9",
  md: "h-12 w-12",
  lg: "h-16 w-16",
};

export function Logo({
  tone = "light",
  variant = "full",
  size = "md",
  className,
}: LogoProps) {
  const textFill = tone === "dark" ? "#FBF4EC" : "#2A0B16";
  const viewBox = variant === "mark" ? "-8 -8 112 112" : "-8 -8 376 112";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      role="img"
      aria-label="RANGAT Digital"
      className={cn(
        "block shrink-0 select-none",
        variant === "mark" ? MARK_SIZE_CLASS[size] : FULL_HEIGHT_CLASS[size],
        className,
      )}
    >
      <g transform="translate(48 48)">
        <ellipse cy="-21" rx="11" ry="21" fill="#C46E08" />
        <ellipse cy="-21" rx="11" ry="21" fill="#7A0F2E" transform="rotate(72)" />
        <ellipse cy="-21" rx="11" ry="21" fill="#5D1D60" transform="rotate(144)" />
        <ellipse cy="-21" rx="11" ry="21" fill="#C42A5E" transform="rotate(216)" />
        <ellipse cy="-21" rx="11" ry="21" fill="#006A70" transform="rotate(288)" />
        <circle r="7" fill="#FFFFFF" />
      </g>
      {variant === "full" ? (
        <>
          <text
            x="108"
            y="54"
            fontSize="44"
            fontWeight="600"
            fill={textFill}
            style={{ fontFamily: "var(--font-display)" }}
          >
            RANGAT
          </text>
          <text
            x="110"
            y="76"
            fontSize="14"
            letterSpacing="4"
            fill={tone === "dark" ? "#D5C3B3" : "#8A6327"}
            style={{ fontFamily: "var(--font-sans)" }}
          >
            DIGITAL
          </text>
        </>
      ) : null}
    </svg>
  );
}
