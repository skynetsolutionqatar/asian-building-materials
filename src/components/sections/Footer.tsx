import Link from "next/link";
import { contact, footer } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

const link = "text-on-deep-muted hover:text-brand-text-inverse";

export function Footer() {
  return (
    <footer className="bg-surface-deep text-body text-on-deep-muted">
      <div className="wrap flex flex-col gap-14 pt-[72px] pb-7">
        <Reveal className="flex flex-wrap items-center justify-between gap-6 border-b border-line-deep pb-12">
          <p className="text-display-m text-on-deep">
            <RichText value={footer.tagline} />
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button href={footer.primary.href} variant="inverse" arrow>
              {footer.primary.label}
            </Button>
            <Button href={footer.secondary.href} variant="brand" arrow>
              {footer.secondary.label}
            </Button>
          </div>
        </Reveal>

        <div className="flex flex-wrap gap-10">
          <div className="flex flex-[1.4_1_280px] flex-col gap-[18px]">
            <Logo variant="white" height={56} className="self-start" />
            <span className="max-w-[320px]">{footer.blurb}</span>
            <span lang="ar" dir="rtl" className="self-start font-arabic text-on-deep">
              {footer.arabicName}
            </span>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-[1_1_150px] flex-col gap-2.5">
              <span className="mb-2 text-accordion font-semibold text-on-deep">{col.title}</span>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href} className={link}>
                  {l.label}
                </Link>
              ))}
            </nav>
          ))}
          <div className="flex flex-[1_1_200px] flex-col gap-2.5">
            <span className="mb-2 text-accordion font-semibold text-on-deep">Contact info</span>
            <a href={contact.phoneHref} className={link}>
              {contact.phone}
            </a>
            <a href={contact.emailHref} className={link}>
              {contact.email}
            </a>
            <address className="text-on-deep not-italic">
              {contact.addressFull[0]}
              <br />
              {contact.addressFull[1]}
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-deep pt-6 text-caption text-on-deep-subtle">
          <span>{footer.legal}</span>
          <ul className="flex gap-5">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
