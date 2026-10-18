"use client";

import { useRef, type MouseEvent } from "react";
import { ChevronDown } from "@/components/icons";
import { gsap } from "@/lib/gsap";

/** Native <details> row; the answer's height is animated with GSAP when motion is allowed. */
export function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const details = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const onToggle = (e: MouseEvent<HTMLElement>) => {
    const d = details.current;
    const b = body.current;
    if (!d || !b || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    gsap.killTweensOf(b);
    if (!d.open) {
      d.open = true;
      gsap.fromTo(
        b,
        { height: 0, autoAlpha: 0 },
        { height: "auto", autoAlpha: 1, duration: 0.35, ease: "power2.out", clearProps: "height" },
      );
    } else {
      gsap.to(b, {
        height: 0,
        autoAlpha: 0,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
          d.open = false;
          gsap.set(b, { clearProps: "all" });
        },
      });
    }
  };

  return (
    <details ref={details} open={defaultOpen} className="group rounded-md bg-surface px-5 py-[18px]">
      <summary
        onClick={onToggle}
        className="flex items-center justify-between gap-4 text-accordion font-medium"
      >
        {q}
        <span
          aria-hidden
          className="grid size-[26px] shrink-0 place-items-center rounded-pill bg-surface-alt text-ink transition-[transform,background-color] duration-200 group-open:rotate-180 group-open:bg-brand group-open:text-on-brand"
        >
          <ChevronDown />
        </span>
      </summary>
      <div ref={body} className="overflow-hidden">
        <p className="pt-2.5 text-body text-ink-muted">{a}</p>
      </div>
    </details>
  );
}
