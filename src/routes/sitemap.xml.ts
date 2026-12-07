import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { articles } from "@/data/editorial";
import { skinConditions } from "@/data/conditions";

const BASE_URL = "https://www.drzoyaskinaesthetics.com";

const STATIC_ROUTES: ReadonlyArray<{
  path: string;
  priority: string;
  changefreq: string;
}> = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "/editorial", priority: "0.7", changefreq: "monthly" },
  { path: "/about", priority: "0.9", changefreq: "monthly" },
  { path: "/about/qualifications", priority: "0.8", changefreq: "monthly" },
  { path: "/about/medical-review", priority: "0.8", changefreq: "monthly" },
  { path: "/consultation", priority: "0.8", changefreq: "monthly" },
  { path: "/consultation/process", priority: "0.8", changefreq: "monthly" },
  { path: "/articles", priority: "0.9", changefreq: "weekly" },
  { path: "/conditions", priority: "0.8", changefreq: "weekly" },
  { path: "/treatments", priority: "0.8", changefreq: "monthly" },
  { path: "/quiz", priority: "0.7", changefreq: "monthly" },
  { path: "/checker", priority: "0.7", changefreq: "monthly" },
];

const TREATMENT_SLUGS: ReadonlyArray<string> = [
  "chemical-peels",
  "microneedling-cit",
  "ndyag-laser",
  "hydrafacial-barrier-infusion",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlEntry(
  loc: string,
  lastmod: string | undefined,
  changefreq: string,
  priority: string,
): string {
  return [
    "  <url>",
    `    <loc>${escapeXml(loc)}</loc>`,
    ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

function buildSitemapXml(): string {

  const entries: string[] = [];

  for (const route of STATIC_ROUTES) {
    entries.push(
      buildUrlEntry(`${BASE_URL}${route.path || "/"}`, undefined, route.changefreq, route.priority),
    );
  }

  for (const article of articles) {
    entries.push(
      buildUrlEntry(
        `${BASE_URL}/articles/${encodeURIComponent(article.slug)}`,
        undefined,
        "monthly",
        "0.9",
      ),
    );
  }

  for (const condition of skinConditions) {
    entries.push(
      buildUrlEntry(
        `${BASE_URL}/conditions/${encodeURIComponent(condition.slug)}`,
        undefined,
        "monthly",
        "0.8",
      ),
    );
  }

  for (const slug of TREATMENT_SLUGS) {
    entries.push(
      buildUrlEntry(
        `${BASE_URL}/treatments/${encodeURIComponent(slug)}`,
        undefined,
        "monthly",
        "0.8",
      ),
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries.join("\n"),
    "</urlset>",
    "",
  ].join("\n");
}

const serveSitemap = createServerFn({ method: "GET" }).handler(async () => {
  const xml = buildSitemapXml();
  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      "X-Content-Type-Options": "nosniff",
    },
  });
});

export const Route = createFileRoute("/sitemap/xml")({
  head: () => ({
    meta: [{ name: "content-type", content: "application/xml; charset=utf-8" }],
  }),
  loader: async () => {
    return await serveSitemap();
  },
});

export default Route;
