"use server";

import { Resend } from "resend";
import { z } from "zod";
import { contact } from "@/content/home";
import { quoteSchema, type QuoteField, type QuoteState } from "@/lib/quote-schema";

const FIELDS: QuoteField[] = ["name", "company", "phone", "customerType", "materials", "fulfilment", "location"];

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: bots fill hidden fields. Pretend it worked.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success" };
  }

  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")])) as Record<
    QuoteField,
    string
  >;

  const parsed = quoteSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const q = parsed.data;
  const text = [
    `Name: ${q.name}`,
    `Company: ${q.company || "—"}`,
    `Phone / WhatsApp: ${q.phone}`,
    `Customer type: ${q.customerType}`,
    `Delivery or collection: ${q.fulfilment}`,
    `Location: ${q.location || "—"}`,
    "",
    "Materials & quantities:",
    q.materials,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote] Email not configured — request logged instead:\n" + text);
      return { status: "success" };
    }
    console.error("[quote] RESEND_API_KEY, QUOTE_TO_EMAIL or QUOTE_FROM_EMAIL is missing.");
    return sendFailed(values);
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      subject: `Quote request — ${q.name} (${q.customerType})`,
      text,
    });
    if (error) {
      console.error("[quote] Resend error:", error);
      return sendFailed(values);
    }
  } catch (err) {
    console.error("[quote] Send failed:", err);
    return sendFailed(values);
  }

  return { status: "success" };
}

function sendFailed(values: Record<QuoteField, string>): QuoteState {
  return {
    status: "error",
    message: `We couldn't send your request just now. Please call or WhatsApp us on ${contact.phone}.`,
    values,
  };
}
