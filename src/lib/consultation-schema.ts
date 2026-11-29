import { z } from "zod";

export const contactWindows = ["Morning (9am–12pm)", "Afternoon (12pm–4pm)", "Evening (4pm–7pm)"] as const;
export const contactMethods = ["Email", "Phone call", "WhatsApp"] as const;

export function isValidConsultationDate(value: string, today = new Date()) {
  const parts = value.split("-").map(Number);
  const year = parts[0];
  const month = parts[1];
  const day = parts[2];

  if (year === undefined || month === undefined || day === undefined || parts.length !== 3) {
    return false;
  }

  const parsedDate = new Date(Date.UTC(year, month - 1, day));
  if (parsedDate.toISOString().slice(0, 10) !== value) return false;

  const todayValue = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return value >= todayValue;
}

export function localDateInputValue(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export const consultationRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(32),
  concern: z.string().trim().min(1, "Choose a consultation topic.").max(120),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.")
    .refine((value) => isValidConsultationDate(value), "Choose today or a future date."),
  timeWindow: z.enum(contactWindows),
  skinType: z.string().trim().max(80),
  treatments: z.string().trim().max(1000),
  contact: z.enum(contactMethods),
  note: z.string().trim().max(1500),
});

export type ConsultationRequest = z.infer<typeof consultationRequestSchema>;