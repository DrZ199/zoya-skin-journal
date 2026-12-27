import { createClient } from "@supabase/supabase-js";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import fallbackImage from "@/assets/skincare-journal-hero.png";
import { articles, resolvePillar, type Article } from "@/data/editorial";
import type { Database } from "@/integrations/supabase/types";
import { canRequestConsultationOn } from "@/lib/consultation-date";

function publicClient(url: string, key: string) {
  return createClient<Database>(url, key, {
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
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

const fields = "slug,title,excerpt,topic,cover_image,read_minutes,published_at";
type Summary = Pick<
  Database["public"]["Tables"]["articles"]["Row"],
  "slug" | "title" | "excerpt" | "topic" | "cover_image" | "read_minutes" | "published_at"
>;

function date(value: string | null) {
  return value
    ? new Intl.DateTimeFormat("en-US", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(value))
    : "";
}

function summary(row: Summary): Article {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    topic: row.topic,
    category: row.topic,
    pillar: resolvePillar(row.slug, row.topic, row.topic),
    image: /^https:\/\//i.test(row.cover_image) ? row.cover_image : fallbackImage,
    readMinutes: row.read_minutes,
    date: date(row.published_at),
    sections: [],
    references: [],
  };
}

function newestFirst(items: Article[]) {
  const timestamp = (item: Article) => Date.parse(item.date) || 0;
  return [...items].sort((a, b) => timestamp(b) - timestamp(a) || a.slug.localeCompare(b.slug, "en"));
}

export const listArticles = createServerFn().handler(async () => {
  try {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Cloud connection is unavailable.");
    const client = publicClient(url, key);
    const published: Article[] = [];
    const pageSize = 200;
    for (let offset = 0; ; offset += pageSize) {
      const { data, error } = await client
        .from("articles")
        .select(fields)
        .eq("status", "published")
        .order("published_at", { ascending: false, nullsFirst: false })
        .order("slug")
        .range(offset, offset + pageSize - 1)
        .abortSignal(AbortSignal.timeout(5000));
      if (error) throw error;
      published.push(...data.filter((row) => row.slug !== "laser-hair-removal-brown-skin-pakistan").map(summary));
      if (data.length < pageSize) break;
    }
    const slugs = new Set(published.map((article) => article.slug));
    return newestFirst([...published.map((article) => articles.find((entry) => entry.primaryKeyword && entry.slug === article.slug) ?? article), ...articles.filter((article) => !slugs.has(article.slug))]);
  } catch {
    console.warn("Published Cloud journal is unavailable. Showing the journal archive.");
    return newestFirst(articles);
  }
});

export const readArticle = createServerFn()
  .validator(z.string().min(1).max(200))
  .handler(async ({ data: slug }) => {
    const archived = articles.find((article) => article.slug === slug);
    // Version-controlled clinical cluster is the authoritative source until CMS parity is approved.
    if (archived?.primaryKeyword) return archived;
    try {
      const url = process.env["SUPABASE_URL"];
      const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
      if (!url || !key) throw new Error("Cloud connection is unavailable.");
      const { data, error } = await publicClient(url, key)
        .from("articles")
        .select(
          `${fields},body_markdown,source_references,author_name,author_credentials,reviewed_at`,
        )
        .eq("status", "published")
        .eq("slug", slug)
        .abortSignal(AbortSignal.timeout(5000))
        .maybeSingle();
      if (error) throw error;
      if (!data) return archived ?? null;
      const sections: Article["sections"] = [
        { id: "introduction", title: "Overview", paragraphs: [] },
      ];
      for (const block of data.body_markdown.trim().split(/(?=^#{1,6}\s)|\n\s*\n/m)) {
        const [heading, ...rest] = block.trim().split("\n");
        const title = heading?.match(/^#{1,6}\s+(.+)/)?.[1];
        if (title) {
          sections.push({ id: `section-${sections.length}`, title, paragraphs: [] });
          if (rest.join("\n").trim()) sections.at(-1)?.paragraphs.push(rest.join("\n").trim());
        } else if (block.trim()) {
          sections.at(-1)?.paragraphs.push(block.trim());
        }
      }
      return {
        ...summary(data),
        sections: sections.filter((section, index) => index || section.paragraphs.length),
        references: data.source_references,
        author: data.author_name,
        authorCredentials: data.author_credentials,
        reviewedDate: date(data.reviewed_at),
      } satisfies Article;
    } catch {
      console.warn("Published Cloud article is unavailable. Checking the journal archive.");
      return archived ?? null;
    }
  });

const consultationSchema = z
  .object({
    id: z.uuid(),
    name: z.string().trim().min(2).max(100),
    email: z.email().max(254),
    phone: z
      .string()
      .trim()
      .max(30)
      .regex(/^[0-9+() .-]*$/),
    concern: z.enum([
      "Skin health or a condition",
      "Aesthetic treatment guidance",
      "Laser consultation",
      "Holistic skin and nutrition",
      "Something else",
    ]),
    skinType: z.string().trim().max(100),
    treatments: z.string().trim().max(1000),
    contact: z.enum(["Email", "Phone call", "WhatsApp"]),
    note: z.string().trim().max(1500),
    date: z.iso.date(),
    time: z.enum(["Morning", "Afternoon", "Evening", "Any time"]),
  })
  .refine((data) => data.contact === "Email" || data.phone.replace(/\D/g, "").length >= 7);

export const submitConsultation = createServerFn({ method: "POST" })
  .validator(consultationSchema)
  .handler(async ({ data }) => {
    const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Karachi" }).format();
    if (!canRequestConsultationOn(data.date, today)) {
      throw new Error("Choose today or a future date.");
    }
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Your enquiry could not be saved.");
    const { error } = await publicClient(url, key)
      .from("consultation_requests")
      .insert({
        id: data.id,
        contact_name: data.name,
        contact_email: data.email,
        contact_phone: data.phone,
        consultation_type: data.concern,
        preferred_date: data.date,
        preferred_time_window: data.time,
        note: [
          `Contact preference: ${data.contact}`,
          data.skinType && `Skin type: ${data.skinType}`,
          data.treatments && `Previous treatments: ${data.treatments}`,
          data.note,
        ]
          .filter(Boolean)
          .join("\n"),
      });
    if (error && error.code !== "23505") throw new Error("Your enquiry could not be saved.");
    return { saved: true };
  });
