import type { ReactNode } from "react";
import { Eyebrow, type EyebrowTone } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

/** Headline text with an optional highlighted span: ["Supplying customers across ", { em: "Qatar" }] */
export type Rich = string | Array<string | { em: string } | { br: true }>;

export function RichText({ value, emClass = "text-brand" }: { value: Rich; emClass?: string }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.map((part, i) =>
        typeof part === "string" ? (
          <span key={i}>{part}</span>
        ) : "br" in part ? (
          <br key={i} />
        ) : (
          <span key={i} className={emClass}>
            {part.em}
          </span>
        ),
      )}
    </>
  );
}

/** Two-column split header: eyebrow + headline left, short paragraph (or action) right. */
export function SplitHeader({
  eyebrow,
  tone = "default",
  title,
  aside,
  emClass,
}: {
  eyebrow: string;
  tone?: EyebrowTone;
  title: Rich;
  aside?: ReactNode;
  emClass?: string;
}) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
      <div className="flex flex-[1_1_480px] flex-col items-start gap-5">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className="text-display-l">
          <RichText value={title} emClass={emClass} />
        </h2>
      </div>
      {aside}
    </Reveal>
  );
}

/** Centred header used by catalogue and brands. */
export function CenterHeader({ eyebrow, title, lead }: { eyebrow: string; title: Rich; lead: string }) {
  return (
    <Reveal className="flex flex-col items-center gap-[18px] text-center">
      <Eyebrow tone="accent" center>
        {eyebrow}
      </Eyebrow>
      <h2 className="text-display-l">
        <RichText value={title} />
      </h2>
      <p className={cn("max-w-[560px] text-body text-ink-muted")}>{lead}</p>
    </Reveal>
  );
}
