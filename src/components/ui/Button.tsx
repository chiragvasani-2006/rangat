import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "ink"
  | "gold";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none cursor-pointer transition-[background-color,border-color,color,transform,opacity] duration-200 ease-[cubic-bezier(.22,1,.36,1)] motion-safe:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "rangat-btn-gradient text-white border border-transparent hover:brightness-110 motion-safe:hover:-translate-y-0.5",
  secondary:
    "bg-accent-soft text-ink border border-mist hover:border-gold hover:bg-white",
  outline:
    "bg-white/85 text-ink border border-mist hover:border-gold hover:bg-white",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-ink/6",
  ink:
    "bg-ink text-[#FBF4EC] border border-transparent hover:bg-[#3A0D24] rangat-focus-light",
  gold:
    "bg-gold text-ink border border-transparent hover:brightness-105",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-4 text-sm",
  md: "min-h-11 px-6 text-sm sm:text-base",
  lg: "min-h-13 px-8 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className,
  );
}

export interface ButtonProps
  extends ComponentPropsWithoutRef<"button">,
    Omit<ButtonStyleOptions, "className"> {}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...rest}
    />
  );
}
