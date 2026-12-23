import { coreProducts } from "@/content/home";
import { TowerMotif } from "@/components/icons";
import { SplitHeader } from "@/components/ui/SectionHeader";
import { Parallax } from "@/components/motion/Parallax";
import { ProductCarousel } from "./ProductCarousel";

export function CoreProducts() {
  return (
    <section id="products" className="section-pad relative overflow-hidden bg-surface-deep text-on-deep">
      <Parallax amount={20} className="pointer-events-none absolute -top-10 -right-[60px] w-[420px] opacity-[0.08]">
        <TowerMotif className="h-[504px] w-[420px] text-brand" />
      </Parallax>
      <div className="wrap relative flex flex-col gap-12">
        <SplitHeader
          eyebrow={coreProducts.eyebrow}
          tone="inverse"
          title={coreProducts.title}
          aside={<p className="flex-[0_1_380px] text-body text-on-deep-muted">{coreProducts.aside}</p>}
        />
        <ProductCarousel items={coreProducts.items} />
      </div>
    </section>
  );
}
