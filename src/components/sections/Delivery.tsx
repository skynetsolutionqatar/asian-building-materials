import { delivery } from "@/content/home";
import { Icon } from "@/components/icons";
import { Placeholder } from "@/components/ui/Placeholder";
import { SplitHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function Delivery() {
  return (
    <section aria-label={delivery.eyebrow} className="overflow-hidden bg-surface-deep text-on-deep">
      <div className="wrap flex flex-col gap-14 pt-[72px] pb-12 sm:pt-24">
        <SplitHeader
          eyebrow={delivery.eyebrow}
          tone="inverse"
          title={delivery.title}
          aside={<p className="flex-[0_1_380px] text-body text-on-deep-muted">{delivery.aside}</p>}
        />
        <Reveal className="grid grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-8">
          {delivery.items.map((f, i) => (
            <div
              key={f.title}
              className={cn(
                "flex flex-col gap-2.5 border-l-2 pl-5",
                i === 0 ? "border-brand" : "border-line-inverse",
              )}
            >
              <Icon name={f.icon} className="text-brand" />
              <span className="text-title font-medium">{f.title}</span>
              <span className="text-body text-on-deep-muted">{f.description}</span>
            </div>
          ))}
        </Reveal>
      </div>
      <Reveal mode="self" y={0}>
        <Placeholder
          tone="deep"
          center
          label={delivery.image.label}
          caption={delivery.image.caption}
          className="h-[240px] border-t border-line-inverse sm:h-[360px]"
        />
      </Reveal>
    </section>
  );
}
