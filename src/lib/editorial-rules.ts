export type EditorialRole = "admin" | "reviewer";
export type EditorialReviewDecision = "approved" | "changes_requested";

export function canAccessEditorial(roles: readonly string[]) {
  return roles.includes("admin") || roles.includes("reviewer");
}

export function canManageEditorial(roles: readonly string[]) {
  return roles.includes("admin");
}

export function canReviewArticles(roles: readonly string[]) {
  return roles.includes("admin") || roles.includes("reviewer");
}

export function canSubmitArticleForReview(article: {
  title: string;
  excerpt: string;
  body_markdown: string;
  source_references: readonly string[];
}) {
  return Boolean(
    article.title.trim() &&
      article.excerpt.trim() &&
      article.body_markdown.trim() &&
      article.source_references.some((reference) => reference.trim()),
  );
}

export function isReviewDecisionValid(decision: EditorialReviewDecision, notes: string) {
  return decision === "approved" || notes.trim().length >= 10;
}