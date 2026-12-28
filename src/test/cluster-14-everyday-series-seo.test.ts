import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { articles } from "@/data/editorial";

const cluster14Slugs = [
  "how-long-does-sunscreen-last",
  "how-to-reapply-sunscreen-over-makeup",
  "why-does-my-sunscreen-pill",
  "how-often-should-you-exfoliate-your-face",
  "how-long-does-skincare-take-to-work",
  "niacinamide-vs-hyaluronic-acid",
  "glycolic-acid-vs-salicylic-acid",
  "can-you-use-vitamin-c-and-niacinamide-together",
  "ceramides-vs-hyaluronic-acid",
  "physical-vs-chemical-exfoliation",
  "cleansing-oil-vs-micellar-water",
  "how-to-get-rid-of-dark-spots-from-acne",
  "how-to-get-rid-of-blind-pimple",
  "should-i-pop-a-whitehead",
  "best-moisturizer-for-acne-prone-skin",
  "does-stress-cause-acne",
  "double-cleansing-for-acne-prone-skin",
  "why-is-my-nose-always-red",
  "why-is-my-face-red-and-blotchy",
  "flaky-skin-on-face",
  "skin-peeling-on-face",
  "why-does-my-moisturizer-burn",
  "what-causes-milia-under-eyes",
  "broken-capillaries-on-face",
  "how-to-get-rid-of-neck-lines",
  "how-to-stop-sweating-on-face",
  "why-are-my-nails-peeling",
  "hives-vs-rash",
  "oily-scalp-dry-ends",
  "postpartum-hair-loss-timeline",
];

const publicFile = (name: string) => path.join(process.cwd(), "public", name);
const readPublic = (name: string) => readFileSync(publicFile(name), "utf8");

const allSlugs = new Set(articles.map((article) => article.slug));
const cluster14 = cluster14Slugs.map((slug) => articles.find((article) => article.slug === slug));

function articleBody(article: (typeof articles)[number]) {
  return [
    article.directAnswer ?? "",
    ...article.sections.map((section) => `${section.title}\n${section.paragraphs.join("\n\n")}`),
    ...(article.faqs ?? []).map((faq) => `${faq.question} ${faq.answer}`),
    ...(article.keyTakeaways ?? []),
  ].join("\n");
}

function internalLinks(article: (typeof articles)[number]) {
  return [...articleBody(article).matchAll(/\]\((\/articles\/[a-z0-9-]+)\)/g)].map((match) => match[1]!);
}

function words(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

describe("Cluster 14 — Everyday Skin, Hair & Body Series (156–185)", () => {
  it("registers all 30 cluster 14 articles and keeps slugs unique", () => {
    for (const slug of cluster14Slugs) {
      expect(cluster14[cluster14Slugs.indexOf(slug)], `Missing article: ${slug}`).toBeDefined();
    }
    expect(articles.length).toBeGreaterThanOrEqual(185);
    expect(allSlugs.size).toBe(articles.length);
  });

  it("resolves every internal /articles/ link across the archive", () => {
    const broken: string[] = [];
    for (const article of articles) {
      for (const href of internalLinks(article)) {
        const slug = href.replace("/articles/", "");
        if (!allSlugs.has(slug)) broken.push(`${article.slug} → ${href}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("gives every cluster 14 article at least 3 working internal links", () => {
    for (const article of cluster14) {
      expect(article, "missing article").toBeDefined();
      if (!article) continue;
      const links = internalLinks(article).filter((href) => allSlugs.has(href.replace("/articles/", "")));
      expect(new Set(links).size, `${article.slug} internal links`).toBeGreaterThanOrEqual(3);
    }
  });

  it("keeps SEO metadata, hero images and reading times within range", () => {
    for (const article of cluster14) {
      if (!article) continue;
      expect(article.excerpt.length, `${article.slug} excerpt`).toBeLessThanOrEqual(155);
      expect((article.seoTitle ?? "").length, `${article.slug} seoTitle`).toBeLessThanOrEqual(60);
      expect(words(article.directAnswer ?? ""), `${article.slug} direct answer`).toBeGreaterThanOrEqual(40);
      expect(words(article.directAnswer ?? ""), `${article.slug} direct answer`).toBeLessThanOrEqual(60);
      expect(article.reviewedBy).toBe("Dr. Zoya Arshad");
      expect(article.reviewedDate).toBeTruthy();
      expect(article.readMinutes).toBeGreaterThanOrEqual(4);
      expect(article.clinicalWarning?.length ?? 0).toBeGreaterThan(50);
      expect(existsSync(path.join(process.cwd(), "public", article.image))).toBe(true);
    }
  });

  it("gives every cluster 14 article at least 4 references, all with a real link", () => {
    for (const article of cluster14) {
      if (!article) continue;
      expect(article.references.length, `${article.slug} references`).toBeGreaterThanOrEqual(4);
      for (const reference of article.references) {
        expect(reference, `${article.slug} reference link`).toMatch(/https:\/\//);
      }
    }
  });

  it("lists every cluster 14 URL in the sitemap and AI search files", () => {
    const sitemap = readPublic("sitemap.xml");
    const llms = readPublic("llms.txt");
    const llmsFull = readPublic("llms-full.txt");
    for (const slug of cluster14Slugs) {
      const url = `/articles/${slug}`;
      expect(sitemap.includes(url), `sitemap missing ${slug}`).toBe(true);
      expect(llms.includes(url), `llms.txt missing ${slug}`).toBe(true);
      expect(llmsFull.includes(url), `llms-full.txt missing ${slug}`).toBe(true);
    }
    expect(llms).toContain(`Published articles: ${articles.length}`);
  });
});
