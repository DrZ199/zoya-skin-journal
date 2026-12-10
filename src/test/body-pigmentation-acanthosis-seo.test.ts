import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";

const CLUSTER_7_SLUGS = [
  "dark-inner-thighs-friction-acanthosis-treatment",
  "acanthosis-nigricans-vs-dirty-neck-diagnosis",
  "glycolic-acid-dark-underarms-deodorant-guide",
  "crepey-skin-on-arms-treatment-guide",
  "dark-neck-causes-and-treatments-guide",
] as const;

describe("Cluster 7: Body Hyperpigmentation & Acanthosis Nigricans — SEO integrity", () => {
  it("all 5 Cluster 7 articles exist in the articles array", () => {
    for (const slug of CLUSTER_7_SLUGS) {
      const found = articles.find((a) => a.slug === slug);
      expect(found, `Article with slug "${slug}" not found`).toBeDefined();
    }
  });

  it("each slug is unique", () => {
    const slugs = articles.map((a) => a.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  it("each Cluster 7 title is unique", () => {
    const titles = CLUSTER_7_SLUGS.map((slug) => {
      const a = articles.find((x) => x.slug === slug);
      return a?.title;
    }).filter(Boolean);
    const uniqueTitles = new Set(titles);
    expect(uniqueTitles.size).toBe(titles.length);
  });

  it.each(CLUSTER_7_SLUGS)("%s has a directAnswer between 40 and 55 words", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article).toBeDefined();
    const wordCount = article!.directAnswer?.split(/\s+/).length ?? 0;
    expect(wordCount).toBeGreaterThanOrEqual(40);
    expect(wordCount).toBeLessThanOrEqual(55);
  });

  it.each(CLUSTER_7_SLUGS)("%s has at least 4 FAQs", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article?.faqs?.length ?? 0).toBeGreaterThanOrEqual(4);
  });

  it.each(CLUSTER_7_SLUGS)("%s has at least 3 decision rows", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article?.decisionRows?.length ?? 0).toBeGreaterThanOrEqual(3);
  });

  it.each(CLUSTER_7_SLUGS)("%s has at least 4 references", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article?.references?.length ?? 0).toBeGreaterThanOrEqual(4);
  });

  it.each(CLUSTER_7_SLUGS)("%s has a primary keyword", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article?.primaryKeyword).toBeTruthy();
  });

  it.each(CLUSTER_7_SLUGS)("%s has an image path", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article?.image).toBeTruthy();
    expect(article!.image.startsWith("/images/journal/")).toBe(true);
  });

  it.each(CLUSTER_7_SLUGS)("%s author is Dr. Zoya Arshad", (slug) => {
    const article = articles.find((a) => a.slug === slug);
    expect(article?.author).toBe("Dr. Zoya Arshad");
  });

  it("total article count is at least 56", () => {
    expect(articles.length).toBeGreaterThanOrEqual(56);
  });
});
