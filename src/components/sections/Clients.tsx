import { clients } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LogoTile } from "@/components/ui/LogoTile";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="section-pad">
      <div className="wrap flex flex-wrap items-center gap-x-14 gap-y-8">
        <Reveal className="flex flex-[1_1_280px] flex-col items-start gap-4">
          <Eyebrow>{clients.eyebrow}</Eyebrow>
          <h2 id="clients-title" className="text-display-m">
            <RichText value={clients.title} />
          </h2>
        </Reveal>
        <Reveal
          stagger={0.05}
          y={16}
          className="grid flex-[2_1_560px] grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]"
        >
          {clients.items.map((c, i) => (
            <LogoTile key={i} name={c} size="md" />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
