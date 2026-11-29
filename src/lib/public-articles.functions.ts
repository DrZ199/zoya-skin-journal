import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import type { Article } from "@/data/editorial";

function createPublicClient(url: string, key: string) {
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(input instanceof Request ? input.headers : undefined);
        if (init?.headers) {
          new Headers(init.headers).forEach((value, header) => headers.set(header, value));
        }
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
}

function plainText(markdown: string) {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s{0,3}#{1,6}\s*/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*>\s?/gm, "")
    .replace(/[*_`]/g, "")
    .trim();
}

function sectionsFromMarkdown(markdown: string): Article["sections"] {
  const sections: Article["sections"] = [];
  let title = "A considered overview";
  let paragraphs: string[] = [];
  const usedIds = new Set<string>();

  const flush = () => {
    if (!paragraphs.length) return;
    const baseId = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const id = baseId && !usedIds.has(baseId) ? baseId : `section-${sections.length + 1}`;
    usedIds.add(id);
    sections.push({ id, title, paragraphs });
    paragraphs = [];
  };

  for (const block of markdown.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean)) {
    const heading = block.match(/^#{1,3}\s+([^\n]+)(?:\n([\s\S]*))?$/);
    if (heading) {
      flush();
      title = plainText(heading[1] ?? "A considered overview");
      const remainder = heading[2] ? plainText(heading[2]) : "";
      if (remainder) paragraphs.push(remainder);
      continue;
    }
    const text = plainText(block);
    if (text) paragraphs.push(text);
  }
  flush();

  return sections.length ? sections : [{ id: "overview", title: "A considered overview", paragraphs: ["More detail will be added to this story soon."] }];
}

function toArticle(row: Database["public"]["Tables"]["articles"]["Row"]): Article {
  const publishedDate = row.published_at ?? row.created_at;
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    topic: row.topic,
    image: row.cover_image,
    readMinutes: row.read_minutes,
    date: new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(
      new Date(publishedDate),
    ),
    category: row.topic,
    sections: sectionsFromMarkdown(row.body_markdown),
    references: row.source_references,
    reviewedAt: row.reviewed_at,
  };
}

export const getPublishedArticles = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return [];

  const { data, error } = await createPublicClient(url, key)
    .from("articles")
    .select(
      "slug, title, excerpt, topic, cover_image, read_minutes, published_at, created_at, body_markdown, source_references, reviewed_at",
    )
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .limit(100);

  if (error) return [];
  return (data ?? []).map((row) => toArticle({
    ...row,
    id: "",
    created_by: null,
    updated_by: null,
    updated_at: row.created_at,
    author_name: "Dr. Zoya Arshad",
    author_credentials: "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)",
    status: "published",
    submitted_at: null,
    reviewed_by: null,
  }));
});

export const getPublishedArticle = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string().trim().min(1).max(180) }).parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return null;

    const { data: row, error } = await createPublicClient(url, key)
      .from("articles")
      .select(
        "slug, title, excerpt, topic, cover_image, read_minutes, published_at, created_at, body_markdown, source_references, reviewed_at",
      )
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !row) return null;
    return toArticle({
      ...row,
      id: "",
      created_by: null,
      updated_by: null,
      updated_at: row.created_at,
      author_name: "Dr. Zoya Arshad",
      author_credentials: "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)",
      status: "published",
      submitted_at: null,
      reviewed_by: null,
    });
  });