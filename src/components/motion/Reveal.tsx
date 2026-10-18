"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { enterTrigger, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Fades and lifts content in when it scrolls into view (once).
 * - mode "children" (default): direct children rise in a stagger.
 * - mode "self": the wrapper rises as one block.
 * Content stays visible without JS or with reduced motion.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  mode = "children",
  stagger = 0.1,
  y = 24,
  duration = 0.8,
  delay = 0,
  start = "top 85%",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  mode?: "children" | "self";
  stagger?: number;
  y?: number;
  duration?: number;
  delay?: number;
  start?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = mode === "self" ? el : Array.from(el.children);
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration,
          delay,
          ease: "power3.out",
          stagger: mode === "self" ? 0 : stagger,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: enterTrigger(el, start),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
