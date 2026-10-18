"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { commitments } from "@/content/home";
import { ZigZag } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

export function Commitments() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const tab = commitments.tabs[active];

  // Soft crossfade whenever the tab changes (not on first render).
  const shown = useRef(active);
  useGSAP(
    () => {
      if (shown.current === active) return;
      shown.current = active;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(panel.current!.children, {
          y: 12,
          autoAlpha: 0,
          duration: 0.4,
          ease: "power2.out",
          stagger: 0.05,
        });
      });
    },
    { scope: panel, dependencies: [active] },
  );

  const select = (i: number) => {
    const n = commitments.tabs.length;
    const next = (i + n) % n;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1),
      ArrowLeft: () => select(active - 1),
      Home: () => select(0),
      End: () => select(commitments.tabs.length - 1),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  };

  return (
    <section aria-labelledby="commitments-title" className="section-pad pt-0!">
      <div className="wrap">
        <Reveal
          mode="self"
          className="flex flex-wrap gap-4 rounded-lg bg-surface-deep p-3 text-on-deep sm:p-4"
        >
          <div className="flex flex-[1_1_420px] flex-col justify-between gap-10 px-4 pt-8 pb-4 sm:px-8 sm:pt-10 sm:pb-6">
            <div className="flex flex-col gap-[18px]">
              <span className="text-label tracking-[0.08em] text-on-deep-muted uppercase">{commitments.label}</span>
              <h2 id="commitments-title" className="text-display-m">
                <RichText value={commitments.title} />
              </h2>
              <p className="max-w-[380px] text-body text-on-deep-muted">{commitments.body}</p>
            </div>
            <div
              role="tablist"
              aria-label="Commitments"
              className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line-inverse text-body"
            >
              {commitments.tabs.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={i === active}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={onKey}
                  className={cn(
                    "-mb-px cursor-pointer border-b-2 pb-3 transition-colors duration-150",
                    i === active
                      ? "border-brand text-brand"
                      : "border-transparent text-on-deep-muted hover:text-on-deep",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={panel}
            role="tabpanel"
            id={`panel-${tab.id}`}
            aria-labelledby={`tab-${tab.id}`}
            tabIndex={0}
            className="flex flex-[1_1_380px] flex-col items-start gap-5 rounded-panel bg-brand p-6 text-on-brand sm:p-7"
          >
            <h3 className="text-heading-l font-medium">{tab.label}</h3>
            <p className="text-body text-on-brand-muted">{tab.summary}</p>
            <ZigZag className="h-[70px] w-[200px]" />
            <p className="text-body">{tab.detail}</p>
            <Button href={commitments.cta.href} arrow>
              {commitments.cta.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
