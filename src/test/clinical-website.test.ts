import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";
import { treatmentsData } from "@/data/treatments";
import { skinConditions } from "@/data/conditions";
import { treatmentSafety } from "@/data/treatment-safety";

describe("Clinical website architecture", () => {
  it("provides complete clinical metadata for both specialist articles", () => {
    const slugs = ["chemical-peels-pigmentation-brown-skin", "laser-hair-removal-melanin-rich-skin-ndyag"];
    for (const slug of slugs) {
      const article = articles.find(a => a.slug === slug)!;
      expect(article.primaryKeyword).toBeTruthy();
      const count = article.directAnswer?.split(/\s+/).length ?? 0;
      expect(count).toBeGreaterThanOrEqual(40);
      expect(count).toBeLessThanOrEqual(55);
      expect(article.decisionRows).toHaveLength(3);
      expect(article.keyTakeaways).toHaveLength(3);
      expect(article.faqs).toHaveLength(4);
      expect(article.clinicalWarning).toBeTruthy();
      expect(article.sections.some(s => s.id === "faqs")).toBe(false);
    }
    expect(articles.some(a => a.slug === "laser-hair-removal-brown-skin-pakistan")).toBe(false);
  });
  it("has safety criteria for every treatment and valid treatment condition links", () => {
    for (const treatment of treatmentsData) {
      expect(treatmentSafety[treatment.slug]?.criteria.length).toBeGreaterThan(0);
      expect(treatmentSafety[treatment.slug]?.risks.length).toBeGreaterThan(0);
      for (const slug of treatment.conditionsTreated) expect(skinConditions.some(c => c.slug === slug)).toBe(true);
    }
  });
});
