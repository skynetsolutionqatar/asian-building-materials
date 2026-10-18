import { faqs } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { FaqItem } from "./FaqItem";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="section-pad bg-surface-tint">
      <div className="wrap flex flex-wrap gap-x-16 gap-y-12">
        <Reveal className="flex flex-[1_1_340px] flex-col items-start gap-5">
          <Eyebrow>{faqs.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="text-display-l">
            <RichText value={faqs.title} />
          </h2>
          <p className="text-body text-ink-muted">{faqs.lead}</p>
          <Button href={faqs.cta.href} arrow>
            {faqs.cta.label}
          </Button>
        </Reveal>
        <Reveal stagger={0.06} y={16} className="flex min-w-0 flex-[1.4_1_540px] flex-col gap-3">
          {faqs.items.map((f, i) => (
            <FaqItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
