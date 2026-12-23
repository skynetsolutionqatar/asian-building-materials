import { z } from "zod";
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
  console.info("[quote] Quote request received (static export mode):", q);

  // In static export, there is no server runtime. Simulate brief async submission:
  await new Promise((resolve) => setTimeout(resolve, 600));

  return { status: "success" };
}
