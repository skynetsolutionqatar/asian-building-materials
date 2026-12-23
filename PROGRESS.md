# PROGRESS.md

Update this at the end of every work session: move items, add the date, note decisions.

## Status: homepage V1 built — lint + build clean; visual review in a browser next

## Decisions log

| Date | Decision |
| --- | --- |
| 2026-10-18 | Build **Homepage V1 (corporate, dark sections)** from the Claude Design canvas; V2/V3 not in scope |
| 2026-10-18 | Stack: Next.js 16.4.2 App Router, React 19.3, Tailwind v4, GSAP 3.15 + ScrollTrigger + @gsap/react, Lenis 1.3, zod 4, Resend |
| 2026-10-18 | **English only** for now; no RTL work (Arabic later) |
| 2026-10-18 | Quote form = Server Action + email via Resend |
| 2026-10-18 | Motion = calm corporate (reveals, staggers, count-up, timeline draw, subtle parallax) |
| 2026-10-18 | Kept create-next-app defaults `cacheComponents` and `partialPrefetching`; not a git repo yet |

## Done

- [x] Read design system (tokens, README, 4 components, logos) and V1 artboard (17 sections)
- [x] Plan approved
- [x] `gsap-core` skill installed in `.claude/skills/`
- [x] Scaffolded Next.js 16.4.2 (TypeScript, App Router, Tailwind v4, ESLint, `src/`, Turbopack)
- [x] Installed gsap, @gsap/react, lenis, zod, resend
- [x] Docs: AGENTS.md (+ CLAUDE.md import), DESIGN.md, ARCHITECTURE.md, SPECS.md, PROGRESS.md

### 2026-10-18 — homepage build
- [x] Tokens (Tailwind v4 `@theme`), Onest + IBM Plex Sans Arabic (footer name only) via `next/font`
- [x] Logos downloaded to `public/brand/`; `app/icon.svg` from the arch mark
- [x] UI: Button, Eyebrow, Placeholder, RoundButton/RoundChip, Logo, CategoryCard, LogoTile, SectionHeader (Split/Center/RichText), icons
- [x] Motion: SmoothScroll (Lenis on GSAP ticker), Reveal, CountUp, Parallax — all reduced-motion safe
- [x] `content/home.ts` with all V1 copy and placeholders
- [x] Sections 1–17 (TopStrip … Footer), page composition, skip link, JSON-LD, robots, sitemap
- [x] Quote form: zod schema, Server Action + Resend, field errors, pending, success, honeypot, `.env.example`
- [x] `npm run lint` clean, `npm run build` clean (homepage prerendered static), production smoke test 200

- [x] Fixed: mouse-wheel scroll did nothing (Lenis was never ticked — see ARCHITECTURE.md §5)
- [x] Hero slider uses real photos: `public/hero/hero1.jpg` (warehouse aisles), `hero2.jpg` (forklift loading cement), `hero3.jpg` (site delivery)

- [x] "Who we are" stats now show **dummy** numbers (2008, 5,000+, 120+, 3,500+) — must be replaced with real figures before launch

- [x] Core product cards use real photos from `public/product/` (cement, rebar, membrane-rolls)

- [x] "How we supply" cards use real photos from `public/supply/` (1 wholesale, 2 project, 3 import)
- [x] Centred eyebrow fix (`Eyebrow center` prop) for "What we trade" / "Brands we trade"

- [x] Brands section shows 12 **dummy, fictional** brand logos (`public/brands/*.svg`) — replace with the client's real partner logos (with permission) before launch. Real third-party logos were deliberately not used: the section claims SkyBuild trades these brands.

- [x] Synced to design system **v4** + updated V1 artboard: Creato Display stack (Onest stand-in, now incl. 700), Jaab type scale with no letter-spacing, 1200px container, 80px sections, 16px card radius, 50px buttons, new eyebrow spec, outlined accent eyebrows, white 18px footer headings

- [x] Header redesigned to the V1 "modern" header: transparent overlay on the hero with an info row (address, hours, email) and a glass pill nav, white logo, "Call sales" phone block, orange pill "Get a quote". Turns charcoal and drops the info row after scrolling; active pill follows the section in view. `TopStrip` removed (merged into `Header`). Nav now 6 links per the artboard ("Projects" dropped, "Wholesale", "Contact")

- [x] Satellite photo strip removed from "Collect or deliver" at the client's request. `public/satellite.jpg` and `delivery.image` are kept in case it comes back

- [x] Projects cards use photos from `public/projects/` (1 commercial tower, 2 houses, 3 villa compound, 4 office fit-out). Project names and materials are still placeholders

- [x] "Our customers" shows 6 **dummy, fictional** customer logos (`public/clients/*.svg`) — replace with real customer logos (with permission) before launch

- [x] Rebranded to **SkyBuild** (2026-12-23): new SVG logo (`public/brand/`), favicon, tower motif, name in all copy, metadata and JSON-LD

- [x] GitHub Pages setup (2026-12-23): `basePath` from `NEXT_PUBLIC_BASE_PATH`, `asset()` helper (`src/lib/asset.ts`) for every `public/` image, deploy workflow in `.github/workflows/deploy.yml`. Not pushed or deployed yet

## Next

- [ ] Enable Pages in the repo settings (Source: GitHub Actions), then push
- [ ] Quote form sends nothing in the static export (it only simulates success) — connect a form service or WhatsApp before launch
- [ ] Upgrade Next.js 16.4.2 to 16.5.3 or later (moderate advisories)
- [ ] Visual review in a browser vs the V1 artboard at 1440 / 1024 / 768 / 375
- [ ] Keyboard + screen-reader pass (header drawer, hero bars, tabs, FAQ, form)
- [ ] Reduced-motion pass; Lighthouse on the production build
- [ ] Swap placeholders as the client supplies content and photos

## Notes / deviations from the artboard

- Product carousel prev/next + progress pill only appear when cards overflow (mobile/tablet, or more than 3 product lines). With 3 cards on desktop there is nothing to scroll, so they are hidden.
- Header "العربية" link omitted (English-only decision).
- Header nav collapses to a drawer below 1180px (artboard wraps the nav onto a second row).
- Artboard header is absolute over the hero only; ours is fixed and turns charcoal on scroll so navigation stays readable over white sections. Info row hidden below 768px.

## Open questions for the client

- **Creato Display font files** (Regular, Medium, Bold woff2) and confirmation of the web licence — until then Onest is shown

- Real contact details, hours, founding year, stats, CR number, social links
- Brand and customer logos (permission to show them)
- Project references and photos
- Commitments copy for "To our team" and "To our suppliers"
- SVG logo master
- Sending domain for quote emails (Resend) and the sales inbox address
- Install extra GSAP skills (`gsap-react`, `gsap-scrolltrigger`)?
