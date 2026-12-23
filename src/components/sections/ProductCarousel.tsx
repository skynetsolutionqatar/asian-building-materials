"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon, ChevronLeft, ChevronRight, type IconName } from "@/components/icons";
import { Placeholder } from "@/components/ui/Placeholder";
import { RoundButton } from "@/components/ui/RoundButton";
import { enterTrigger, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

type Product = {
  title: string;
  icon: IconName;
  image: { label: string; caption: string; src?: string };
  description: string;
  href: string;
};

export function ProductCarousel({ items }: { items: Product[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ atStart: true, atEnd: false, ratio: 1, progress: 0 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft >= max - 2,
      ratio: el.scrollWidth ? el.clientWidth / el.scrollWidth : 1,
      progress: max > 0 ? el.scrollLeft / max : 0,
    });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      ro.disconnect();
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.clientWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-card]", {
          y: 32,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: enterTrigger(root.current),
        });
      });
    },
    { scope: root },
  );

  const scrollable = state.ratio < 0.99;
  const barWidth = Math.max(state.ratio * 100, 20);

  return (
    <div ref={root} className="flex flex-col gap-12">
      <ul
        ref={track}
        aria-label="Core product lines"
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] sm:mx-0 sm:scroll-px-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p) => (
          <li
            key={p.title}
            data-card
            className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)]"
          >
            <Link
              href={p.href}
              className="group flex h-full flex-col gap-[18px] rounded-md bg-surface-deep-2 p-5 text-on-deep no-underline transition-colors duration-150 hover:bg-line-deep"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-heading font-medium">{p.title}</span>
                <Icon name={p.icon} className="shrink-0 text-brand" />
              </div>
              {p.image.src ? (
                <div className="relative h-[200px] overflow-hidden rounded-sm">
                  <Image
                    src={asset(p.image.src)}
                    alt={p.image.label}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 85vw"
                    className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.04]"
                  />
                </div>
              ) : (
                <Placeholder tone="deep" label={p.image.label} caption={p.image.caption} className="h-[200px] rounded-sm" />
              )}
              <p className="text-body text-on-deep-muted">{p.description}</p>
              <span className="mt-auto text-nav font-medium text-brand transition-transform duration-150 group-hover:translate-x-1">
                [ VIEW RANGE ]
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {scrollable && (
        <div className="flex items-center justify-end gap-2.5">
          <span aria-hidden className="relative flex h-[34px] w-[120px] items-center rounded-pill bg-surface-deep-2 px-3.5">
            <span className="relative block h-[3px] w-full">
              <i
                className="absolute top-0 left-0 block h-[3px] rounded-[2px] bg-brand"
                style={{
                  width: `${barWidth}%`,
                  transform: `translateX(${state.progress * ((100 - barWidth) / barWidth) * 100}%)`,
                }}
              />
            </span>
          </span>
          <RoundButton tone="deep-2" aria-label="Previous products" onClick={() => step(-1)} disabled={state.atStart}>
            <ChevronLeft />
          </RoundButton>
          <RoundButton tone="brand" aria-label="Next products" onClick={() => step(1)} disabled={state.atEnd}>
            <ChevronRight />
          </RoundButton>
        </div>
      )}
    </div>
  );
}
