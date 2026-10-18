import { contact, topStrip } from "@/content/home";

export function TopStrip() {
  return (
    <div className="bg-surface-deep text-body text-on-deep-muted">
      <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-1.5 py-[9px]">
        <span>{topStrip.text}</span>
        <span className="flex gap-5">
          <a href={contact.phoneHref} className="text-on-deep hover:text-brand-text-inverse">
            {contact.phone}
          </a>
          <a href={contact.emailHref} className="text-on-deep hover:text-brand-text-inverse">
            {contact.email}
          </a>
        </span>
      </div>
    </div>
  );
}
