"use client";

import { useRef } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { enterTrigger, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/** Desktop step-down offsets that make the stats follow the curve. */
const OFFSETS = ["lg:pt-0", "lg:pt-[52px]", "lg:pt-[78px]", "lg:pt-[84px]"];

export function AboutTimeline({ stats }: { stats: Array<{ value: string; label: string }> }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const path = root.current?.querySelector<SVGPathElement>("[data-curve]");
        const tl = gsap.timeline({
          scrollTrigger: enterTrigger(root.current, "top 80%"),
        });
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(path, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0);
        }
        tl.from("[data-dot]", { scale: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.15 }, 0.2)
          .from("[data-stem]", { autoAlpha: 0, y: 16, duration: 0.7, ease: "power3.out", stagger: 0.15 }, 0.3);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <svg
        aria-hidden
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 hidden h-[120px] w-full overflow-visible lg:block"
      >
        <path
          data-curve
          d="M0 10 C 120 40, 180 56, 250 62 S 420 86, 500 88 S 680 96, 750 94 S 920 84, 1000 76"
          fill="none"
          className="stroke-timeline"
          strokeWidth={1.2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <dl className="relative grid grid-cols-1 gap-y-8 min-[480px]:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={cn("flex flex-col pl-[7px]", OFFSETS[i])}>
            <span
              data-dot
              aria-hidden
              className="-ml-[7px] block size-3.5 rounded-pill border-4 border-brand bg-surface shadow-[0_0_0_4px_var(--color-brand-ring)]"
            />
            <div data-stem className="-mt-0.5 flex flex-col-reverse border-l border-timeline pt-10 pl-4">
              <dt className="mt-2 text-label text-ink-muted">{s.label}</dt>
              <dd className="text-stat">
                <CountUp value={s.value} />
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
