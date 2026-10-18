import { about } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { AboutTimeline } from "./AboutTimeline";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="wrap flex flex-col gap-[72px]">
        <div className="flex flex-wrap gap-x-16 gap-y-6">
          <Reveal mode="self" className="flex-[1_1_260px]">
            <Eyebrow>{about.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal className="flex min-w-0 flex-[999_1_600px] flex-col items-start gap-5">
            <h2 id="about-title" className="text-statement">
              <RichText value={about.statement} emClass="text-brand-text" />
            </h2>
            <p className="max-w-[620px] text-body text-ink-muted">{about.body}</p>
            <Button href={about.cta.href} arrow>
              {about.cta.label}
            </Button>
          </Reveal>
        </div>
        <AboutTimeline stats={about.stats} />
      </div>
    </section>
  );
}
