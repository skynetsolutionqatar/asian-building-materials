import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost-inverse" | "brand";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-action text-on-action hover:bg-brand hover:text-on-brand",
  secondary: "bg-surface text-ink border-line hover:border-brand hover:text-brand-text",
  inverse: "border-transparent bg-white text-ink hover:bg-brand hover:text-on-brand",
  "ghost-inverse": "bg-transparent text-on-deep border-white/60 hover:border-brand hover:text-brand",
  brand: "border-transparent bg-brand text-on-brand hover:bg-brand-strong",
};

// v4: 50px tall, 12px 24px padding; lg is the 52px quote submit from the V1 artboard.
const sizes: Record<ButtonSize, string> = {
  md: "h-[50px] px-6 py-3",
  lg: "h-13 px-7",
};

type Common = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, keyof Common | "href">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, keyof Common>;

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-sm border text-nav font-medium no-underline",
    "transition-[background-color,color,border-color] duration-150 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
}

/** Small rounded button, sentence case, optional arrow. Renders a link when `href` is set. */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow, className, children, ...rest } = props;
  const classes = buttonClasses(variant, size, className);
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight className="transition-transform duration-150 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      )}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...a } = rest as AsLink;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} {...a}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...a}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...b } = rest as AsButton;
  return (
    <button type={type} className={classes} {...b}>
      {content}
    </button>
  );
}
