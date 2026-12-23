"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useCallback, useEffect, useRef, useState } from "react";
import { hero } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Placeholder } from "@/components/ui/Placeholder";
import { RichText } from "@/components/ui/SectionHeader";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/cn";

const SLIDE_SECONDS = 4;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const progress = useRef<gsap.core.Tween | null>(null);
  const paused = useRef(false);
  const [active, setActive] = useState(0);
  const [motionOk, setMotionOk] = useState(false);
  const count = hero.slides.length;

  // Intro sequence + scroll parallax.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        setMotionOk(true);
        const items = content.current?.querySelectorAll("[data-hero-item]") ?? [];
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(media.current, { scale: 1.08, duration: 1.6, ease: "power2.out" }, 0)
          .from(items, { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, 0.15);

        gsap.to(media.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(content.current, {
          yPercent: -10,
          autoAlpha: 0.4,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        return () => setMotionOk(false);
      });
    },
    { scope: root },
  );

  const next = useCallback(() => setActive((i) => (i + 1) % count), [count]);

  // Crossfade to the active slide and run its progress bar (autoplay only when motion is OK).
  useGSAP(
    () => {
      const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", root.current);
      const fills = gsap.utils.toArray<HTMLElement>("[data-fill]", root.current);
      slides.forEach((s, i) => {
        gsap.to(s, { autoAlpha: i === active ? 1 : 0, duration: motionOk ? 1 : 0, ease: "power2.inOut" });
      });
      progress.current?.kill();
      fills.forEach((f, i) => gsap.set(f, { scaleX: i === active && !motionOk ? 1 : 0 }));
      if (!motionOk) return;
      progress.current = gsap.to(fills[active], {
        scaleX: 1,
        duration: SLIDE_SECONDS,
        ease: "none",
        onComplete: next,
        paused: paused.current,
      });
    },
    { scope: root, dependencies: [active, motionOk], revertOnUpdate: false },
  );

  const setPaused = (value: boolean) => {
    paused.current = value;
    if (value) progress.current?.pause();
    else progress.current?.resume();
  };

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="SkyBuild"
      className="relative overflow-hidden text-on-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div ref={media} className="absolute inset-0 will-change-transform">
        {hero.slides.map((s, i) => (
          <div
            key={i}
            data-slide
            aria-hidden={i !== active}
            className={cn("absolute inset-0", i !== 0 && "invisible opacity-0")}
          >
            {"image" in s && s.image ? (
              <Image
                src={asset(s.image)}
                alt={s.label}
                fill
                priority={i === 0}
                sizes="100vw"
                quality={80}
                className="object-cover object-center"
              />
            ) : (
              <Placeholder tone="deep" label={s.label} caption={s.caption} className="h-full px-8 py-6" />
            )}
          </div>
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 bg-surface-deep/58" />
      {/* Extra shade behind the copy so text stays readable on bright photos. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-surface-deep/45 via-surface-deep/15 to-transparent"
      />

      <div
        ref={content}
        className="wrap relative flex min-h-[600px] flex-col justify-center gap-6 pt-[132px] pb-24 sm:min-h-[660px] sm:pt-[180px]"
      >
        <div data-hero-item>
          <Eyebrow tone="photo">{hero.eyebrow}</Eyebrow>
        </div>
        <h1 data-hero-item className="max-w-[700px] text-display-hero">
          <RichText value={hero.title} />
        </h1>
        <p data-hero-item className="max-w-[540px] text-lead text-on-photo">
          {hero.intro}
        </p>
        <div data-hero-item className="mt-2 flex flex-wrap gap-3">
          <Button href={hero.primary.href} variant="inverse" arrow>
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="ghost-inverse" className="gap-2">
            {hero.secondary.label}
          </Button>
        </div>
      </div>

      <div className="absolute right-5 bottom-10 flex gap-2 sm:right-8">
        {hero.slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show slide ${i + 1} of ${count}`}
            aria-current={i === active}
            className="group flex h-6 w-9 cursor-pointer items-center"
          >
            <span className="relative block h-[3px] w-full overflow-hidden bg-white/40 group-hover:bg-white/60">
              <span data-fill className="absolute inset-0 origin-left scale-x-0 bg-brand" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
