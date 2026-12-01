// ─────────────────────────────────────────────────────────────────────────
// /sitemap.xml
// Dynamic XML sitemap served by TanStack Start.
//
// Pattern: a createServerFn ("GET") builds the XML and returns it as a
// Response with Content-Type: application/xml. The route's loader invokes
// the server function; when a loader returns a Response, TanStack Start
// streams it through verbatim (no HTML document wrapping), which is what
// we need for a raw XML asset at a clean URL.
//
// If your TanStack Start version prefers dedicated API routes, move the
// createServerFn body into src/routes/api/sitemap.xml.ts using
// createAPIFileRoute instead — the XML builder below is reusable.
// ─────────────────────────────────────────────────────────────────────────

import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { articles } from "@/data/editorial";
import { skinConditions } from "@/data/conditions";

const BASE_URL = "https://drzoyaskinaesthetics.com";

const STATIC_ROUTES: ReadonlyArray<{
  path: string;
  priority: string;
  changefreq: string;
}> = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/articles", priority: "0.9", changefreq: "weekly" },
  { path: "/conditions", priority: "0.8", changefreq: "weekly" },
  { path: "/treatments", priority: "0.8", changefreq: "monthly" },
  { path: "/consultation", priority: "0.8", changefreq: "monthly" },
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
  lastmod: string,
  changefreq: string,
  priority: string,
): string {
  return [
    "  <url>",
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    `    <changefreq>${changefreq}</changefreq>`,
    `    <priority>${priority}</priority>`,
    "  </url>",
  ].join("\n");
}

function buildSitemapXml(): string {
  const today = new Date().toISOString().split("T")[0] ?? "";
  const entries: string[] = [];

  for (const route of STATIC_ROUTES) {
    entries.push(
      buildUrlEntry(`${BASE_URL}${route.path}`, today, route.changefreq, route.priority),
    );
  }

  for (const article of articles) {
    entries.push(
      buildUrlEntry(
        `${BASE_URL}/articles/${encodeURIComponent(article.slug)}`,
        today,
        "monthly",
        "0.9",
      ),
    );
  }

  for (const condition of skinConditions) {
    entries.push(
      buildUrlEntry(
        `${BASE_URL}/conditions/${encodeURIComponent(condition.slug)}`,
        today,
        "monthly",
        "0.8",
      ),
    );
  }

  for (const slug of TREATMENT_SLUGS) {
    entries.push(
      buildUrlEntry(
        `${BASE_URL}/treatments/${encodeURIComponent(slug)}`,
        today,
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

export const Route = createFileRoute("/sitemap.xml")({
  head: () => ({
    meta: [{ name: "content-type", content: "application/xml; charset=utf-8" }],
  }),
  loader: async () => {
    return await serveSitemap();
  },
});

export default Route;
