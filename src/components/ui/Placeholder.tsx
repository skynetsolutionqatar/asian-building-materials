import { cn } from "@/lib/cn";

/**
 * Striped stand-in for photography that hasn't been supplied yet.
 * `label` is read by screen readers; `caption` is the visible note for the client.
 */
export function Placeholder({
  label,
  caption,
  tone = "light",
  className,
  center,
}: {
  label: string;
  caption?: string;
  tone?: "light" | "deep";
  className?: string;
  center?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "flex overflow-hidden p-4 text-micro",
        tone === "deep" ? "ph-deep" : "ph",
        center ? "items-center justify-center text-center" : "items-end",
        className,
      )}
    >
      {caption && <span aria-hidden>{caption}</span>}
    </div>
  );
}
