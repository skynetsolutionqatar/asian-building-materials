import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type EyebrowTone = "default" | "inverse" | "photo" | "accent" | "on-brand";

/*
 * v4 spec: 30px tall, 1px outline, 61px radius, 2px 16px padding,
 * 10px dot, 16/24 medium label.
 */
const tones: Record<EyebrowTone, { pill: string; dot: string }> = {
  default: { pill: "border-ink text-ink gap-2.5", dot: "bg-brand" },
  inverse: { pill: "border-on-deep-muted text-on-deep gap-2.5", dot: "bg-brand" },
  photo: { pill: "border-white/60 text-on-deep gap-2", dot: "bg-brand" },
  /** Centred section headers: outlined in brand-text. */
  accent: { pill: "border-brand-text text-brand-text gap-2", dot: "bg-brand" },
  "on-brand": { pill: "border-on-brand text-on-brand gap-2", dot: "bg-on-brand" },
};

/** Section label: outlined pill with an orange dot, sentence case. */
export function Eyebrow({
  tone = "default",
  center,
  className,
  children,
}: {
  tone?: EyebrowTone;
  /** Centre the pill in a flex column (default: start). */
  center?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex h-[30px] items-center rounded-eyebrow border px-4 py-0.5 text-nav font-medium whitespace-nowrap",
        center ? "self-center" : "self-start",
        t.pill,
        className,
      )}
    >
      <i aria-hidden className={cn("block size-2.5 shrink-0 rounded-pill", t.dot)} />
      {children}
    </span>
  );
}
