import { cta } from "@/content/home";
import { TowerMotif } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/SectionHeader";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";

export function CtaCard() {
  return (
    <section aria-labelledby="cta-title" className="py-[72px]">
      <div className="wrap">
        <Reveal
          mode="self"
          className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-lg bg-surface-brand p-8 text-on-brand sm:p-12"
        >
          <Parallax amount={24} className="pointer-events-none absolute -top-[30px] left-[42%] opacity-35">
            <TowerMotif className="h-[276px] w-[230px] text-white" />
          </Parallax>
          <h2
            id="cta-title"
            className="relative flex-[1_1_360px] text-display-m"
          >
            <RichText value={cta.title} />
          </h2>
          <div className="relative flex flex-[0_1_320px] flex-col items-start gap-4">
            <p className="text-body">{cta.body}</p>
            <Button href={cta.action.href} arrow>
              {cta.action.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
