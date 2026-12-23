import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { supply } from "@/content/home";
import { ArrowUpRightSmall } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import { RoundChip } from "@/components/ui/RoundButton";
import { RichText } from "@/components/ui/SectionHeader";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";

export function HowWeSupply() {
  return (
    <section id="supply" aria-labelledby="supply-title" className="relative overflow-hidden bg-surface-brand text-on-brand">
      <Parallax amount={16} className="pointer-events-none absolute top-20 -left-[260px]">
        <div className="size-[640px] rounded-pill border border-white/45 bg-white/10" />
      </Parallax>
      <Parallax amount={28} className="pointer-events-none absolute top-[220px] -left-[380px]">
        <div className="size-[640px] rounded-pill border border-white/50 bg-white/12" />
      </Parallax>

      <div className="wrap relative flex flex-wrap items-center gap-12 py-[72px] sm:py-24">
        <Reveal className="flex flex-[1_1_320px] flex-col items-start gap-5">
          <Eyebrow tone="on-brand">{supply.eyebrow}</Eyebrow>
          <h2 id="supply-title" className="text-display-l">
            <RichText value={supply.title} />
          </h2>
          <p className="text-body text-on-brand-muted">{supply.body}</p>
          <Button href={supply.cta.href} arrow>
            {supply.cta.label}
          </Button>
        </Reveal>

        <Reveal
          stagger={0.1}
          className="grid min-w-0 flex-[2_1_640px] grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3.5"
        >
          {supply.items.map((s) => (
            <Link
              key={s.index}
              href={s.href}
              className="group flex flex-col gap-3 rounded-md bg-surface-deep px-3.5 pt-3.5 pb-4 text-on-deep no-underline transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-title font-medium">{s.title}</span>
                <span className="text-index font-medium text-brand">{s.index}</span>
              </div>
              {"src" in s.image && s.image.src ? (
                <div className="clip-diagonal relative h-[170px] overflow-hidden rounded-sm">
                  <Image
                    src={asset(s.image.src)}
                    alt={s.image.label}
                    fill
                    sizes="(min-width: 1180px) 260px, (min-width: 640px) 33vw, 90vw"
                    className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]"
                  />
                </div>
              ) : (
                <Placeholder label={s.image.label} caption={s.image.caption} className="clip-diagonal h-[170px] rounded-sm" />
              )}
              <div className="flex items-end justify-between gap-3">
                <span className="text-body text-on-deep-muted">{s.description}</span>
                <RoundChip className="bg-brand text-on-brand transition-transform duration-150 group-hover:rotate-45">
                  <ArrowUpRightSmall />
                </RoundChip>
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
