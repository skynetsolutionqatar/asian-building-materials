import { contact, quote } from "@/content/home";
import { Icon, type IconName } from "@/components/icons";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RichText } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { QuoteForm } from "./QuoteForm";

const rows: Array<{ icon: IconName; label: string; href?: string; external?: boolean }> = [
  { icon: "phone", label: contact.phone, href: contact.phoneHref },
  { icon: "whatsapp", label: `WhatsApp ${contact.whatsapp}`, href: contact.whatsappHref, external: true },
  { icon: "mail", label: contact.email, href: contact.emailHref },
  { icon: "pin", label: contact.addressLine },
];

export function Quote() {
  return (
    <section id="quote" aria-labelledby="quote-title" className="pb-[72px] sm:pb-[104px]">
      <div className="wrap">
        <Reveal
          mode="self"
          className="relative flex flex-wrap gap-12 rounded-lg bg-surface-deep p-6 text-on-deep sm:p-12"
        >
          <div id="contact" className="flex flex-[1_1_340px] flex-col items-start gap-5">
            <Eyebrow tone="inverse">{quote.eyebrow}</Eyebrow>
            <h2 id="quote-title" className="text-display-m">
              <RichText value={quote.title} />
            </h2>
            <p className="text-body text-on-deep-muted">{quote.body}</p>
            <ul className="mt-2 flex flex-col gap-3.5 text-ui">
              {rows.map((r) => {
                const inner = (
                  <>
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-pill bg-surface-deep-2 text-brand">
                      <Icon name={r.icon} />
                    </span>
                    {r.label}
                  </>
                );
                return (
                  <li key={r.icon}>
                    {r.href ? (
                      <a
                        href={r.href}
                        {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-3 text-on-deep hover:text-brand-text-inverse"
                      >
                        {inner}
                      </a>
                    ) : (
                      <span className="flex items-center gap-3">{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
