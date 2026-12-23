import { describe, it, expect } from "vitest";
import { articles } from "@/data/editorial";

const cluster8Slugs = [
  "retinal-vs-retinol-difference-strength-guide",
  "mandelic-acid-vs-azelaic-acid-sensitive-skin",
  "glycolic-acid-strawberry-legs-keratosis-pilaris",
  "buttock-folliculitis-vs-butt-acne-treatment-guide",
  "chemical-peels-lasers-for-stretch-marks-striae-guide",
  "botox-for-gummy-smile-llsan-anatomy-dosage",
  "exosomes-vs-prp-skin-rejuvenation-hair-loss",
  "prp-under-eyes-swelling-timeline-malar-edema",
  "niacinamide-causing-breakouts-concentration-purging-guide",
  "fat-dissolving-injections-swelling-timeline-safety-guide",
];

describe("Cluster 8 — High-Intent Clinical Comparisons & Recovery Guides", () => {
  it("registers all 10 cluster 8 articles in the articles array", () => {
    for (const slug of cluster8Slugs) {
      const found = articles.find((a) => a.slug === slug);
      expect(found, `Article slug "${slug}" not found in articles array`).toBeDefined();
    }
  });

  it("registers at least 90 articles in total", () => {
    expect(articles.length).toBeGreaterThanOrEqual(90);
  });

  it("every cluster 8 article has a directAnswer between 40 and 65 words", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.directAnswer, `"${slug}" missing directAnswer`).toBeTruthy();
      const wordCount = article.directAnswer!.split(/\s+/).length;
      expect(wordCount, `"${slug}" directAnswer has ${wordCount} words, expected 40-65`).toBeGreaterThanOrEqual(40);
      expect(wordCount).toBeLessThanOrEqual(65);
    }
  });

  it("every cluster 8 article has at least 4 decisionRows", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.decisionRows, `"${slug}" missing decisionRows`).toBeDefined();
      expect(article.decisionRows!.length, `"${slug}" has <4 decisionRows`).toBeGreaterThanOrEqual(4);
    }
  });

  it("every cluster 8 article has at least 4 FAQs", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.faqs, `"${slug}" missing FAQs`).toBeDefined();
      expect(article.faqs!.length, `"${slug}" has <4 FAQs`).toBeGreaterThanOrEqual(4);
    }
  });

  it("every cluster 8 article has at least 4 PubMed references", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.references.length, `"${slug}" has <4 references`).toBeGreaterThanOrEqual(4);
      const hasPubMed = article.references.some((r) => r.includes("PMID") || r.includes("PMCID"));
      expect(hasPubMed, `"${slug}" references lack PMID citations`).toBe(true);
    }
  });

  it("every cluster 8 article has a clinicalWarning", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.clinicalWarning, `"${slug}" missing clinicalWarning`).toBeTruthy();
      expect(article.clinicalWarning!.length, `"${slug}" clinicalWarning too short`).toBeGreaterThan(50);
    }
  });

  it("every cluster 8 article has at least 4 keyTakeaways", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.keyTakeaways, `"${slug}" missing keyTakeaways`).toBeDefined();
      expect(article.keyTakeaways!.length, `"${slug}" has <4 keyTakeaways`).toBeGreaterThanOrEqual(4);
    }
  });

  it("every cluster 8 article has a primaryKeyword", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.primaryKeyword, `"${slug}" missing primaryKeyword`).toBeTruthy();
    }
  });

  it("every cluster 8 article has hero image dimensions", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.imageWidth, `"${slug}" missing imageWidth`).toBe(1376);
      expect(article.imageHeight, `"${slug}" missing imageHeight`).toBe(768);
    }
  });

  it("every cluster 8 article has a reviewedDate", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.reviewedDate, `"${slug}" missing reviewedDate`).toBeTruthy();
    }
  });

  it("every cluster 8 article has at least 5 sections", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.sections.length, `"${slug}" has <5 sections`).toBeGreaterThanOrEqual(5);
    }
  });

  it("every cluster 8 article has a non-empty excerpt", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.excerpt, `"${slug}" missing excerpt`).toBeTruthy();
      expect(article.excerpt.length, `"${slug}" excerpt too short`).toBeGreaterThan(100);
    }
  });

  it("every cluster 8 article has author credentials", () => {
    for (const slug of cluster8Slugs) {
      const article = articles.find((a) => a.slug === slug)!;
      expect(article.author, `"${slug}" missing author`).toBeTruthy();
      expect(article.authorCredentials, `"${slug}" missing authorCredentials`).toBeTruthy();
    }
  });
});
