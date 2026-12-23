import { describe, it, expect } from "vitest";
import { articles } from "@/data/editorial";

const cluster9Slugs = [
  "dao-botox-downturned-mouth-marionette-lines",
  "trap-botox-trapezius-slimming-neck-pain",
  "lip-flip-vs-lip-filler-difference-safety",
  "subcision-for-acne-scars-types-recovery",
  "bbl-vs-ipl-photofacial-dark-skin-safety",
  "tretinoin-under-eyes-wrinkles-dry-eye-safety",
  "dark-knuckles-causes-acanthosis-treatment",
  "chin-botox-pebbled-mentalis-orange-peel",
  "minoxidil-dread-shed-timeline-hair-loss",
  "morpheus8-vs-microneedling-difference-fat-loss",
];

describe("Cluster 9 — High-Intent SEO Articles (82–89, 66, 90)", () => {
  it("should register all 10 new article slugs", () => {
    for (const slug of cluster9Slugs) {
      const found = articles.find((a) => a.slug === slug);
      expect(found, `Article "${slug}" not found in articles array`).toBeDefined();
    }
  });

  it("should have at least 90 total articles", () => {
    expect(articles.length).toBeGreaterThanOrEqual(90);
  });

  describe("Medical review attribution and SEO fields", () => {
    for (const slug of cluster9Slugs) {
      const article = articles.find((a) => a.slug === slug);
      if (!article) continue;

      describe(`"${slug}"`, () => {
        it("should have reviewedBy === Dr. Zoya Arshad", () => {
          expect(article.reviewedBy).toBe("Dr. Zoya Arshad");
        });

        it("should have directAnswer between 40 and 65 words", () => {
          const wordCount = article.directAnswer?.split(/\s+/).length ?? 0;
          expect(wordCount).toBeGreaterThanOrEqual(40);
          expect(wordCount).toBeLessThanOrEqual(65);
        });

        it("should have at least 4 quickDecisionRows", () => {
          expect(article.quickDecisionRows?.length ?? 0).toBeGreaterThanOrEqual(4);
        });

        it("should have at least 4 faqs", () => {
          expect(article.faqs?.length ?? 0).toBeGreaterThanOrEqual(4);
        });

        it("should have at least 4 references", () => {
          expect(article.references.length).toBeGreaterThanOrEqual(4);
        });

        it("should have non-empty imageAlt", () => {
          expect(article.imageAlt).toBeTruthy();
        });

        it("should have imageWidth === 1376", () => {
          expect(article.imageWidth).toBe(1376);
        });

        it("should have imageHeight === 768", () => {
          expect(article.imageHeight).toBe(768);
        });
      });
    }
  });
});
