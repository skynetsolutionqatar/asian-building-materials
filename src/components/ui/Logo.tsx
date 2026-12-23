import Image from "next/image";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/** Company lockup. `white` for charcoal grounds; full colour for white/light grounds only. */
export function Logo({
  variant = "color",
  height = 44,
  priority,
  className,
}: {
  variant?: "color" | "white";
  height?: number;
  priority?: boolean;
  className?: string;
}) {
  const width = Math.round((331 / 78) * height);
  return (
    <Image
      src={asset(variant === "white" ? "/brand/skybuild-logo-white.svg" : "/brand/skybuild-logo.svg")}
      alt="SkyBuild"
      width={width}
      height={height}
      priority={priority}
      className={cn("block h-auto", className)}
      style={{ height, width: "auto" }}
    />
  );
}
