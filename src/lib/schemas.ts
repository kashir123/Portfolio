import { z } from "zod";

/**
 * Contact-form schema. Imported by both the client form and the server
 * route — keep them aligned by importing from one place.
 */
// Form-side schema — what the client validates before submitting.
// turnstileToken is appended at submit time, not entered by the user.
export const ContactFormSchema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email").max(254),
  message: z.string().trim().min(10, "At least 10 characters").max(2000),
  // Honeypot — MUST be empty string. Bots that scrape & fill all
  // visible+hidden fields will populate this; we drop them.
  company: z.string().max(0).optional().default(""),
});

// Server-side schema — strict, rejects unknown fields.
export const ContactRequestSchema = ContactFormSchema.extend({
  turnstileToken: z.string().min(1, "Bot check token required"),
}).strict();

export type ContactFormInput = z.infer<typeof ContactFormSchema>;
export type ContactRequest = z.infer<typeof ContactRequestSchema>;
