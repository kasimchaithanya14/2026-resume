import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact.schema";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }): Promise<{ ok: boolean }> => {
    const { name, email, subject, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact submission not stored:", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed

    return { ok: true };
  });
