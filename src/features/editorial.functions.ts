import { createMiddleware, createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  canAccessEditorial,
  canManageEditorial,
  canReviewArticles,
  canSubmitArticleForReview,
  isReviewDecisionValid,
} from "@/lib/editorial-rules";

const editorialAccess = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ context, next }) => {
    const { data, error } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId);
    if (error) throw new Error("Editorial access could not be verified.");
    const roles = data.map(({ role }) => role);
    const admin = canManageEditorial(roles);
    if (!canAccessEditorial(roles)) {
      throw new Error("Editorial access is restricted to authorised staff.");
    }
    return next({ context: { admin, roles } });
  });

export const loadWorkspace = createServerFn({ method: "POST" })
  .middleware([editorialAccess])
  .handler(async ({ context: { supabase, admin } }) => {
    const [articles, enquiries, reviews] = await Promise.all([
      supabase.from("articles").select("*").order("updated_at", { ascending: false }),
      admin
        ? supabase
            .from("consultation_requests")
            .select("*")
            .order("created_at", { ascending: false })
        : { data: [], error: null },
      supabase
        .from("article_reviews")
        .select("id,article_id,decision,notes,created_at")
        .order("created_at", { ascending: false }),
    ]);
    if (articles.error || enquiries.error || reviews.error)
      throw new Error("Workspace records could not be loaded.");
    return {
      admin,
      articles: articles.data,
      enquiries: enquiries.data ?? [],
      reviews: reviews.data,
    };
  });

const draft = z.object({
  action: z.literal("draft"),
  id: z.uuid().optional(),
  version: z.string().optional(),
  slug: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(160),
  excerpt: z.string().trim().max(320),
  topic: z.string().trim().min(1).max(80),
  cover_image: z.union([z.literal(""), z.url({ protocol: /^https$/ })]),
  read_minutes: z.number().int().min(1).max(60),
  body_markdown: z.string().trim().max(60000),
  source_references: z.array(z.string().trim().min(1).max(1000)).max(50),
});

const actionSchema = z.discriminatedUnion("action", [
  draft,
  z.object({ action: z.enum(["submit", "publish"]), id: z.uuid(), version: z.string() }),
  z
    .object({
      action: z.literal("review"),
      id: z.uuid(),
      decision: z.enum(["approved", "changes_requested"]),
      notes: z.string().trim().max(4000),
    })
    .refine(({ decision, notes }) => isReviewDecisionValid(decision, notes), {
      path: ["notes"],
      message: "Add a useful note before requesting changes.",
    }),
  z.object({
    action: z.literal("enquiry"),
    id: z.uuid(),
    current: z.enum(["requested", "reviewing", "scheduled", "completed", "cancelled"]),
    status: z.enum(["requested", "reviewing", "scheduled", "completed", "cancelled"]),
  }),
]);

export const saveEditorialAction = createServerFn({ method: "POST" })
  .middleware([editorialAccess])
  .validator(actionSchema)
  .handler(async ({ context: { supabase, admin, userId, roles }, data }) => {
    if (data.action === "review") {
      if (!canReviewArticles(roles)) throw new Error("Reviewer access is required.");
      const { error } = await supabase.rpc("review_article", {
        p_article_id: data.id,
        p_decision: data.decision,
        p_notes: data.notes,
      });
      if (error) throw new Error("Review could not be saved. Refresh the workspace and try again.");
      return;
    }
    if (!admin) throw new Error("Administrator access is required.");
    if (data.action === "enquiry") {
      const { data: row, error } = await supabase
        .from("consultation_requests")
        .update({ status: data.status })
        .eq("id", data.id)
        .eq("status", data.current)
        .select("id")
        .maybeSingle();
      if (error || !row)
        throw new Error("Enquiry could not be updated. Refresh the workspace and try again.");
      return;
    }
    const now = new Date().toISOString();
    if (data.action === "submit") {
      const { data: article, error } = await supabase
        .from("articles")
        .select("title,excerpt,body_markdown,source_references,status")
        .eq("id", data.id)
        .maybeSingle();
      if (error || !article) {
        throw new Error("Draft could not be found. Refresh the workspace and try again.");
      }
      if (
        !canSubmitArticleForReview(article) ||
        (article.status !== "draft" && article.status !== "changes_requested")
      ) {
        throw new Error("Add article text and at least one source reference before medical review.");
      }
    }
    if (data.action === "draft") {
      const { action: _action, id, version, ...fields } = data;
      const values = { ...fields, updated_at: now, updated_by: userId };
      if (!id) {
        const { error } = await supabase.from("articles").insert({ ...values, created_by: userId });
        if (error) throw new Error("Draft could not be created. Check that the slug is unique.");
      } else {
        const { data: row, error } = await supabase
          .from("articles")
          .update(values)
          .eq("id", id)
          .eq("updated_at", version ?? "")
          .in("status", ["draft", "changes_requested"])
          .select("id")
          .maybeSingle();
        if (error || !row)
          throw new Error("Draft could not be saved. Check the slug and refresh the workspace.");
      }
      return;
    }

    const publishing = data.action === "publish";
    const query = supabase
      .from("articles")
      .update({
        updated_by: userId,
        updated_at: now,
        ...(publishing
          ? { status: "published", published_at: now }
          : { status: "in_review", submitted_at: now, reviewed_by: null, reviewed_at: null }),
      })
      .eq("id", data.id)
      .eq("updated_at", data.version);
    const { data: row, error } = await (
      publishing
        ? query
            .eq("status", "approved")
            .not("reviewed_by", "is", null)
            .not("reviewed_at", "is", null)
        : query
            .in("status", ["draft", "changes_requested"])
            .neq("body_markdown", "")
            .neq("excerpt", "")
    )
      .select("id")
      .maybeSingle();
    if (error || !row)
      throw new Error(
        "Article could not advance. Check that the draft is complete and refresh the workspace.",
      );
  });
