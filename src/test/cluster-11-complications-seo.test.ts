import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";

const cluster11Slugs = [
  "morpheus8-grid-marks-causes-reversal-healing-guide",
  "exogenous-ochronosis-hydroquinone-damage-stages-reversal",
  "spironolactone-vs-accutane-hormonal-acne-comparison-guide",
  "glycolic-acid-vs-lactic-acid-molecular-size-pigment-safety",
  "oral-tranexamic-acid-melasma-dosage-clot-risks-guide",
  "heavy-eyelids-after-botox-brow-ptosis-vs-eyelid-ptosis",
  "azelaic-acid-vs-benzoyl-peroxide-acne-types-purging-guide",
  "skin-purging-vs-breakout-retinoid-acid-timeline",
  "carbon-laser-peel-vs-chemical-peel-pores-melasma",
  "steroid-rosacea-topical-corticosteroid-rebound-guide",
];

const cluster11 = cluster11Slugs.map((slug) => articles.find((article) => article.slug === slug));

describe("Cluster 11 — Complications, Reversal & Clinical Safety", () => {
  it("registers all 10 cluster 11 articles", () => {
    for (const slug of cluster11Slugs) {
      expect(
        articles.find((article) => article.slug === slug),
        `Missing article: ${slug}`,
      ).toBeDefined();
    }
  });

  it("keeps the archive at 155 unique published articles", () => {
    expect(articles).toHaveLength(155);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(155);
  });

  it("gives every cluster 11 article attribution, image dimensions and a clinical warning", () => {
    for (const article of cluster11) {
      expect(article?.reviewedBy).toBe("Dr. Zoya Arshad");
      expect(article?.reviewedByTitle).toBeTruthy();
      expect(article?.reviewedDate).toBeTruthy();
      expect(article?.imageWidth).toBe(1376);
      expect(article?.imageHeight).toBe(768);
      expect(article?.clinicalWarning?.length).toBeGreaterThan(50);
      expect(article?.sections.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("includes at least three valid internal links in every cluster 11 article", () => {
    const publishedSlugs = new Set(articles.map((article) => article.slug));
    const linkPattern = /\[[^\]\n]+\]\((\/articles\/[a-z0-9-]+|\/consultation)\)/g;

    for (const article of cluster11) {
      expect(article).toBeDefined();
      if (!article) continue;

      const body = article.sections.flatMap((section) => section.paragraphs).join("\n");
      const links = [...body.matchAll(linkPattern)].map((match) => match[1]);
      expect(links.length, `${article.slug} has too few internal links`).toBeGreaterThanOrEqual(3);

      for (const link of links) {
        if (link?.startsWith("/articles/")) {
          expect(
            publishedSlugs.has(link.slice("/articles/".length)),
            `${article.slug} links to missing ${link}`,
          ).toBe(true);
        }
      }
    }
  });
});
