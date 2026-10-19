"use client";

import { useRef, type MouseEvent } from "react";
import { ChevronDown } from "@/components/icons";
import { gsap } from "@/lib/gsap";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Collapse a row: animated when motion is allowed, instant otherwise. */
function closeItem(d: HTMLDetailsElement) {
  const b = d.querySelector<HTMLElement>("[data-faq-body]");
  if (!b || reducedMotion()) {
    d.open = false;
    return;
  }
  gsap.killTweensOf(b);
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

/** Close every other open row in the same list, so only one answer shows at a time. */
function closeOthers(d: HTMLDetailsElement) {
  d.parentElement
    ?.querySelectorAll<HTMLDetailsElement>("details[data-faq][open]")
    .forEach((other) => other !== d && closeItem(other));
}

/** Native <details> row; the answer's height is animated with GSAP when motion is allowed. */
export function FaqItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const details = useRef<HTMLDetailsElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const onClick = (e: MouseEvent<HTMLElement>) => {
    const d = details.current;
    const b = body.current;
    if (!d || !b || reducedMotion()) return; // native toggle; onToggle closes the others
    e.preventDefault();
    if (d.open) {
      closeItem(d);
      return;
    }
    closeOthers(d);
    gsap.killTweensOf(b);
    d.open = true;
    gsap.fromTo(
      b,
      { height: 0, autoAlpha: 0 },
      { height: "auto", autoAlpha: 1, duration: 0.35, ease: "power2.out", clearProps: "height" },
    );
  };

  // Reduced motion (and keyboard toggles the browser handles itself).
  const onToggle = () => {
    const d = details.current;
    if (d?.open && reducedMotion()) closeOthers(d);
  };

  return (
    <details
      ref={details}
      data-faq
      open={defaultOpen}
      onToggle={onToggle}
      className="group rounded-md bg-surface px-5 py-[18px]"
    >
      <summary onClick={onClick} className="flex items-center justify-between gap-4 text-accordion font-medium">
        {q}
        <span
          aria-hidden
          className="grid size-[26px] shrink-0 place-items-center rounded-pill bg-surface-alt text-ink transition-[transform,background-color] duration-200 group-open:rotate-180 group-open:bg-brand group-open:text-on-brand"
        >
          <ChevronDown />
        </span>
      </summary>
      <div ref={body} data-faq-body className="overflow-hidden">
        <p className="pt-2.5 text-body text-ink-muted">{a}</p>
      </div>
    </details>
  );
}
