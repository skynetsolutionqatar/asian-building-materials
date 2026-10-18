import Link from "next/link";
import { projects } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { SplitHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function Projects() {
  return (
    <section id="projects" aria-label={projects.eyebrow} className="section-pad">
      <div className="wrap flex flex-col gap-12">
        <SplitHeader
          eyebrow={projects.eyebrow}
          title={projects.title}
          aside={
            <Button href={projects.cta.href} variant="secondary" arrow>
              {projects.cta.label}
            </Button>
          }
        />
        <Reveal stagger={0.08} className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {projects.items.map((p, i) => (
            <Link key={i} href={p.href} className="group flex flex-col gap-3.5 text-ink no-underline">
              <div className="overflow-hidden rounded-md">
                <Placeholder
                  label="Photo placeholder: project"
                  caption="[Project photo]"
                  className="h-[300px] transition-transform duration-500 ease-out-soft group-hover:scale-[1.03]"
                />
              </div>
              <span className="text-label font-medium text-brand-text">{p.tag}</span>
              <span className="text-heading font-medium group-hover:text-brand-text">{p.name}</span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
