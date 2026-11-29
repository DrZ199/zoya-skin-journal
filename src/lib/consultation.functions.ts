import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { consultationRequestSchema } from "@/lib/consultation-schema";

function createPublicClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(input instanceof Request ? input.headers : undefined);
        if (init?.headers) {
          new Headers(init.headers).forEach((value, header) => headers.set(header, value));
        }
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator((input) => consultationRequestSchema.parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("The enquiry service is unavailable right now.");

    const note = [
      data.skinType ? `Skin description: ${data.skinType}` : "",
      data.treatments ? `Previous treatments or products: ${data.treatments}` : "",
      data.contact ? `Preferred contact method: ${data.contact}` : "",
      data.note ? `Additional notes: ${data.note}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");

    const { error } = await createPublicClient(url, key)
      .from("consultation_requests")
      .insert({
        contact_name: data.name,
        contact_email: data.email,
        contact_phone: data.phone,
        consultation_type: data.concern,
        preferred_date: data.preferredDate,
        preferred_time_window: data.timeWindow,
        note,
      });

    if (error) {
      console.error("[consultation] The enquiry could not be saved.");
      throw new Error("We couldn’t save your enquiry. Please try again in a moment.");
    }

    return { saved: true };
  });