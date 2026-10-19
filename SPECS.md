# SPECS.md — Homepage V1

## 1. Goal

A fast, accessible, production-ready homepage for Asian Building Materials Co. W.L.L that turns visiting contractors, traders, developers and homeowners into **quote requests** (form, phone, WhatsApp). It reproduces **Homepage — V1 (corporate, dark sections)** from Claude Design, with calm GSAP motion and Lenis smooth scroll.

## 2. Scope

**In scope**
- One route: `/` (homepage), 17 sections listed below.
- Responsive from 360px to 1440px+ (design artboard width 1440px, container 1180px).
- Quote form with server-side validation and email to sales (Resend).
- Smooth scroll, scroll reveals, hero slider, product carousel, commitments tabs, FAQ accordion.
- SEO basics: title, description, Open Graph, favicon, `robots.txt`, `sitemap.xml`, `LocalBusiness` JSON-LD.

**Out of scope (for now)**
- Arabic / RTL version (the "العربية" header link is hidden until it exists).
- Inner pages (About, Products, Brands, Projects, Contact) — nav links point to homepage anchors.
- CMS, product catalogue, e-commerce, accounts.
- Homepage V2 and V3 from the canvas.

## 3. Audience and primary actions

| Audience | Wants | Primary action |
| --- | --- | --- |
| Contractors / project buyers | Price, stock, delivery to site, credit | Request a price quote (form) |
| Traders / resellers | Wholesale pricing, brands | Talk to sales / trade account |
| Developers / consultants | Genuine certified products, data sheets | Download catalogue, contact |
| Homeowners | Small quantities, showroom | Visit / call / WhatsApp |

## 4. Sections and requirements

IDs are anchor targets for the nav.

| # | Section (id) | Requirements |
| --- | --- | --- |
| 1 | Header info row | Part of the header, over the hero: address + opening hours left, `mailto:` email right. Hidden below 768px and once the page scrolls |
| 2 | Header | Fixed, transparent over the hero; turns charcoal with a shadow after scrolling. Logo links to `#top`; pill nav: Home, About us (`#about`), Products (`#products`), Brands (`#brands`), Wholesale (`#supply`), Contact (`#contact`), active pill follows the section in view; "Call sales" `tel:` link; CTA "Get a quote" → `#quote`. Below 1180px a menu button opens an accessible drawer (focus trap, Esc closes, body scroll locked via Lenis `stop()`) |
| 3 | Hero | 3 slides, crossfade every 4s, pause on hover/focus and when the tab is hidden; bars are buttons (`aria-label="Show slide n"`, `aria-current`); CTAs "Browse products" → `#products`, "Request a price list" → `#quote`. One `<h1>` on the page |
| 4 | Who we are (`about`) | Statement + paragraph + "Read our profile" (href placeholder `#`); 4 stats on the curved timeline |
| 5 | Core product lines (`products`) | 3 product cards (Cement & Concrete, Steel & Metal, Waterproofing & Chemicals); horizontal scroll-snap track; prev/next buttons scroll one card and disable at the ends; progress pill reflects position. Ready for more than 3 cards |
| 6 | What we trade | 9 category cards (Blocks, Tiles, Paints, Gypsum, Plumbing, Electrical, Hardware, Insulation, Safety); "Download product catalogue (PDF)" (href placeholder) |
| 7 | How we supply (`supply`) | 3 supply cards: Wholesale & bulk, Project supply, Import on request; "Talk to sales" → `#quote` |
| 8 | Brands we trade (`brands`) | 12 logo tiles (placeholders) |
| 9 | Our commitments | WAI-ARIA tabs (arrow keys, Home/End, roving tabindex): To our customers / To our team / To our suppliers, each with heading + 2 paragraphs; "Learn more" → `#contact`. Copy for "team" and "suppliers" is `[placeholder]` until the client supplies it |
| 10 | Collect or deliver | 3 features (Showroom & warehouse, Delivery to site, Nationwide coverage); wide image |
| 11 | Projects supplied (`projects`) | 4 project cards (type · area · materials, name); "View all projects" |
| 12 | Why buy from us | 4 reasons; "Open a trade account" → `#quote` |
| 13 | Our customers (`clients`) | 6 logo tiles |
| 14 | Request a price quote (`quote`, contact block `contact`) | Contact rows (phone, WhatsApp `https://wa.me/…`, email, address). Form — see §5 |
| 15 | FAQs | 5 questions, native `<details>`, first open, animated height |
| 16 | CTA card | "Need building materials at the right price?" → "Request a quote" `#quote` |
| 17 | Footer | Tagline + "View products" + "Contact sales"; white logo, blurb, Arabic company name (`lang="ar" dir="rtl"`); Company / Products / Contact columns; © year (computed), CR No.; social links (open in new tab, `rel="noopener"`) |

## 5. Quote form

| Field | name | Type | Rules |
| --- | --- | --- | --- |
| Name | `name` | text | required, 2–80 chars |
| Company | `company` | text | optional, ≤ 120 |
| Phone / WhatsApp | `phone` | tel | required, 8–20 chars, digits/space/+/- only |
| I am a | `customerType` | select | Contractor · Trader / reseller · Developer / consultant · Homeowner |
| Materials & quantities | `materials` | textarea | required, 10–4000 chars |
| Delivery or collection | `fulfilment` | select | Deliver to site · Collect from warehouse |
| Location | `location` | text | optional, ≤ 120 |
| (honeypot) | `website` | hidden text | must be empty; if filled, return success silently |

Behaviour:
- Server Action validates with zod; errors are shown under each field (`aria-describedby`, `aria-invalid`), and focus moves to the first invalid field.
- Submit button shows "Sending…" and is disabled while pending.
- On success: the form is replaced by a confirmation ("Thanks — our sales team will reply with an itemised quote, usually within one working day.") plus a WhatsApp link to send a BOQ.
- On send failure: a non-field error with the phone number as a fallback.
- Email to `QUOTE_TO_EMAIL`, subject `Quote request — {name} ({customerType})`, `reply-to` not set (no email field), body lists all fields.
- Works without JavaScript.

## 6. Motion requirements

See `DESIGN.md` §9. Acceptance: no animation runs when the OS asks for reduced motion; no content is invisible if JS fails; ScrollTrigger positions stay correct after fonts/images load (refresh once on `load`); 60fps on a mid-range phone (only transform/opacity).

## 7. Non-functional

- **Performance**: LCP < 2.5s on 4G mobile; CLS < 0.05; JS for the homepage kept small (GSAP + Lenis ≈ 45 kB gz is the budget for motion).
- **Accessibility**: WCAG 2.2 AA; contrast rules from `DESIGN.md` §3; keyboard reachable everything; skip link "Skip to content"; landmarks (`header`, `nav`, `main`, `footer`); each section headed by an `h2`.
- **SEO**: `<title>` "Asian Building Materials — Building materials trading in Qatar"; meta description from the hero intro; OG image (logo on white, 1200×630); canonical `/`; `LocalBusiness` JSON-LD with placeholders.
- **Browsers**: last 2 versions of Chrome, Safari (iOS 16+), Firefox, Edge.

## 8. Placeholders to replace before launch

Phone, WhatsApp, email, street address, opening hours, founding year, stat values, CR number, social URLs, 12 brand logos, 6 customer logos, 4 project names/details, commitments copy (team, suppliers), all photography, catalogue PDF, company profile PDF, Resend API key and sending domain.

## 9. Acceptance criteria (definition of done)

1. All 17 sections match the V1 artboard at 1440px (spacing, colours, type) and reflow cleanly at 1024, 768 and 375px with no horizontal scroll.
2. Every interactive control works with mouse, touch and keyboard, with a visible focus ring.
3. Quote form: invalid input shows field errors; valid input sends the email (or logs in dev) and shows the confirmation; works with JS disabled.
4. Reduced motion respected; smooth scroll and anchor offsets correct.
5. `npm run lint` and `npm run build` pass; Lighthouse targets in `ARCHITECTURE.md` §10 met.
6. No invented facts: unknown data is shown as `[placeholder]`.
