import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact.schema";

const valid = { name: "Asha", email: "asha@example.com", subject: "Hello", message: "Nice work" };

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
  it("rejects an empty name, subject or message", () => {
    for (const key of ["name", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "   " }).success).toBe(false);
    }
  });
});
