import Image from "next/image";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/** Bordered tile for partner/customer logos. Shows the name as a placeholder until a logo exists. */
export function LogoTile({ name, logo, size = "lg" }: { name: string; logo?: string; size?: "lg" | "md" }) {
  return (
    <div
      className={cn(
        "group grid place-items-center rounded-md border border-line-soft px-3 text-center text-micro text-ink-muted transition-[border-color,box-shadow] duration-150 hover:border-line hover:shadow-card",
        size === "lg" ? "h-24" : "h-20",
      )}
    >
      {logo ? (
        <Image
          src={asset(logo)}
          alt={name}
          width={220}
          height={60}
          unoptimized
          className="h-auto w-[85%] max-w-[180px] opacity-75 transition-opacity duration-150 group-hover:opacity-100"
        />
      ) : (
        name
      )}
    </div>
  );
}
