import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";
import { skinConditions } from "@/data/conditions";

const slugs = [
  "damaged-skin-barrier-repair-protocol",
  "topical-steroid-damaged-skin-recovery-protocol",
  "tretinoin-purge-vs-breakout-diagnostic-guide",
  "tretinoin-sandwich-method-retinoid-tolerance",
  "azelaic-acid-for-melasma-pih-clinical-protocol",
  "winter-smog-particulate-matter-barrier-collapse-defense",
  "damaged-skin-barrier-vs-perioral-dermatitis-triage",
  "skin-cycling-sensitive-melanin-rich-skin-protocol",
];
const cluster = articles.filter(article => slugs.includes(article.slug));

describe("Barrier and prescription actives SEO", () => {
  it("registers all eight articles with distinct nonempty search metadata", () => {
    expect(cluster.map(a => a.slug).sort()).toEqual([...slugs].sort());
    for (const field of ["slug", "title", "primaryKeyword"] as const) {
      const values = cluster.map(a => a[field]?.trim().toLowerCase());
      expect(values.every(Boolean)).toBe(true);
      expect(new Set(values).size).toBe(8);
    }
  });
  it("has complete clinical metadata and 40–55 word direct answers", () => {
    for (const a of cluster) {
      expect(a.faqs?.length ?? 0, a.slug).toBeGreaterThanOrEqual(4);
      expect(a.decisionRows?.length ?? 0, a.slug).toBeGreaterThanOrEqual(3);
      expect(a.keyTakeaways?.length ?? 0, a.slug).toBeGreaterThan(0);
      expect(a.clinicalWarning?.trim(), a.slug).toBeTruthy();
      const words = a.directAnswer?.trim().split(/\s+/).length ?? 0;
      expect(words, a.slug).toBeGreaterThanOrEqual(40);
      expect(words, a.slug).toBeLessThanOrEqual(55);
      expect(a.references.length, a.slug).toBeGreaterThan(0);
      expect(a.references.every(r => typeof r === "string" && r.trim().length > 0), a.slug).toBe(true);
    }
  });
  it("resolves internal paragraph links against known routes", () => {
    const valid = new Set([
      "/articles", "/conditions", "/about", "/about/qualifications", "/about/medical-review",
      "/consultation", "/consultation/process",
      ...articles.map(a => "/articles/" + a.slug),
      ...skinConditions.map(c => "/conditions/" + c.slug),
    ]);
    for (const a of cluster) {
      const paragraphs = a.sections.flatMap(s => [...s.paragraphs, ...(s.subsections ?? []).flatMap(sub => sub.paragraphs)]);
      for (const p of paragraphs) {
        for (const match of p.matchAll(/\]\((\/[^)\s]+)\)/g)) {
          const path = match[1]!.split(/[?#]/)[0]!;
          expect(valid.has(path), a.slug + ": " + path).toBe(true);
        }
      }
    }
  });
});
