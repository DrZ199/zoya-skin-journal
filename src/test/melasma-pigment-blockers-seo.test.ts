import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";
import { skinConditions } from "@/data/conditions";

const slugs = [
  "tranexamic-acid-melasma-dark-spots-protocol",
  "cysteamine-cream-vs-hydroquinone-melasma-guide",
  "melasma-mustache-upper-lip-pigmentation-treatment",
  "hydroquinone-rebound-exogenous-ochronosis-tapering-guide",
  "kojic-acid-alpha-arbutin-glabridin-tyrosinase-inhibitors",
  "glutathione-skin-lightening-evidence-vs-iv-myths",
  "dermal-melasma-vs-epidermal-pigment-woods-lamp-dermoscopy"
];
const cluster = articles.filter((article) => slugs.includes(article.slug));
const requiredRoutes = ["/about", "/about/qualifications", "/about/medical-review", "/consultation", "/consultation/process"];
const paths = new Set([
  ...requiredRoutes, "/articles", "/conditions",
  ...articles.map(({ slug }) => "/articles/" + slug),
  ...skinConditions.map(({ slug }) => "/conditions/" + slug),
]);

function internalLinks(article: (typeof articles)[number]) {
  return article.sections.flatMap(({ paragraphs, subsections }) => [
    ...paragraphs, ...subsections?.flatMap((section) => section.paragraphs) ?? [],
  ]).flatMap((paragraph) => [...paragraph.matchAll(/\]\((\/[^)\s]+)\)/g)]).map((match) => match[1]!.split(/[?#]/)[0]!);
}

describe("Melasma and pigment blockers cluster", () => {
  it("registers all seven guides with unique metadata", () => {
    expect(cluster.map(({ slug }) => slug).sort()).toEqual([...slugs].sort());
    for (const field of ["slug", "title", "primaryKeyword"] as const) {
      const values = cluster.map((article) => article[field]?.trim().toLowerCase());
      expect(values.every(Boolean)).toBe(true);
      expect(new Set(values).size).toBe(slugs.length);
    }
  });

  it("preserves review attribution, clinical fields, and hero metadata", () => {
    expect(new Set(cluster.map(({ image }) => image)).size).toBe(slugs.length);
    for (const article of cluster) {
      expect(article.author).toContain("Dr. Zoya");
      expect(article.authorCredentials?.trim()).toBeTruthy();
      expect(article.reviewedDate).toBe("December 9, 2026");
      expect(article.readMinutes).toBeGreaterThanOrEqual(9);
      expect(article.faqs?.length).toBeGreaterThanOrEqual(4);
      expect(article.decisionRows?.length).toBeGreaterThanOrEqual(3);
      expect(article.keyTakeaways?.length).toBeGreaterThan(0);
      expect(article.clinicalWarning?.trim()).toBeTruthy();
      const words = article.directAnswer?.trim().split(/\s+/).length ?? 0;
      expect(words).toBeGreaterThanOrEqual(40);
      expect(words).toBeLessThanOrEqual(55);
      expect(article.references.length).toBeGreaterThanOrEqual(4);
      expect(article.references.every((reference) => typeof reference === "string" && reference.trim())).toBe(true);
      expect(article.imageAlt?.trim()).toBeTruthy();
      expect([article.imageWidth, article.imageHeight]).toEqual([1344, 756]);
      expect(existsSync(resolve("public", article.image.replace(/^\//, ""))), article.image).toBe(true);
    }
  });

  it("resolves content links and connects the hub, spokes and condition guides", () => {
    for (const article of cluster) {
      const links = internalLinks(article);
      const hubSlug = slugs[0]!;
      const destinations = article.slug === hubSlug ? slugs.slice(1) : [hubSlug];
      for (const route of [...requiredRoutes, ...destinations.map((slug) => "/articles/" + slug)]) {
        expect(links, article.slug).toContain(route);
      }
      for (const route of links) expect(paths.has(route), article.slug + ": " + route).toBe(true);
    }
    for (const slug of ["melasma", "periorbital-hyperpigmentation"]) {
      const condition = skinConditions.find((entry) => entry.slug === slug);
      const s0 = slugs[0]!;
      const s1 = slugs[1]!;
      const s2 = slugs[2]!;
      const s3 = slugs[3]!;
      const s6 = slugs[6]!;
      expect(condition?.relatedArticleSlugs).toEqual(expect.arrayContaining([s0, s1, s2, s3, s6]));
    }
  });
});
