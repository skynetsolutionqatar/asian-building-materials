"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { submitQuote } from "@/app/actions/quote";
import { contact, quote } from "@/content/home";
import { ArrowUpRight } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { initialQuoteState, type QuoteField, type QuoteState } from "@/lib/quote-schema";
import { cn } from "@/lib/cn";

const fieldClass =
  "h-12 w-full rounded-sm border border-line-inverse bg-surface-deep-2 px-3.5 text-ui text-on-deep placeholder:text-on-deep-subtle focus:outline-2 focus:outline-offset-1 focus:outline-brand aria-[invalid=true]:border-brand";

function Field({
  name,
  label,
  state,
  className,
  children,
}: {
  name: QuoteField;
  label: string;
  state: QuoteState;
  className?: string;
  children: (props: { id: string; name: QuoteField; "aria-invalid": boolean; "aria-describedby"?: string; defaultValue?: string }) => ReactNode;
}) {
  const id = `quote-${name}`;
  const error = state.fieldErrors?.[name]?.[0];
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-caption text-on-deep-muted">
        {label}
      </label>
      {children({
        id,
        name,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? `${id}-error` : undefined,
        defaultValue: state.values?.[name],
      })}
      {error && (
        <p id={`${id}-error`} className="text-caption text-brand-text-inverse">
          {error}
        </p>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="brand" size="lg" disabled={pending}>
      {pending ? "Sending…" : quote.submit}
      {!pending && <ArrowUpRight />}
    </Button>
  );
}

export function QuoteForm() {
  const [state, formAction] = useActionState(submitQuote, initialQuoteState);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // Move focus to the first invalid field, or to the confirmation.
  useEffect(() => {
    if (state.status === "error") {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    } else if (state.status === "success") {
      doneRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        className="flex min-w-0 flex-[1.3_1_480px] flex-col items-start justify-center gap-5 rounded-md bg-surface-deep-2 p-8 outline-none"
      >
        <h3 className="text-heading font-medium">Request received</h3>
        <p className="max-w-[460px] text-body text-on-deep-muted">{quote.success}</p>
        <Button href={contact.whatsappHref} variant="inverse" arrow target="_blank" rel="noopener noreferrer">
          Send your BOQ on WhatsApp
        </Button>
      </div>
    );
  }

  // Remount fields after a failed submit so defaultValue picks up the echoed values.
  const key = state.values ? JSON.stringify(state.values) : "initial";

  return (
    <form
      ref={formRef}
      key={key}
      action={formAction}
      noValidate
      className="grid min-w-0 flex-[1.3_1_480px] grid-cols-[repeat(auto-fit,minmax(min(210px,100%),1fr))] content-start gap-x-3.5 gap-y-[18px]"
    >
      <Field name="name" label="Name" state={state}>
        {(p) => <input {...p} type="text" autoComplete="name" required placeholder="Your name" className={fieldClass} />}
      </Field>
      <Field name="company" label="Company" state={state}>
        {(p) => (
          <input {...p} type="text" autoComplete="organization" placeholder="Company name (optional)" className={fieldClass} />
        )}
      </Field>
      <Field name="phone" label="Phone / WhatsApp" state={state}>
        {(p) => <input {...p} type="tel" autoComplete="tel" required placeholder="+974" className={fieldClass} />}
      </Field>
      <Field name="customerType" label="I am a" state={state}>
        {(p) => (
          <select {...p} className={fieldClass}>
            {quote.customerTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="materials" label="Materials & quantities" state={state} className="col-span-full">
        {(p) => (
          <textarea
            {...p}
            rows={4}
            required
            placeholder="e.g. 200 bags OPC cement, 60 m² porcelain tiles 60×60, 50 lengths UPVC pipe 110 mm"
            className={cn(fieldClass, "h-auto resize-y py-3")}
          />
        )}
      </Field>
      <Field name="fulfilment" label="Delivery or collection" state={state}>
        {(p) => (
          <select {...p} className={fieldClass}>
            {quote.fulfilment.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="location" label="Location" state={state}>
        {(p) => <input {...p} type="text" placeholder="e.g. Lusail" className={fieldClass} />}
      </Field>

      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="col-span-full flex flex-wrap items-center justify-between gap-4">
        <span className="text-caption text-on-deep-subtle">{quote.hint}</span>
        <SubmitButton />
      </div>
      {state.status === "error" && state.message && (
        <p role="alert" className="col-span-full text-label text-brand-text-inverse">
          {state.message}
        </p>
      )}
    </form>
  );
}
