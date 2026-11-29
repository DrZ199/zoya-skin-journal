import { describe, expect, it } from "vitest";
import { isValidConsultationDate } from "@/lib/consultation-schema";

describe("consultation date validation", () => {
  it("rejects dates before today", () => {
    expect(isValidConsultationDate("2020-01-01", new Date(2026, 10, 27))).toBe(false);
  });

  it("accepts today's date and future dates", () => {
    expect(isValidConsultationDate("2026-11-27", new Date(2026, 10, 27))).toBe(true);
    expect(isValidConsultationDate("2026-11-28", new Date(2026, 10, 27))).toBe(true);
  });

  it("rejects impossible calendar dates", () => {
    expect(isValidConsultationDate("2026-02-30", new Date(2026, 0, 1))).toBe(false);
  });
});