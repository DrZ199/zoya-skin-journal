import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import {
  canAccessEditorial,
  canManageEditorial,
  canReviewArticles,
  canSubmitArticleForReview,
  isReviewDecisionValid,
  type EditorialRole,
} from "@/lib/editorial-rules";

type EditorialClient = SupabaseClient<Database>;

const articleInputSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(3).max(180).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  excerpt: z.string().trim().min(3).max(400),
  topic: z.string().trim().min(1).max(80),
  cover_image: z
    .string()
    .trim()
    .max(2048)
    .refine((value) => !value || value.startsWith("https://"), "Use a secure image URL or leave it blank."),
  read_minutes: z.number().int().min(1).max(60),
  body_markdown: z.string().max(40000),
  source_references: z.array(z.string().trim().min(1).max(500)).max(30),
});

export type ArticleEditorInput = z.infer<typeof articleInputSchema>;

const reviewSchema = z
  .object({
    articleId: z.string().uuid(),
    decision: z.enum(["approved", "changes_requested"]),
    notes: z.string().trim().max(2000),
  })
  .refine(({ decision, notes }) => isReviewDecisionValid(decision, notes), {
    path: ["notes"],
    message: "Please add a clear note before requesting changes.",
  });

async function getEditorialRoles(client: EditorialClient, userId: string): Promise<EditorialRole[]> {
  const { data, error } = await client.from("user_roles").select("role").eq("user_id", userId);
  if (error) throw new Error("We couldn’t verify editorial access for this account.");
  return (data ?? []).map((row) => row.role);
}

async function requireEditorialAccess(client: EditorialClient, userId: string) {
  const roles = await getEditorialRoles(client, userId);
  if (!canAccessEditorial(roles)) throw new Error("This account does not have editorial access.");
  return roles;
}

async function requireAdministrator(client: EditorialClient, userId: string) {
  const roles = await requireEditorialAccess(client, userId);
  if (!canManageEditorial(roles)) throw new Error("Administrator access is required for this action.");
}

export const getEditorialDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const roles = await requireEditorialAccess(context.supabase, context.userId);
    const { data: articles, error: articleError } = await context.supabase
      .from("articles")
      .select(
        "id, slug, title, excerpt, topic, cover_image, read_minutes, body_markdown, source_references, status, submitted_at, reviewed_at, reviewed_by, published_at, created_at, updated_at",
      )
      .order("updated_at", { ascending: false })
      .limit(75);

    if (articleError) throw new Error("The editorial article list couldn’t be loaded.");

    let consultations: Database["public"]["Tables"]["consultation_requests"]["Row"][] = [];
    if (canManageEditorial(roles)) {
      const { data, error } = await context.supabase
        .from("consultation_requests")
        .select("id, contact_name, contact_email, contact_phone, consultation_type, preferred_date, preferred_time_window, note, status, created_at")
        .order("created_at", { ascending: false })
        .limit(75);
      if (error) throw new Error("Consultation enquiries couldn’t be loaded.");
      consultations = data ?? [];
    }

    return {
      roles,
      canManage: canManageEditorial(roles),
      canReview: canReviewArticles(roles),
      articles: articles ?? [],
      consultations,
    };
  });

export const createEditorialArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => articleInputSchema.parse(input))
  .handler(async ({ data, context }) => {
    await requireAdministrator(context.supabase, context.userId);
    const { data: created, error } = await context.supabase
      .from("articles")
      .insert({
        ...data,
        created_by: context.userId,
        updated_by: context.userId,
        status: "draft",
      })
      .select("id")
      .single();
    if (error) throw new Error("The draft couldn’t be saved. Check that its web address is unique.");
    return { id: created.id };
  });

export const saveEditorialArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid(), article: articleInputSchema }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdministrator(context.supabase, context.userId);
    const { data: updated, error } = await context.supabase
      .from("articles")
      .update({
        ...data.article,
        status: "draft",
        submitted_at: null,
        reviewed_by: null,
        reviewed_at: null,
        published_at: null,
        updated_by: context.userId,
      })
      .eq("id", data.id)
      .select("id")
      .maybeSingle();
    if (error || !updated) throw new Error("The article couldn’t be updated.");
    return { id: updated.id };
  });

export const submitEditorialArticleForReview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdministrator(context.supabase, context.userId);
    const { data: article, error: readError } = await context.supabase
      .from("articles")
      .select("title, excerpt, body_markdown, source_references, status")
      .eq("id", data.id)
      .maybeSingle();
    if (readError || !article) throw new Error("This draft couldn’t be found.");
    if (!canSubmitArticleForReview(article)) {
      throw new Error("Add the article text and at least one source reference before medical review.");
    }
    if (article.status !== "draft" && article.status !== "changes_requested") {
      throw new Error("Only a draft or a story with requested changes can enter review.");
    }

    const { data: updated, error } = await context.supabase
      .from("articles")
      .update({ status: "in_review", submitted_at: new Date().toISOString(), updated_by: context.userId })
      .eq("id", data.id)
      .select("id")
      .maybeSingle();
    if (error || !updated) throw new Error("The article couldn’t be sent for review.");
    return { id: updated.id };
  });

export const reviewEditorialArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => reviewSchema.parse(input))
  .handler(async ({ data, context }) => {
    const roles = await requireEditorialAccess(context.supabase, context.userId);
    if (!canReviewArticles(roles)) throw new Error("Reviewer access is required for this action.");
    const { data: reviewedId, error } = await context.supabase.rpc("review_article", {
      p_article_id: data.articleId,
      p_decision: data.decision,
      p_notes: data.notes,
    });
    if (error || !reviewedId) throw new Error("This article is no longer waiting for review.");
    return { id: reviewedId };
  });

export const publishEditorialArticle = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await requireAdministrator(context.supabase, context.userId);
    const { data: published, error } = await context.supabase
      .from("articles")
      .update({ status: "published", published_at: new Date().toISOString(), updated_by: context.userId })
      .eq("id", data.id)
      .eq("status", "approved")
      .select("id")
      .maybeSingle();
    if (error || !published) throw new Error("Only medically approved stories can be published.");
    return { id: published.id };
  });

export const updateConsultationStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z
      .object({
        id: z.string().uuid(),
        status: z.enum(["requested", "reviewing", "scheduled", "completed", "cancelled"]),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    await requireAdministrator(context.supabase, context.userId);
    const { data: updated, error } = await context.supabase
      .from("consultation_requests")
      .update({ status: data.status })
      .eq("id", data.id)
      .select("id")
      .maybeSingle();
    if (error || !updated) throw new Error("The enquiry status couldn’t be updated.");
    return { id: updated.id };
  });