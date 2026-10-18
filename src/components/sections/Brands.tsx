import { brands } from "@/content/home";
import { LogoTile } from "@/components/ui/LogoTile";
import { CenterHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

export function Brands() {
  return (
    <section id="brands" aria-label={brands.eyebrow} className="section-pad">
      <div className="wrap flex flex-col items-center gap-12">
        <CenterHeader eyebrow={brands.eyebrow} title={brands.title} lead={brands.lead} />
        <Reveal
          stagger={0.04}
          y={16}
          className="grid w-full grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(160px,1fr))]"
        >
          {brands.items.map((b) => (
            <LogoTile key={b.name} name={b.name} logo={b.logo} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
