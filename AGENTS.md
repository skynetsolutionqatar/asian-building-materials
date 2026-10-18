<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Asian Building Materials — agent guide

Marketing website for **Asian Building Materials Co. W.L.L**, a building-materials trading company in Doha, Qatar. The first deliverable is the homepage, built from **Homepage — V1 (corporate, dark sections)** in Claude Design.

## Read before working

| File | What it holds |
| --- | --- |
| `SPECS.md` | What to build: scope, every homepage section, form, acceptance criteria |
| `DESIGN.md` | How it must look: tokens, type, components, motion, section-by-section visuals |
| `ARCHITECTURE.md` | How the code is organised: folders, server/client split, animation and smooth-scroll setup |
| `PROGRESS.md` | What is done, what is next, open questions. **Update it at the end of every work session.** |

Design sources (the source of truth when these docs and the design disagree):
- Design system: https://claude.ai/artifact/68NvGhtdwrWyz2e9AoFoAc (`project/tokens.json`, `project/README.md`, `project/components/*`)
- Homepage canvas: https://claude.ai/artifact/AwgySR4MBqLuDT6X3aL9jf (`project/Main.dc.html` = V1; V2 and V3 are not in scope)

## Stack (pinned)

- Next.js **16.4.2** App Router, Turbopack, `cacheComponents: true` (see `next.config.ts`)
- React **19.3**, TypeScript 5
- Tailwind CSS **v4** (CSS-first config: tokens live in `src/app/globals.css` `@theme`, there is no `tailwind.config.*`)
- GSAP **3.15** + `@gsap/react` (`useGSAP`) + ScrollTrigger
- Lenis **1.3** (`lenis/react`) for smooth scroll, driven by the GSAP ticker
- zod 4 + Resend for the quote form Server Action

## Commands

```bash
npm run dev      # local dev (Turbopack)
npm run build    # production build — must pass before a task is called done
npm run lint     # ESLint
```

## Rules

1. **Server Components by default.** Add `"use client"` only for interactivity or animation, and keep client components small (leaf level).
2. **Never hard-code colours, radii or font sizes** that exist as tokens. Use the Tailwind utilities generated from `@theme` (`bg-surface-deep`, `text-brand-text`, `rounded-md`, `text-display-l`…). If a value is missing, add a token to `globals.css` and to `DESIGN.md`.
3. **Contrast rules are hard rules**: no white text on orange (`brand`); orange text on white uses `brand-text`; text on orange is `on-brand` (charcoal).
4. **All copy lives in `src/content/home.ts`**. Components read content; they do not contain sentences. Unknown facts stay as visible `[placeholders]` — never invent phone numbers, stats, brands or clients.
5. **GSAP only via `useGSAP`** with a `scope` ref, import `gsap` from `@/lib/gsap` (registers plugins once). Wrap motion in `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`. Never hide content with CSS waiting for JS; let GSAP set the initial state (`from`/`fromTo`).
6. **One smooth-scroll instance** (`SmoothScroll` provider in the root layout). Don't create another Lenis or call `ScrollTrigger.refresh()` in loops.
7. **Accessibility**: real `<a>`/`<button>`/`<label>`, visible focus ring (2px `brand`, 3px offset), `aria-label` on icon-only buttons, decorative SVG `aria-hidden`. Touch targets ≥ 44px.
8. **Images**: `next/image` with width/height or `fill` + `sizes`. Until photos arrive use `<Placeholder>`.
9. Voice: plain, specific, sentence case, no exclamation marks, no emoji, no superlatives without proof.
10. English only for now (no RTL work), but don't block a later Arabic version: prefer logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) where it costs nothing.

## Skills in this project

- `.claude/skills/gsap-core` — official GSAP core API skill. Recommended additions: `npx skills add https://github.com/greensock/gsap-skills --skill gsap-react` and `--skill gsap-scrolltrigger`.
