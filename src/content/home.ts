import type { IconName } from "@/components/icons";
import type { Rich } from "@/components/ui/SectionHeader";

/*
 * All homepage copy (Homepage V1). Text in [square brackets] is a placeholder
 * waiting for the client — never replace it with invented facts.
 */

export const contact = {
  phone: "[+974 XXXX XXXX]",
  phoneHref: "tel:+97400000000",
  whatsapp: "[+974 XXXX XXXX]",
  whatsappHref: "https://wa.me/97400000000",
  email: "[sales@yourdomain.qa]",
  emailHref: "mailto:sales@example.qa",
  addressLine: "[Street], Industrial Area, Doha",
  addressFull: ["[Street], Industrial Area", "Doha, State of Qatar"],
  hours: "Sat–Thu [7:00 – 19:00]",
};

export const topBar = {
  address: contact.addressLine,
  hours: contact.hours,
};

export const nav = {
  links: [
    { label: "Home", href: "#top" },
    { label: "About us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Brands", href: "#brands" },
    { label: "Wholesale", href: "#supply" },
    { label: "Contact", href: "#contact" },
  ],
  call: { label: "Call sales" },
  cta: { label: "Get a quote", href: "#quote" },
};

export const hero = {
  eyebrow: "Building materials trading · Doha, Qatar",
  title: ["Quality building materials, ", { em: "sourced right and priced right" }] as Rich,
  intro:
    "We import, stock and supply construction and finishing materials from trusted manufacturers — wholesale and retail, for contractors, traders and homeowners across Qatar.",
  primary: { label: "Browse products", href: "#products" },
  secondary: { label: "Request a price list", href: "#quote" },
  slides: [
    {
      label: "Warehouse aisles racked with pallets of cement bags, pipes and fittings, with a forklift and staff in safety vests",
      caption: "",
      image: "/hero/hero1.jpg",
    },
    {
      label: "Forklift loading a pallet of cement bags onto a flatbed truck in the yard, guided by a worker in a safety vest",
      caption: "",
      image: "/hero/hero2.jpg",
    },
    {
      label: "Flatbed truck delivering pipes and bricks to a building under construction, with site crew in hard hats",
      caption: "",
      image: "/hero/hero3.jpg",
    },
  ],
};

export const about = {
  eyebrow: "Who we are",
  statement: [
    "A Qatar trading house for building materials — connecting trusted manufacturers with ",
    { em: "the people who build." },
  ] as Rich,
  body: "Since [year], Asian Building Materials Co. W.L.L has imported and distributed construction, finishing and MEP materials in Qatar. We hold ready stock at our Doha warehouse, sell wholesale to contractors and resellers, serve walk-in customers at our showroom, and source special items on request.",
  cta: { label: "Read our profile", href: "#" },
  // DUMMY NUMBERS — replace with the client's real figures before launch.
  stats: [
    { value: "2008", label: "Trading in Qatar since" },
    { value: "5,000+", label: "Products in stock" },
    { value: "120+", label: "Brands & manufacturers" },
    { value: "3,500+", label: "Trade customers served" },
  ],
};

export const coreProducts = {
  eyebrow: "Core product lines",
  title: ["Construction materials,", { br: true }, "always in stock"] as Rich,
  aside:
    "Our fastest-moving lines are held in volume at our Doha warehouse, so you can collect the same day or have it delivered to site.",
  items: [
    {
      title: "Cement & Concrete Products",
      icon: "cement" as IconName,
      image: {
        label: "Pallet stacked with 50 kg bags of Portland cement",
        caption: "",
        src: "/product/cement.jpg",
      },
      description: "OPC, SRC and white cement, tile adhesives, grout, admixtures and ready screed.",
      href: "#",
    },
    {
      title: "Steel & Metal Products",
      icon: "steel" as IconName,
      image: {
        label: "Bundles of steel rebar with channels and box sections in a steel yard",
        caption: "",
        src: "/product/rebar.jpg",
      },
      description: "Rebar, steel mesh, binding wire, GI sheets, angles, channels and pipes.",
      href: "#",
    },
    {
      title: "Waterproofing & Chemicals",
      icon: "drop" as IconName,
      image: {
        label: "Rolls of bitumen waterproofing membrane beside buckets of primer and liquid membrane",
        caption: "",
        src: "/product/membrane-rolls.jpg",
      },
      description: "Bituminous membranes, coatings, sealants, bonding agents and repair mortars.",
      href: "#",
    },
  ],
};

export const catalogue = {
  eyebrow: "What we trade",
  title: ["One supplier for", { br: true }, "every building material"] as Rich,
  lead: "From structure to finishing, buy the full list from one trading partner — one quote, one invoice, one delivery.",
  items: [
    { icon: "blocks", title: "Blocks, bricks & pavers", description: "Hollow and solid blocks, thermal blocks, interlock pavers and kerbstones." },
    { icon: "tiles", title: "Tiles & flooring", description: "Ceramic and porcelain tiles, marble, skirting and trims." },
    { icon: "paint", title: "Paints & coatings", description: "Interior and exterior paints, primers, putty and protective coatings." },
    { icon: "gypsum", title: "Gypsum & ceilings", description: "Gypsum boards, ceiling tiles, metal studs, channels and accessories." },
    { icon: "plumbing", title: "Plumbing & sanitary ware", description: "UPVC and PPR pipes, fittings, valves, water tanks, mixers and WCs." },
    { icon: "electrical", title: "Electrical supplies", description: "Cables and wires, conduits, switches, sockets, DBs and lighting." },
    { icon: "tools", title: "Hardware & tools", description: "Fasteners, anchors, hinges, locks, hand and power tools." },
    { icon: "roof", title: "Insulation & roofing", description: "Thermal and acoustic insulation, roofing sheets and accessories." },
    { icon: "safety", title: "Safety & site supplies", description: "PPE, safety signage, barricades, tarpaulins and consumables." },
  ] as Array<{ icon: IconName; title: string; description: string }>,
  cta: { label: "Download product catalogue (PDF)", href: "#" },
};

export const supply = {
  eyebrow: "How we supply",
  title: ["Wholesale, retail", { br: true }, "and project supply"] as Rich,
  body: "Whether you need a truckload for a tower or a few bags for a repair, we price it fairly and have it ready.",
  cta: { label: "Talk to sales", href: "#quote" },
  items: [
    {
      index: "01",
      title: "Wholesale & bulk",
      image: {
        label: "Flatbed trailer loaded with strapped pallets of timber, concrete blocks and cement bags",
        caption: "",
        src: "/supply/1.jpg",
      },
      description: "Trade pricing by the pallet or truckload for contractors and resellers.",
      href: "#quote",
    },
    {
      index: "02",
      title: "Project supply",
      image: {
        label: "Truck unloading bricks and cement at a building under construction, with site crew and a forklift",
        caption: "",
        src: "/supply/2.jpg",
      },
      description: "Priced BOQs, fixed rates for the project and scheduled deliveries.",
      href: "#quote",
    },
    {
      index: "03",
      title: "Import on request",
      image: {
        label: "Aerial view of a container port with stacked shipping containers, cranes and a cargo ship",
        caption: "",
        src: "/supply/3.jpg",
      },
      description: "Specific brands or specs we don't stock, sourced and shipped for you.",
      href: "#quote",
    },
  ],
};

export const brands = {
  eyebrow: "Brands we trade",
  title: ["Genuine products from", { br: true }, "trusted manufacturers"] as Rich,
  lead: "We buy direct from manufacturers and authorised distributors in the GCC, Asia and Europe — every product genuine and traceable.",
  // DUMMY LOGOS — fictional brands made for layout only (public/brands/).
  // Replace with the client's real partner logos (with permission) before launch.
  items: [
    { name: "Gulfcrete", logo: "/brands/gulfcrete.svg" },
    { name: "Ferroline", logo: "/brands/ferroline.svg" },
    { name: "Aqua-Seal", logo: "/brands/aqua-seal.svg" },
    { name: "Stonebridge", logo: "/brands/stonebridge.svg" },
    { name: "DuneCoat", logo: "/brands/dunecoat.svg" },
    { name: "Arcwell", logo: "/brands/arcwell.svg" },
    { name: "Pipemax", logo: "/brands/pipemax.svg" },
    { name: "Voltaline", logo: "/brands/voltaline.svg" },
    { name: "Torq", logo: "/brands/torq.svg" },
    { name: "ThermaShield", logo: "/brands/thermashield.svg" },
    { name: "SafeSite", logo: "/brands/safesite.svg" },
    { name: "Blockwerk", logo: "/brands/blockwerk.svg" },
  ],
};

export const commitments = {
  label: "Our commitments",
  title: ["Our ", { em: "pledge" }, " as", { br: true }, "your trading partner"] as Rich,
  body: "Good trading is built on fair dealing with our customers, our people and the manufacturers we represent.",
  cta: { label: "Learn more", href: "#contact" },
  tabs: [
    {
      id: "customers",
      label: "To our customers",
      summary: "Genuine products, honest prices and orders that arrive as promised.",
      detail:
        "We only sell materials we can trace to the manufacturer, quote transparently, and tell you upfront when an item is in stock or needs to be ordered.",
    },
    {
      id: "team",
      label: "To our team",
      summary: "[One line on how ABM treats its people.]",
      detail: "[Two or three sentences from the client on training, safety and fair treatment of staff.]",
    },
    {
      id: "suppliers",
      label: "To our suppliers",
      summary: "[One line on how ABM works with manufacturers.]",
      detail: "[Two or three sentences from the client on fair dealing, payment terms and representing brands properly.]",
    },
  ],
};

export const delivery = {
  eyebrow: "Collect or deliver",
  title: ["Supplying customers", { br: true }, "across ", { em: "Qatar" }] as Rich,
  aside:
    "Collect from our Industrial Area warehouse, or we deliver to sites and stores in Doha, Lusail, Al Wakrah, Al Khor, Mesaieed and beyond.",
  items: [
    { icon: "warehouse", title: "Showroom & warehouse", description: "See samples, check stock and collect the same day from our Doha warehouse." },
    { icon: "truck", title: "Delivery to site", description: "Orders confirmed before [12:00] are dispatched the same day within Doha." },
    { icon: "mapPin", title: "Nationwide coverage", description: "Scheduled deliveries to Al Khor, Mesaieed, Ras Laffan and outlying areas." },
  ] as Array<{ icon: IconName; title: string; description: string }>,
  // Satellite strip removed from the page for now (kept for a possible return).
  image: {
    src: "/satellite.jpg",
    alt: "Satellite view of the Qatar peninsula at night, with Doha and the highways lit up",
  },
};

export const projects = {
  eyebrow: "Projects supplied",
  title: ["Our materials in", { br: true }, "Qatar's buildings"] as Rich,
  cta: { label: "View all projects", href: "#" },
  items: [
    { tag: "Commercial · Lusail · [materials supplied]", name: "[Project name]", href: "#", image: "/projects/1.jpg", alt: "High-rise under construction with cranes, and pallets of blocks, pipes and rebar stacked in the site yard" },
    { tag: "Residential · Al Wakrah · [materials supplied]", name: "[Project name]", href: "#", image: "/projects/2.jpg", alt: "Row of houses under construction, with bundles of pipes and concrete blocks laid out on the sand in front" },
    { tag: "Villa compound · Al Rayyan · [materials supplied]", name: "[Project name]", href: "#", image: "/projects/3.jpg", alt: "Aerial view of a villa compound being built, with stacks of pipes and materials along the site road" },
    { tag: "Fit-out · Doha · [materials supplied]", name: "[Project name]", href: "#", image: "/projects/4.jpg", alt: "Office floor being fitted out, with glass partitions, ceiling grid, and boxes of paint and fittings on pallets" },
  ],
};

export const whyUs = {
  eyebrow: "Why buy from us",
  title: ["A trading partner", { br: true }, "you can rely on"] as Rich,
  lead: "Contractors, resellers and homeowners come back for the same reasons: genuine stock, fair prices and straight answers.",
  cta: { label: "Open a trade account", href: "#quote" },
  items: [
    { icon: "shield", title: "Genuine, certified products", description: "Sourced from manufacturers and authorised distributors, with data sheets and test certificates." },
    { icon: "tag", title: "Competitive trade pricing", description: "Direct sourcing and volume buying keep our wholesale rates sharp." },
    { icon: "box", title: "Ready stock in Doha", description: "Thousands of items held locally — no waiting on shipments for everyday materials." },
    { icon: "card", title: "Trade accounts & credit", description: "Credit terms for registered companies, with monthly statements." },
  ] as Array<{ icon: IconName; title: string; description: string }>,
};

export const clients = {
  eyebrow: "Our customers",
  title: ["Trusted by contractors", { br: true }, "and resellers in Qatar"] as Rich,
  // DUMMY LOGOS — fictional companies made for layout only (public/clients/).
  // Replace with real customer logos (with their permission) before launch.
  items: [
    { name: "Corvane Contracting", logo: "/clients/corvane.svg" },
    { name: "Saltmere Builders", logo: "/clients/saltmere.svg" },
    { name: "Duneway Construction", logo: "/clients/duneway.svg" },
    { name: "Ironleaf Contracting", logo: "/clients/ironleaf.svg" },
    { name: "Brightfold Trading", logo: "/clients/brightfold.svg" },
    { name: "Tessaro Fit-out", logo: "/clients/tessaro.svg" },
  ],
};

export const quote = {
  eyebrow: "Request a price quote",
  title: ["Send your list.", { br: true }, "We'll send ", { em: "the best price." }] as Rich,
  body: "Share your material list or BOQ and our sales team will reply with an itemised quote, stock status and delivery date.",
  hint: "Have a BOQ? Send it on WhatsApp after you submit.",
  submit: "Get my quote",
  success:
    "Thanks — our sales team will reply with an itemised quote, usually within one working day.",
  customerTypes: ["Contractor", "Trader / reseller", "Developer / consultant", "Homeowner"],
  fulfilment: ["Deliver to site", "Collect from warehouse"],
};

export const faqs = {
  eyebrow: "FAQs",
  title: ["Common questions", { br: true }, "about buying from us"] as Rich,
  lead: "Answers on pricing, stock, brands, delivery and trade accounts.",
  cta: { label: "Contact sales", href: "#contact" },
  items: [
    {
      q: "Do you sell wholesale and retail?",
      a: "Both. Contractors and resellers get trade pricing on bulk orders, and walk-in customers can buy smaller quantities at our showroom.",
    },
    {
      q: "Are your products genuine and certified?",
      a: "Yes. We buy from manufacturers and authorised distributors, and can supply data sheets and test certificates for approval submittals.",
    },
    {
      q: "Can you import a brand you don't stock?",
      a: "Often, yes. Send us the brand, specification and quantity and we'll confirm price and lead time.",
    },
    {
      q: "Do you deliver, or do I collect?",
      a: "Either. Collect from our Industrial Area warehouse, or we deliver across Qatar — same day within Doha for orders confirmed before [12:00].",
    },
    {
      q: "How do I open a trade account?",
      a: "Registered companies can apply with a CR copy and trade references. Ask our sales team for the credit application form.",
    },
  ],
};

export const cta = {
  title: ["Need building materials", { br: true }, "at the right price?"] as Rich,
  body: "Get our latest price list or a quote for your full material list.",
  action: { label: "Request a quote", href: "#quote" },
};

export const footer = {
  tagline: ["Trusted building materials", { br: true }, { em: "trading in Qatar" }] as Rich,
  primary: { label: "View products", href: "#products" },
  secondary: { label: "Contact sales", href: "#contact" },
  blurb: "Importers, wholesalers and retailers of construction, finishing and MEP materials in Qatar.",
  arabicName: "مواد البناء الآسيوية",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About us", href: "#about" },
        { label: "Brands", href: "#brands" },
        { label: "Projects supplied", href: "#projects" },
        { label: "Careers", href: "#" },
        { label: "Contact us", href: "#contact" },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "Cement & concrete", href: "#products" },
        { label: "Steel & metal", href: "#products" },
        { label: "Tiles & finishing", href: "#products" },
        { label: "Plumbing & electrical", href: "#products" },
        { label: "Full catalogue", href: "#products" },
      ],
    },
  ],
  legal: "© 2026 Asian Building Materials Co. W.L.L. All rights reserved. CR No. [XXXXX]",
  socials: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};
