"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { nav, contact } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { HEADER_OFFSET } from "@/components/providers/SmoothScroll";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
        "sticky top-0 z-40 border-b border-line-soft bg-surface transition-shadow duration-200",
        scrolled && "shadow-card",
      )}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-7 px-5 py-3.5 sm:px-8">
        <Link href="#top" aria-label="Asian Building Materials — home" className="block shrink-0">
          <Logo height={44} priority className="max-sm:h-9!" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-[26px] text-nav font-medium min-[1180px]:flex">
          {nav.links.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              aria-current={i === 0 ? "page" : undefined}
              className={cn(
                "whitespace-nowrap transition-colors hover:text-brand-text",
                i === 0 ? "text-brand-text" : "text-ink",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Button href={nav.cta.href} arrow className="max-sm:hidden">
            {nav.cta.label}
          </Button>
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="grid size-11 place-items-center rounded-sm border border-line text-ink min-[1180px]:hidden"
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
              className="grid size-11 place-items-center rounded-sm border border-line-inverse"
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
            <Button href={nav.cta.href} variant="brand" size="lg" arrow onClick={(e) => goTo(e, nav.cta.href)}>
              {nav.cta.label}
            </Button>
            <a href={contact.phoneHref} className="text-center text-body text-on-deep-muted">
              Call {contact.phone}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
