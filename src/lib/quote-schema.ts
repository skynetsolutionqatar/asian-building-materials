import { z } from "zod";
import { quote } from "@/content/home";

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80, "Name is too long."),
  company: z.string().trim().max(120, "Company name is too long.").optional().default(""),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a phone or WhatsApp number.")
    .max(20, "That number looks too long.")
    .regex(/^[+\d][\d\s-]*$/, "Use digits, spaces, + or - only."),
  customerType: z.enum(quote.customerTypes as [string, ...string[]], "Please choose one."),
  materials: z
    .string()
    .trim()
    .min(10, "Tell us the materials and quantities you need.")
    .max(4000, "Please keep the list under 4,000 characters, or send the BOQ on WhatsApp."),
  fulfilment: z.enum(quote.fulfilment as [string, ...string[]], "Please choose one."),
  location: z.string().trim().max(120, "Location is too long.").optional().default(""),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
export type QuoteField = keyof QuoteInput;

export type QuoteState = {
  status: "idle" | "error" | "success";
  message?: string;
  fieldErrors?: Partial<Record<QuoteField, string[]>>;
  /** Echo of what was typed, so fields keep their values after a failed submit. */
  values?: Partial<Record<QuoteField, string>>;
};

export const initialQuoteState: QuoteState = { status: "idle" };
