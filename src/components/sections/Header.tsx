"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { nav, contact, topBar } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ClockIcon, CloseIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { HEADER_OFFSET } from "@/components/providers/SmoothScroll";

const sectionIds = nav.links.map((l) => l.href.slice(1)).filter((id) => id !== "top");

/**
 * Transparent header over the hero (info row + glass pill nav). Once the page
 * scrolls it turns charcoal and drops the info row so it reads on any section.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("top");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // Active link = last section whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let active = "top";
      let best = -Infinity;
      for (const id of sectionIds) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) {
          best = top;
          active = id;
        }
      }
      setCurrent(active);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    lenis?.stop();
  };
  const closeMenu = () => dialogRef.current?.close();

  /** Close the drawer, resume Lenis, then scroll to the anchor. */
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (!lenis || !href.startsWith("#")) return;
    e.preventDefault();
    lenis.start();
    lenis.scrollTo(href, { offset: -HEADER_OFFSET });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 text-on-deep transition-[background-color,box-shadow] duration-300",
        scrolled ? "bg-surface-deep/95 shadow-card backdrop-blur-md" : "bg-transparent",
      )}
    >
      {/* Info row — collapses once scrolled */}
      <div
        className={cn(
          "hidden transition-[grid-template-rows,opacity] duration-300 md:grid",
          scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100",
        )}
        aria-hidden={scrolled || undefined}
        inert={scrolled || undefined}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/12 px-5 py-3 text-label text-on-deep-soft sm:px-8">
            <span className="flex flex-wrap gap-x-[22px] gap-y-1.5">
              <span className="inline-flex items-center gap-2">
                <PinIcon size={15} strokeWidth={2} className="text-brand" />
                {topBar.address}
              </span>
              <span className="inline-flex items-center gap-2">
                <ClockIcon size={15} strokeWidth={2} className="text-brand" />
                {topBar.hours}
              </span>
            </span>
            <a
              href={contact.emailHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-brand-text-inverse"
            >
              <MailIcon size={15} strokeWidth={2} className="text-brand" />
              {contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main row */}
      <div
        className={cn(
          "mx-auto flex max-w-[1320px] items-center justify-between gap-6 px-5 transition-[padding] duration-300 sm:px-8",
          scrolled ? "py-3" : "py-3.5 sm:py-[18px]",
        )}
      >
        <Link href="#top" aria-label="Asian Building Materials — home" className="block shrink-0">
          <Logo variant="white" height={46} priority className="max-sm:h-9!" />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 rounded-pill border border-white/16 bg-white/8 p-1.5 text-nav font-medium backdrop-blur-[10px] min-[1180px]:flex"
        >
          {nav.links.map((l) => {
            const active = l.href.slice(1) === current;
            return (
              <Link
                key={l.label}
                href={l.href}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-pill px-[18px] py-2 transition-colors duration-200",
                  active ? "bg-white text-ink" : "text-on-deep hover:bg-white/12",
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-[18px]">
          <a
            href={contact.phoneHref}
            className="group flex items-center gap-2.5 max-sm:hidden"
          >
            <span className="grid size-[42px] place-items-center rounded-pill border border-white/30 transition-colors group-hover:border-brand">
              <PhoneIcon size={18} strokeWidth={1.8} />
            </span>
            <span className="flex flex-col leading-[1.2] max-[1319px]:sr-only">
              <span className="text-caption leading-[1.2] text-on-deep-muted">{nav.call.label}</span>
              <span className="text-nav leading-[1.2] font-medium transition-colors group-hover:text-brand-text-inverse">
                {contact.phone}
              </span>
            </span>
          </a>
          <Button href={nav.cta.href} variant="brand" arrow className="rounded-pill! max-sm:hidden">
            {nav.cta.label}
          </Button>
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="grid size-11 place-items-center rounded-pill border border-white/30 min-[1180px]:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onClose={() => lenis?.start()}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[min(360px,100%)] max-w-none bg-surface-deep p-0 text-on-deep backdrop:bg-ink/50"
      >
        <div className="flex h-full flex-col gap-8 p-6">
          <div className="flex items-center justify-between">
            <Logo variant="white" height={36} />
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-pill border border-line-inverse"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={(e) => goTo(e, l.href)}
                className="border-b border-line-inverse py-4 text-accordion font-medium hover:text-brand"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            <Button
              href={nav.cta.href}
              variant="brand"
              size="lg"
              arrow
              className="rounded-pill!"
              onClick={(e) => goTo(e, nav.cta.href)}
            >
              {nav.cta.label}
            </Button>
            <a href={contact.phoneHref} className="text-center text-body text-on-deep-muted">
              {nav.call.label}: {contact.phone}
            </a>
            <a href={contact.emailHref} className="text-center text-body text-on-deep-muted">
              {contact.email}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
