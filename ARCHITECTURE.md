# ARCHITECTURE.md

How the Asian Building Materials site is put together. What to build is in `SPECS.md`; how it looks is in `DESIGN.md`.

## 1. Stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js 16.4.2, App Router | Turbopack (dev + build). `cacheComponents: true` and `partialPrefetching: true` are on in `next.config.ts` (create-next-app defaults) |
| UI | React 19.3, TypeScript 5 (strict) | Server Components by default |
| Styling | Tailwind CSS v4 | CSS-first: `@import "tailwindcss"` + `@theme` in `src/app/globals.css`; Turbopack loader `@tailwindcss/turbopack` (configured in `next.config.ts`). No `tailwind.config.*`, no PostCSS file |
| Font | `next/font/google` → Onest 400/500/600 | Exposed as `--font-onest`, mapped to `--font-sans` in `@theme` |
| Animation | GSAP 3.15 + ScrollTrigger + `@gsap/react` 2.1 | All GSAP plugins are free; only ScrollTrigger is registered for V1 |
| Smooth scroll | Lenis 1.3 (`lenis/react`) | One root instance, driven by the GSAP ticker |
| Forms | Server Action + zod 4 + Resend 6 | `useActionState` on the client |

## 2. Folder layout

```
01/
├─ AGENTS.md  CLAUDE.md  SPECS.md  DESIGN.md  ARCHITECTURE.md  PROGRESS.md
├─ next.config.ts          Turbopack + Tailwind loader, cacheComponents
├─ public/
│  └─ brand/               abm-logo.png, abm-logo-white.png (from the design system)
└─ src/
   ├─ app/
   │  ├─ layout.tsx        <html>, Onest font, metadata, <SmoothScroll>
   │  ├─ page.tsx          Homepage: composes the 17 sections (Server Component)
   │  ├─ globals.css       Tailwind import, @theme tokens, base + utility layers
   │  ├─ actions/quote.ts  "use server" — submitQuote(prevState, formData)
   │  ├─ icon.svg          favicon from the logo's arch mark
   │  ├─ robots.ts  sitemap.ts
   ├─ components/
   │  ├─ providers/SmoothScroll.tsx   "use client" — Lenis + GSAP ticker + ScrollTrigger sync
   │  ├─ motion/
   │  │  ├─ Reveal.tsx       "use client" — fade/rise on scroll; `stagger` for children
   │  │  ├─ CountUp.tsx      "use client" — numeric stats
   │  │  └─ Parallax.tsx     "use client" — scrubbed yPercent for motifs
   │  ├─ ui/                 Button, Eyebrow, Placeholder, RoundButton/RoundChip, Logo,
   │  │                      CategoryCard, LogoTile, SectionHeader (Split/Center/RichText)
   │  ├─ icons.tsx           line icons copied from the V1 artboard
   │  └─ sections/           Header (client: info row + pill nav, <dialog> drawer), Hero (client), About,
   │                         AboutTimeline (client), CoreProducts (+ ProductCarousel client),
   │                         Catalogue, HowWeSupply, Brands, Commitments (client tabs),
   │                         Delivery, Projects, WhyUs, Clients, Quote (+ QuoteForm client),
   │                         Faq (+ FaqItem client), CtaCard, Footer
   ├─ content/home.ts        All copy and lists, typed; `[placeholders]` for unknown facts
   └─ lib/
      ├─ gsap.ts             "use client" — registers ScrollTrigger + useGSAP, exports gsap/ScrollTrigger/useGSAP
      ├─ cn.ts               className join helper
      └─ quote-schema.ts     zod schema shared by action and form
```

## 3. Rendering model

- `page.tsx` and every section are **Server Components**: they render static HTML from `content/home.ts`. Nothing on the homepage reads request data, so the whole page prerenders into the static shell under `cacheComponents`.
- **Client islands** (smallest possible): `SmoothScroll`, `Reveal`, `CountUp`, `Parallax`, `Header`, `Hero` (slider), `AboutTimeline`, `ProductCarousel`, `Commitments`, `FaqItem`, `QuoteForm`. Server sections pass them plain serialisable props (strings, arrays) or server-rendered `children`.
- `Reveal` wraps server-rendered children: `<Reveal><SectionHeader … /></Reveal>` keeps markup on the server and adds only a `div` ref on the client.

## 4. Styling system

- Tokens from `DESIGN.md` §3–5 are declared once in `globals.css`:
  ```css
  @import "tailwindcss";
  @theme {
    --color-surface: #ffffff;  --color-surface-deep: #231f20;  --color-brand: #f37f39;  /* … */
    --font-sans: var(--font-onest), system-ui, -apple-system, "Segoe UI", sans-serif;
    --radius-sm: 8px; --radius-md: 12px; --radius-lg: 20px;
    --shadow-card: 0 10px 30px rgb(35 31 32 / 0.08);
    --text-display-l: clamp(32px, 4vw, 46px); --text-display-l--line-height: 1.12; --text-display-l--letter-spacing: -0.015em;
    /* … */
  }
  ```
  This generates `bg-surface-deep`, `text-brand-text`, `rounded-md`, `shadow-card`, `text-display-l`, etc.
- `@layer components` holds the few repeated patterns that are awkward as utilities: `.container-abm`, `.section-pad`, `.ph` / `.ph-dark` (placeholder stripes), `.clip-diagonal`, focus ring.
- No `dark:` variants — the site ships one (light) theme with charcoal sections.

## 5. Smooth scroll + GSAP wiring

`src/components/providers/SmoothScroll.tsx` (client), mounted once in `layout.tsx` around `{children}`:

```tsx
"use client";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";

function ScrollTriggerSync() {          // rendered inside <ReactLenis>
  useLenis(ScrollTrigger.update);
  return null;
}

export function SmoothScroll({ children }) {
  const lenisRef = useRef<LenisRef>(null);
  useEffect(() => {
    // ReactLenis creates its instance in its own effect AFTER this one runs,
    // so read the ref on every frame. Reading it once here gets `undefined`,
    // Lenis is never ticked, and the mouse wheel stops scrolling the page.
    const tick = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, []);
  return (
    <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, anchors: { offset: -88 } }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}
```

- Reduced motion: the provider checks `matchMedia("(prefers-reduced-motion: reduce)")` and renders children without Lenis.
- Anchor links (`#about`, `#quote` …) are smoothed by Lenis `anchors` with the sticky-header offset; `scroll-margin-top` on sections is the no-JS fallback.
- `src/lib/gsap.ts` registers `ScrollTrigger` and `useGSAP` once and re-exports them; components never import from `gsap` directly.

## 6. Animation pattern

Every animated component follows the same shape:

```tsx
"use client";
const ref = useRef<HTMLDivElement>(null);
useGSAP(() => {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(ref.current!.children, {
      y: 24, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08,
      scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
    });
  });
}, { scope: ref });
```

- Always build entrance triggers with `enterTrigger(el, start)` from `@/lib/gsap`, never `{ trigger, start, once }` by hand: it skips ScrollTrigger for elements already on screen at load, so content near the fold animates in immediately instead of staying hidden until the user scrolls.
- `useGSAP` reverts tweens and ScrollTriggers on unmount (no manual cleanup).
- Content is visible in the HTML; GSAP's `from()` sets the hidden start state only after hydration, so no-JS and reduced-motion users see everything.
- Event-driven animations: the hero slider and tabs re-run `useGSAP` on state change; the FAQ tweens from a plain click handler (React's ref lint rule rejects `contextSafe` wrappers created during render).
- Only `transform` and `opacity` (and `strokeDashoffset` for the timeline) are animated.

## 7. Quote form flow

```
QuoteForm (client)  ──useActionState(submitQuote)──▶  app/actions/quote.ts ("use server")
   native required/type checks                         1. honeypot check (field "website")
   pending state via useFormStatus                     2. quoteSchema.safeParse(formData)
   field errors / success message ◀── QuoteState ──    3. Resend.emails.send(...) to QUOTE_TO_EMAIL
                                                       4. return { status, fieldErrors?, message }
```

- `QuoteState = { status: "idle" | "error" | "success"; message?: string; fieldErrors?: Partial<Record<Field, string[]>> }`.
- Env vars (server-only): `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`. Documented in `.env.example`. Without `RESEND_API_KEY` in development, the action logs the payload and returns success.
- The form works without JS (progressive enhancement via `<form action={formAction}>`).

## 8. Content model

`src/content/home.ts` exports one typed object per section (`topBar`, `nav`, `hero`, `about`, `stats`, `coreProducts`, `catalogue`, `supply`, `brands`, `commitments`, `delivery`, `projects`, `whyUs`, `clients`, `quote`, `faqs`, `cta`, `footer`). Icons are referenced by name (`icon: "blocks"`) and resolved in `icons.tsx`. This keeps a later move to a CMS or to an Arabic dictionary to a data change.

## 9. Images

- Logos: `next/image` from `public/brand/` with explicit width/height (384×78 source).
- Photos: `Placeholder` component until assets arrive; then `next/image` with `fill` + `sizes`, hero slide 1 `priority`.

## 10. Quality gates

- `npm run lint` and `npm run build` clean.
- Lighthouse (production build): performance ≥ 90, accessibility ≥ 95, best practices ≥ 95, SEO ≥ 95.
- No layout shift from fonts (next/font) or images (fixed sizes).
