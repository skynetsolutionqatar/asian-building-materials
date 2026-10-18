import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";

/** Warm-grey catalogue card: orange line icon, title, one-line description. Whole card links. */
export function CategoryCard({
  icon,
  title,
  description,
  href = "#",
}: {
  icon: IconName;
  title: string;
  description: string;
  href?: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col gap-2.5 rounded-md border border-line-soft bg-surface-alt p-6 text-ink no-underline transition-[background-color,border-color,box-shadow] duration-150 hover:border-brand hover:bg-surface hover:shadow-card"
    >
      <Icon name={icon} className="text-brand" />
      <span className="mt-2.5 text-title font-medium">{title}</span>
      <span className="text-body text-ink-muted">{description}</span>
    </Link>
  );
}
