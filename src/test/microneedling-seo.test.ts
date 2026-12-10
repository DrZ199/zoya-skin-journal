import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";
import { skinConditions } from "@/data/conditions";

const cluster = articles.filter((article) => article.primaryKeyword && (article.topic === "Microneedling" || article.topic === "Bridal Skincare"));
const pillarSlug = "microneedling-benefits-sessions-recovery-results";
const pillarPath = "/articles/" + pillarSlug;
const links = (article: (typeof articles)[number]) =>
  new Set(article.sections.flatMap((section) => section.paragraphs.flatMap((paragraph) =>
    Array.from(paragraph.matchAll(/\]\((\/[^)]+)\)/g), (match) => match[1] ?? ""))));

describe("Microneedling SEO architecture", () => {
  it("has ten distinct slugs, titles and search intents", () => {
    expect(cluster).toHaveLength(10);
    for (const field of ["slug", "title", "primaryKeyword"] as const) {
      expect(new Set(cluster.map((article) => article[field])).size).toBe(10);
    }
  });

  it("has unique visible FAQs and complete clinical metadata", () => {
    const questions = cluster.flatMap((article) => (article.faqs ?? []).map((faq) => faq.question.toLowerCase()));
    expect(new Set(questions).size).toBe(questions.length);
    for (const article of cluster) {
      expect(article.faqs?.length ?? 0).toBeGreaterThanOrEqual(4);
      expect(article.faqs?.length ?? 0).toBeLessThanOrEqual(article.slug === "bb-glow-vs-microneedling" ? 6 : 5);
      const count = article.directAnswer?.trim().split(/\s+/).length ?? 0;
      expect(count).toBeGreaterThanOrEqual(40);
      expect(count).toBeLessThanOrEqual(55);
      expect(article.decisionRows?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(article.keyTakeaways).toHaveLength(3);
      expect(article.clinicalWarning).toBeTruthy();
      expect(article.sections.some((section) => section.id === "faqs")).toBe(false);
    }
  });

  it("links every spoke to the pillar, siblings, credentials and consultation", () => {
    const pillar = cluster.find((article) => article.slug === pillarSlug)!;
    const validArticles = new Set(articles.map((article) => "/articles/" + article.slug));
    const validConditions = new Set(skinConditions.map((condition) => "/conditions/" + condition.slug));
    for (const article of cluster) {
      const targets = links(article);
      expect(targets.has("/about")).toBe(true);
      expect(targets.has("/consultation")).toBe(true);
      for (const target of targets) {
        if (target.startsWith("/articles/")) expect(validArticles.has(target)).toBe(true);
        if (target.startsWith("/conditions/")) expect(validConditions.has(target)).toBe(true);
      }
      if (article.slug !== pillarSlug) {
        expect(targets.has(pillarPath)).toBe(true);
        expect(links(pillar).has("/articles/" + article.slug)).toBe(true);
        expect(cluster.filter((sibling) => sibling.slug !== article.slug && sibling.slug !== pillarSlug &&
          targets.has("/articles/" + sibling.slug)).length).toBeGreaterThanOrEqual(2);
      }
    }
  });
});
