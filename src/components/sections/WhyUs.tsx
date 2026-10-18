import { whyUs } from "@/content/home";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section-pad bg-surface-alt">
      <div className="wrap flex flex-wrap gap-x-16 gap-y-12">
        <Reveal className="flex flex-[1_1_360px] flex-col items-start gap-5">
          <Eyebrow>{whyUs.eyebrow}</Eyebrow>
          <h2 id="why-title" className="text-display-l">
            <RichText value={whyUs.title} />
          </h2>
          <p className="text-ui text-ink-muted">{whyUs.lead}</p>
          <Button href={whyUs.cta.href} arrow>
            {whyUs.cta.label}
          </Button>
        </Reveal>
        <Reveal
          stagger={0.08}
          className="grid min-w-0 flex-[1.4_1_520px] grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-4"
        >
          {whyUs.items.map((w) => (
            <div key={w.title} className="flex flex-col gap-3.5 rounded-md bg-surface p-6">
              <span className="grid size-12 place-items-center rounded-md bg-surface-tint">
                <Icon name={w.icon} className="text-brand-text" />
              </span>
              <span className="text-title font-medium">{w.title}</span>
              <span className="text-body text-ink-muted">{w.description}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
