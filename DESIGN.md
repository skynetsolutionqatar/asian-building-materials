# DESIGN.md — Asian Building Materials

Built from the Claude Design system **"Asian Building Materials" v3** (https://claude.ai/artifact/68NvGhtdwrWyz2e9AoFoAc) and the canvas artboard **Homepage — V1 (corporate, dark sections)** (https://claude.ai/artifact/AwgySR4MBqLuDT6X3aL9jf → `project/Main.dc.html`). If this file and the design disagree, the design wins; fix this file. Last synced with design system **v4** (2026-10-18).

## 1. Brand in one paragraph

Asian Building Materials Co. W.L.L supplies contractors, developers, traders and homeowners across Qatar with construction, finishing and MEP materials. The site should feel like a **dependable corporate supplier: calm, clear, confident**, carried by the logo's two colours, **orange #F37F39** and **charcoal #231F20**. Layout language follows the client's reference, jaabservices.com: full-width feature sections with darker cards on them, a grey card grid for categories, outlined pill labels with a dot, small rounded buttons with an arrow, a statement-style about block with a stats timeline, rounded FAQ rows on a tinted band, and a dark footer with a large tagline.

## 2. Voice

- Plain and specific; numbers over adjectives: "Same-day delivery inside Doha", not "lightning-fast service".
- Sentence case everywhere (headlines, buttons, nav). Never all caps, except the small "[ VIEW RANGE ]" / "Our commitments" labels V1 uses as tracked micro-labels.
- Name real things: categories, Qatar areas (Industrial Area, Lusail, Al Wakrah, Al Khor, Mesaieed, Ras Laffan), standards (QCS 2014).
- Buttons: verb first ("Get a price quote", "Browse products", "Talk to sales"). Never "Click here".
- No superlatives without proof, no exclamation marks, no emoji.

## 3. Colour tokens (light theme — the only theme we ship)

| Token | Hex | Tailwind | Use |
| --- | --- | --- | --- |
| `surface` | #FFFFFF | `bg-surface` | Page background |
| `surface-alt` | #F6F5F4 | `bg-surface-alt` | Warm-grey cards, Why-us band |
| `surface-tint` | #FDF3EA | `bg-surface-tint` | FAQ band, icon chips, tint eyebrows |
| `surface-brand` | #F37F39 | `bg-surface-brand` | Orange section fill (one band per page) + CTA tiles. Text on it is charcoal |
| `surface-deep` | #231F20 | `bg-surface-deep` | Charcoal: feature sections, panels, footer, scrolled header |
| `surface-deep-2` | #2E2A2B | `bg-surface-deep-2` | Cards on charcoal or on orange; form fields on charcoal |
| `line` | #EBE8E6 | `border-line` | Hairlines on light (V1 cards also use #EFECE9 → `line-soft`) |
| `line-inverse` | #433D3E | `border-line-inverse` | Hairlines, tab rules, field borders on charcoal |
| `ink` | #231F20 | `text-ink` | Headlines and body on light |
| `ink-muted` | #5E6064 | `text-ink-muted` | Secondary text (6.3:1 on white) |
| `brand` | #F37F39 | `bg-brand` / `text-brand` | Fills, icons, dots, rules, highlights **on charcoal** (5.8:1). Never small text on white |
| `brand-text` | #B8520E | `text-brand-text` | Orange text on white/tint: links, active nav, tags (4.9:1) |
| `brand-strong` | #D96A26 | `bg-brand-strong` | Hover/pressed orange fill |
| `action` | #231F20 | `bg-action` | Primary button fill |
| `on-action` | #FFFFFF | `text-on-action` | Label on action |
| `on-brand` | #231F20 | `text-on-brand` | Text/icons on orange (6:1) |
| `on-brand-muted` | #4A3426 | `text-on-brand-muted` | Secondary text on orange (5.3:1) |
| `on-deep` | #FFFFFF | `text-on-deep` | Primary text on charcoal |
| `on-deep-muted` | #B9B4B1 | `text-on-deep-muted` | Secondary text on charcoal (8:1) |
| `on-deep-soft` | #D9D4D1 | `text-on-deep-soft` | Header info row text over the hero photo |
| `on-deep-subtle` | #8F8A87 | `text-on-deep-subtle` | Footer column heads, placeholders, legal line (V1 extra) |
| `line-deep` | #3A3536 | `border-line-deep` | Footer dividers (V1 extra) |
| `brand-ring` | #FDE3CF | — | Halo around timeline dots (V1 extra) |
| `brand-text-hover` | #8F3F0A | — | Link hover on light (V1 extra) |
| `brand-text-inverse` | #F9A774 | — | Link hover on charcoal (V1 extra) |
| `timeline-line` | #DCD7D3 | — | Stats timeline curve and stems (V1 extra) |
| `placeholder` | #E7E3E0 / #3A3536 | — | Image placeholder grounds (light / dark) |

"V1 extra" values appear in the homepage artboard but not in the design-system tokens; they are added as tokens here so no hex is ever inline in components.

**Contrast rules (hard):**
1. White text is never placed on orange.
2. Orange text on white or tint uses `brand-text`, not `brand`.
3. On orange fills, text is `on-brand`; secondary text `on-brand-muted`.
4. Hero photos always sit under a `rgba(35,31,32,0.58)` charcoal overlay so white headlines pass 4.5:1.
5. Full-colour logo only on white/light grounds; white logo only on charcoal or dark photos; never either on orange.

## 4. Typography (design system v4)

One family: **Creato Display** (Lafontype), the jaabservices.com face, in Regular 400, Medium 500 and Bold 700 (600 only for footer headings). **The font files have not been supplied yet**, so the stack is `"Creato Display", Onest, system-ui, …` and Onest (400/500/600/700 via `next/font/google`) renders today — exactly as in Claude Design. When the client provides Creato Display woff2 files, load them with `next/font/local` and point `--font-creato` at them.

**No letter-spacing anywhere** (Jaab sets all text at normal tracking). The only uppercase is micro labels ("Our commitments") and the card text link "[ VIEW RANGE ]".

| Token (`text-*`) | Size / line-height | Weight | Use |
| --- | --- | --- | --- |
| `display-hero` | clamp(38px, 4.4vw, 54px) / 1.13 | 700 | Hero H1 |
| `statement` | clamp(30px, 3.6vw, 50px) / 1.27 | 400 | About statement |
| `display-l` | clamp(34px, 4vw, 48px) / 1.15 | 500 | Section headlines |
| `display-m` | clamp(32px, 3.6vw, 46px) / 1.15 | 500 | Panel headlines: commitments, quote, clients, CTA, footer tagline |
| `stat` | 55px / 1.2 | 500 | Timeline numbers |
| `heading-l` | 32px / 1.2 | 500 | Commitments tab-panel title |
| `heading` | 24px / 1.2 | 500 | Product-card titles, project names, quote success title |
| `index` | 24px / 1.62 | 500 | Supply-card numbers "01" |
| `title` | 20px / 1.62 | 500 | Catalogue, supply, delivery and why-us card titles |
| `lead` | 18px / 1.62 | 400 | Hero intro |
| `accordion` | 18px / 1.2 | 500 (600 footer) | FAQ questions, footer column headings, mobile menu links |
| `nav` | 16px / 1.5 | 500 | Nav, buttons, eyebrow pills, "[ VIEW RANGE ]" |
| `body` | 16px / 1.62 | 400 | All paragraphs, section intros, card text, top strip, footer |
| `ui` | 15px / 1.62 | 400 | Why-us lead, quote contact rows, form fields |
| `label` | 14px / 20px | 400–500 | Stat labels, project tags, "Our commitments" (0.08em, uppercase) |
| `caption` | 13px / 20px | 400 | Form labels, form hint, legal line |
| `micro` | 12px / 16px | 400 | Placeholder captions only |

Body text stays `ink-muted` #5E6064 (Jaab's #868686 fails contrast on white).

## 5. Space, shape, elevation

- **Container**: max-width **1200px**, side padding 32px (20px below 640px). Header container 1320px.
- **Section padding**: **80px** top/bottom (72px below 640px). Orange band and charcoal delivery section use 96px; quote section bottom 104px; CTA 72px.
- **Spacing scale**: 4, 8, 12, 16, 24, 32, 48, 56, 64, 72, 80, 96. Card grids 16px, logo grids 12px.
- **Radius**: `sm` 8px (buttons, inputs, images inside cards), `md` **16px** (cards, FAQ rows, logo tiles, why-us chips, project images), `lg` 20px (big panels), `panel` 14px (orange tab panel), `eyebrow` 61px, `pill` 999px.
- **Shadow**: `shadow-card` = `0 10px 30px rgba(35,31,32,0.08)` — on hover only.
- **Diagonal cut**: supply-card images use `clip-path: polygon(0 0, 100% 0, 100% 72%, 72% 100%, 0 100%)`.
- **Grids**: `repeat(auto-fit, minmax(Npx, 1fr))` — products/catalogue 270px, supply cards 220px, projects 260px, why-us 230px, delivery 240px, timeline 200px, brands 160px, clients 150px, form 210px.

## 6. Iconography and motifs

- Line icons, 1.5–1.6px stroke, round caps/joins, 22–34px. Orange (`brand`) on charcoal and in grey cards; `brand-text` inside tint chips. No filled icons, no emoji. The exact SVG paths from V1 live in `src/components/icons.tsx`.
- **Arrow** (buttons): 16px, path `M3 13L13 3M6 3h7v7`, stroke 1.75, square caps.
- **Arch motif** (from the logo mark): `M20 240 V100 A80 80 0 0 1 180 100 V240` + five vertical bars. Used large and faded: orange at 8% opacity on charcoal (products), white at 35% on orange (CTA card).
- **Orange band circles**: two 640px circles, white fill 10–12%, 1px white border 45–50%, bleeding off the left edge.
- **Zig-zag pattern**: three rows of 12px chevrons, 2px charcoal stroke, in the orange commitments panel.

## 7. Components

| Component | Spec |
| --- | --- |
| **Button** | Inline-flex, gap 10px, 16/24 medium (`nav`), radius `sm`, 1px border. `md` **50px** high, 12px 24px padding; `lg` 52px, 28px padding (quote submit). `primary`: charcoal → hover orange with charcoal label. `secondary`: white, `line` border → hover orange border + `brand-text` label. `inverse`: white with charcoal label → hover orange. `ghost-inverse` (V1 hero/secondary on photos): transparent, 1px `rgba(255,255,255,.6)` border, white label, 24px padding. `brand` (V1 quote submit, footer): orange fill, charcoal label. Optional trailing arrow. Focus: 2px `brand` outline, 3px offset. Renders `next/link` when `href` is set. |
| **Eyebrow** | 30px pill, 1px border, 61px radius, 2px 16px padding, 16/24 medium label, **10px** orange dot, gap 10px. `default`: ink border/text. `inverse`: `on-deep` text, `on-deep-muted` border. `photo`: white/60 border. `accent` (centred sections): `brand-text` border and label. `on-brand` (orange band): charcoal border, charcoal dot. |
| **StatTile (timeline)** | 14px dot (white, 4px orange border, 4px `brand-ring` halo) on a curved hairline; stem 1px `timeline-line`; number `stat` style; label 14px `ink-muted`. Columns step down 0 / 52 / 78 / 84px to follow the curve (flat on mobile). |
| **CategoryCard (grey)** | `surface-alt`, 1px `line-soft`, radius `md`, padding 24px, 34px orange line icon, title 18px/500 (10px extra top margin), description 14px/22px `ink-muted`. Hover: white, orange border, `shadow-card`. Whole card is a link. |
| **ProductCard (dark)** | `surface-deep-2`, radius `md`, padding 20px, gap 18px: title 19px/500 + 22px orange icon; 200px image radius 8px; description 14px `on-deep-muted`; "[ VIEW RANGE ]" 12px tracked orange. |
| **SupplyCard (charcoal on orange)** | `surface-deep`, radius `md`, padding 14px 14px 16px: title 17px + orange index "01" 20px; 170px image with diagonal cut; 13px muted text + 40px orange round arrow button. |
| **RoundButton** | 40px circle, centred 14px icon. Variants: `deep-2` (white icon), `brand` (charcoal icon). |
| **FeatureColumn (delivery)** | 2px left border (first `brand`, others `line-inverse`), padding-left 20px, 34px icon, 18px title, 14px muted text. |
| **WhyCard** | White, radius `md`, padding 24px, 48px `surface-tint` chip (radius 12) with 24px `brand-text` icon, 18px title, 14px muted text. |
| **LogoTile** | 1px `line-soft` border, radius `md`, 96px (brands) / 80px (clients) high, centred logo (placeholder text 12px `ink-muted`). |
| **FaqItem** | `<details>` white, radius `md`, padding 18px 20px; summary 16px/500 with a 26px round chevron chip (open: orange, closed: `surface-alt`) that rotates 180° when open; answer 14px/22px `ink-muted`, 10px top margin. |
| **Field (on charcoal)** | 48px high, padding 0 14px, 1px `line-inverse` border, radius `sm`, `surface-deep-2` fill, white 15px text, placeholder `on-deep-subtle`; label 13px `on-deep-muted` above with 6px gap. Focus: 2px orange outline, 1px offset. |
| **Placeholder** | Striped stand-in for photos: `placeholder` ground + 135° 1px stripes every 14px (5% ink or white), caption 12px bottom-left. Light and dark variants. `role="img"` with an `aria-label` describing the intended photo. |

## 8. Homepage V1 — section by section

| # | Section | Ground | Layout |
| --- | --- | --- | --- |
| 1 | Header info row | Transparent over the hero, bottom 1px `white/12` | 1320px container, 12px vertical padding, 14px `on-deep-soft`; pin + clock icons (15px, `brand`, stroke 2) with address and hours left, mail icon + email right. Hidden below 768px; collapses (grid rows 1fr → 0fr) once scrolled |
| 2 | Header | Fixed, transparent over the hero → `surface-deep/95` + blur + `shadow-card` once scrolled | White logo 46px · glass pill nav (`white/8` fill, `white/16` border, 10px blur, 6px padding; links 8px 18px pill, active = white pill with `ink` text, hover `white/12`) · "Call sales" block: 42px outlined round phone icon + 13px muted label over 16px/500 number (label hidden below 1320px) · `brand` pill "Get a quote" with arrow. "العربية" link hidden for now. Below 1180px: nav collapses to a round menu button + drawer |
| 3 | Hero | Photo + 58% charcoal overlay, white text | min-height 620px, padding 140px top / 96px bottom; inverse eyebrow "Building materials trading · Doha, Qatar"; H1 with the second clause in `brand`; intro 17px `#E9E5E2` max 540px; inverse button + ghost-inverse button; 3 slide bars (36×3px, active orange) bottom-right |
| 4 | Who we are | White | Two columns: eyebrow (flex 1, min 260px) / statement + 14px paragraph + primary button (flex 999, min 600px). Then the stats timeline (curve + 4 stats), 72px below |
| 5 | Core product lines | `surface-deep` + faded arch top-right | Split header (eyebrow + H2 left, 14px muted paragraph right, 380px) · 3 ProductCards · right-aligned progress pill (120×34, orange 40px bar) + prev (deep-2) / next (orange) round buttons |
| 6 | What we trade | White | Centred: tint eyebrow, H2, lead (max 560px) · 9 CategoryCards (3×3) · secondary button "Download product catalogue (PDF)" |
| 7 | How we supply | `surface-brand` + 2 circles | 96px padding; left column (min 320px): on-brand eyebrow, H2, `on-brand-muted` text, primary button; right (flex 2, min 640px): 3 SupplyCards, gap 14px |
| 8 | Brands we trade | White | Centred tint eyebrow + H2 + lead · 12 LogoTiles (96px) |
| 9 | Our commitments | White, panel `surface-deep` radius `lg` padding 16px | Left: micro label, H2 "Our **pledge** as your trading partner", muted text, tablist (16px, active orange with 2px underline, rule `line-inverse`). Right: orange tab panel radius 14px padding 28px: H3 24px, muted text, zig-zag, body, primary "Learn more". Section has no top padding |
| 10 | Collect or deliver | `surface-deep` | Split header with "Qatar" in orange · 3 FeatureColumns · (satellite image strip removed for now) |
| 11 | Projects supplied | White | Split header: eyebrow + H2 / secondary "View all projects" · 4 project cards: 300px image radius `md`, 12px `brand-text` tag, 19px name |
| 12 | Why buy from us | `surface-alt` | Left (min 360px): eyebrow, H2, lead 15px, primary "Open a trade account"; right (flex 1.4): 4 WhyCards 2×2 |
| 13 | Our customers | White | Left: eyebrow + H2 (28–36px); right (flex 2): 6 client LogoTiles (80px) |
| 14 | Request a price quote | White, panel `surface-deep` radius `lg` padding 48px | Left: inverse eyebrow, H2 with "the best price." in orange, muted text, 4 contact rows (40px deep-2 round chip + orange icon). Right: form grid (2 cols ≥ 210px), textarea full row, footer row with hint + orange 52px "Get my quote" button. Section bottom padding 104px |
| 15 | FAQs | `surface-tint` | Left: eyebrow, H2, 14px lead, primary "Contact sales"; right (flex 1.4): 5 FaqItems, gap 12px, first open |
| 16 | CTA card | White, 72px padding; card `surface-brand` radius `lg` padding 48px | H2 (28–38px) left, text + primary "Request a quote" right; white arch motif 35% centre-top |
| 17 | Footer | `surface-deep`, 14px `on-deep-muted` | 72px top: tagline H2 "Trusted building materials / **trading in Qatar**" + inverse "View products" + brand "Contact sales →", divider `line-deep` · 4 columns: white logo 56px + blurb + Arabic name, Company, Products, Contact info (heads `on-deep-subtle`) · legal row 13px with socials |

## 9. Motion (calm corporate)

Principle: motion confirms structure; it never decorates. Everything respects `prefers-reduced-motion` (then: no Lenis, no GSAP, all content static and visible).

| Where | What | Timing |
| --- | --- | --- |
| Global | Lenis smooth scroll, `lerp 0.1`, anchors scroll with header offset | — |
| Section headers | Eyebrow → headline → paragraph fade + rise (y 24 → 0) | 0.8s `power3.out`, stagger 0.1, start `top 85%`, once |
| Card grids | Cards fade + rise | 0.7s `power3.out`, stagger 0.08 |
| Hero | Load sequence: eyebrow, H1, intro, buttons; background scales 1.08 → 1 | 0.9s, stagger 0.12; bg 1.6s `power2.out` |
| Hero slider | Crossfade between slides, active bar fills orange left → right over the interval | 4s per slide, 1s fade; pause on hover/focus |
| Hero on scroll | Content drifts up (yPercent -10) and fades slightly; bg parallax yPercent 12 | scrub |
| About timeline | Curve draws (stroke-dashoffset), dots scale in, numbers count up (only real numbers) | 1.4s `power2.inOut`, dots stagger 0.15 |
| Arch / circles | Slow parallax (yPercent ±10–15) | scrub |
| Header | Turns charcoal, gains `shadow-card` and drops the info row once scrolled 40px | 0.3s CSS |
| Commitments tabs | Panel content crossfade + 12px rise | 0.4s `power2.out` |
| FAQ | Answer height + opacity tween on toggle; chevron rotates (CSS) | 0.35s `power2.out` |
| Hovers | CSS only: 150ms colour/border/shadow; round arrow buttons nudge 2px | 150ms |

## 10. Photography (to brief the client)

Real Qatar sites, the ABM yard and fleet: daylight, high contrast, people in PPE. Needed for V1: 3 hero slides (warehouse, forklift loading, delivery), 3 product lines (cement bags, rebar/steel, membranes/chemicals), 3 supply modes (pallets on trailer, site delivery, containers at Hamad Port), satellite night view of Qatar, 4 project photos, 12 brand logos, 6 customer logos.

## 11. Known gaps in the design source

- The design system's Button / CategoryCard / Eyebrow READMEs still mention "navy" and "blue" from an earlier version; the v3 tokens (orange + charcoal) are correct and are what we use.
- Logos are raster only (384×78 PNG). Ask the client for the SVG master.
- V1 hard-codes several colours not in the token set; they are listed as "V1 extra" above.
