import type { SVGProps } from "react";

/* Line icons copied from the Homepage V1 artboard. Decorative by default (aria-hidden). */

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 24, ...rest }: IconProps, viewBox = "0 0 24 24") {
  return {
    width: size,
    height: size,
    viewBox,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
    ...rest,
  };
}

/* ---------- UI ---------- */

export function ArrowUpRight({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeWidth={1.75} strokeLinecap="square" strokeLinejoin="miter">
      <path d="M3 13L13 3M6 3h7v7" />
    </svg>
  );
}
export function ArrowUpRightSmall({ size = 14, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")}>
      <path d="M4 12L12 4M6 4h6v6" />
    </svg>
  );
}
export function ChevronLeft({ size = 14, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeWidth={1.75}>
      <path d="M10 3L5 8l5 5" />
    </svg>
  );
}
export function ChevronRight({ size = 14, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeWidth={1.75}>
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}
export function ChevronDown({ size = 12, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p }, "0 0 16 16")} strokeWidth={1.8}>
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}
export function MenuIcon({ size = 22, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} strokeWidth={1.75}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
export function CloseIcon({ size = 22, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} strokeWidth={1.75}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/* ---------- Contact ---------- */

export function PhoneIcon(p: IconProps) {
  return (
    <svg {...base({ size: 16, ...p })}>
      <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}
export function WhatsAppIcon(p: IconProps) {
  return (
    <svg {...base({ size: 16, ...p })}>
      <path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z" />
    </svg>
  );
}
export function MailIcon(p: IconProps) {
  return (
    <svg {...base({ size: 16, ...p })}>
      <path d="M3 5h18v14H3z" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}
export function PinIcon(p: IconProps) {
  return (
    <svg {...base({ size: 16, ...p })}>
      <path d="M12 22s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function ClockIcon(p: IconProps) {
  return (
    <svg {...base({ size: 16, ...p })}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

/* ---------- Product lines (22px, 24 grid) ---------- */

export function CementIcon(p: IconProps) {
  return (
    <svg {...base({ size: 22, ...p })} strokeWidth={1.5}>
      <path d="M6 3h12l2 18H4z" />
      <path d="M8 9h8" />
    </svg>
  );
}
export function SteelIcon(p: IconProps) {
  return (
    <svg {...base({ size: 22, ...p })} strokeWidth={1.5}>
      <path d="M3 19L19 3M7 21L21 7" />
    </svg>
  );
}
export function DropIcon(p: IconProps) {
  return (
    <svg {...base({ size: 22, ...p })} strokeWidth={1.5}>
      <path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z" />
    </svg>
  );
}

/* ---------- Catalogue categories & features (34px, 32 grid) ---------- */

const g32 = "0 0 32 32";

export function BlocksIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M3 9h26v14H3zM3 16h26M12 9v7M20 16v7" /></svg>;
}
export function TilesIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M5 5h10v10H5zM17 5h10v10H17zM5 17h10v10H5zM17 17h10v10H17z" /></svg>;
}
export function PaintIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M6 6h16v8H6zM22 10h4v6H14v4M12 20h4v8h-4z" /></svg>;
}
export function GypsumIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M4 8h24v16H4zM4 14h24M10 8v16" /></svg>;
}
export function PlumbingIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M5 6h8v8H5zM13 10h14v5M27 15v12M9 14v13" /></svg>;
}
export function ElectricalIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M18 3L8 18h8l-2 11 10-15h-8z" /></svg>;
}
export function ToolsIcon(p: IconProps) {
  return (
    <svg {...base({ size: 34, ...p }, g32)}>
      <path d="M6 26l10-10M14 8l10 10-4 4L10 12z" />
      <circle cx="24" cy="8" r="3" />
    </svg>
  );
}
export function RoofIcon(p: IconProps) {
  return (
    <svg {...base({ size: 34, ...p }, g32)}>
      <path d="M4 12c4-6 20-6 24 0M8 16h16v10H8z" />
      <path d="M12 20h8" />
    </svg>
  );
}
export function SafetyIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M4 22h24M7 22v-4a9 9 0 0 1 18 0v4M16 9V5M12 26h8" /></svg>;
}
export function WarehouseIcon(p: IconProps) {
  return <svg {...base({ size: 34, ...p }, g32)}><path d="M4 28V12l12-8 12 8v16M10 28V18h12v10" /></svg>;
}
export function TruckIcon(p: IconProps) {
  return (
    <svg {...base({ size: 34, ...p }, g32)}>
      <path d="M3 10h16v12H3zM19 14h6l4 4v4H19z" />
      <circle cx="9" cy="24" r="2.5" />
      <circle cx="24" cy="24" r="2.5" />
    </svg>
  );
}
export function MapPinIcon(p: IconProps) {
  return (
    <svg {...base({ size: 34, ...p }, g32)}>
      <path d="M16 29s-9-8-9-15a9 9 0 0 1 18 0c0 7-9 15-9 15z" />
      <circle cx="16" cy="14" r="3" />
    </svg>
  );
}

/* ---------- Why us (24px) ---------- */

export function ShieldIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </svg>
  );
}
export function TagIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M20 12l-8 8-9-9V3h8z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </svg>
  );
}
export function BoxIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 8l9-5 9 5v8l-9 5-9-5z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  );
}
export function CardIcon(p: IconProps) {
  return (
    <svg {...base(p)}>
      <path d="M3 7h18v12H3zM3 11h18M7 15h4" />
    </svg>
  );
}

/* ---------- Brand motifs ---------- */

/** The arch-and-bars mark from the logo, used large and faded. */
export function ArchMotif({ stroke = "currentColor", ...p }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 240" fill="none" aria-hidden focusable={false} {...p}>
      <path d="M20 240 V100 A80 80 0 0 1 180 100 V240" stroke={stroke} strokeWidth={14} />
      <path d="M60 240V110M84 240V86M108 240V80M132 240V86M156 240V110" stroke={stroke} strokeWidth={10} />
    </svg>
  );
}

/** Three rows of chevrons used in the commitments panel. */
export function ZigZag(p: SVGProps<SVGSVGElement>) {
  const row = (y: number) =>
    `M0 ${y}` + Array.from({ length: 16 }, (_, i) => ` l12 ${i % 2 === 0 ? 10 : -10}`).join("");
  return (
    <svg viewBox="0 0 200 70" fill="none" aria-hidden focusable={false} {...p}>
      <path d={`${row(10)} ${row(30)} ${row(50)}`} stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}

export const icons = {
  cement: CementIcon,
  steel: SteelIcon,
  drop: DropIcon,
  blocks: BlocksIcon,
  tiles: TilesIcon,
  paint: PaintIcon,
  gypsum: GypsumIcon,
  plumbing: PlumbingIcon,
  electrical: ElectricalIcon,
  tools: ToolsIcon,
  roof: RoofIcon,
  safety: SafetyIcon,
  warehouse: WarehouseIcon,
  truck: TruckIcon,
  mapPin: MapPinIcon,
  shield: ShieldIcon,
  tag: TagIcon,
  box: BoxIcon,
  card: CardIcon,
  phone: PhoneIcon,
  whatsapp: WhatsAppIcon,
  mail: MailIcon,
  pin: PinIcon,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...p }: IconProps & { name: IconName }) {
  const C = icons[name];
  return <C {...p} />;
}
