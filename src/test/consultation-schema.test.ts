import { describe, expect, it } from "vitest";
import { canRequestConsultationOn } from "@/lib/consultation-date";

describe("consultation date validation", () => {
  it("rejects dates before today", () => {
    expect(canRequestConsultationOn("2020-01-01", "2026-11-27")).toBe(false);
  });

  it("accepts today's date and future dates", () => {
    expect(canRequestConsultationOn("2026-11-27", "2026-11-27")).toBe(true);
    expect(canRequestConsultationOn("2026-11-28", "2026-11-27")).toBe(true);
  });

  it("rejects impossible calendar dates", () => {
    expect(canRequestConsultationOn("2026-02-30", "2026-01-01")).toBe(false);
  });
});