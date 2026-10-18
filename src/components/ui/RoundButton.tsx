import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const tones = {
  "deep-2": "bg-surface-deep-2 text-on-deep hover:bg-line-inverse",
  brand: "bg-brand text-on-brand hover:bg-brand-strong",
} as const;

/** 40px circular icon button. Always pass an aria-label. */
export function RoundButton({
  tone = "brand",
  className,
  type = "button",
  ...rest
}: ComponentPropsWithoutRef<"button"> & { tone?: keyof typeof tones; "aria-label": string }) {
  return (
    <button
      type={type}
      className={cn(
        "grid size-10 shrink-0 cursor-pointer place-items-center rounded-pill transition-colors duration-150 disabled:cursor-default disabled:opacity-40",
        tones[tone],
        className,
      )}
      {...rest}
    />
  );
}

/** Non-interactive round chip (used inside cards that are already links). */
export function RoundChip({ className, ...rest }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      aria-hidden
      className={cn("grid size-10 shrink-0 place-items-center rounded-pill", className)}
      {...rest}
    />
  );
}
