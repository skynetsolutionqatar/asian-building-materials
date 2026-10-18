import { catalogue } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { CategoryCard } from "@/components/ui/CategoryCard";
import { CenterHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function Catalogue() {
  return (
    <section aria-label={catalogue.eyebrow} className="section-pad">
      <div className="wrap flex flex-col items-center gap-14">
        <CenterHeader eyebrow={catalogue.eyebrow} title={catalogue.title} lead={catalogue.lead} />
        <Reveal stagger={0.06} className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(270px,100%),1fr))] gap-4">
          {catalogue.items.map((c) => (
            <CategoryCard key={c.title} icon={c.icon} title={c.title} description={c.description} />
          ))}
        </Reveal>
        <Button href={catalogue.cta.href} variant="secondary" arrow>
          {catalogue.cta.label}
        </Button>
      </div>
    </section>
  );
}
