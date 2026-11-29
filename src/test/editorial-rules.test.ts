import { describe, expect, it } from "vitest";
import {
  canAccessEditorial,
  canManageEditorial,
  canReviewArticles,
  canSubmitArticleForReview,
  isReviewDecisionValid,
} from "@/lib/editorial-rules";

describe("editorial access rules", () => {
  it("limits management to administrators", () => {
    expect(canManageEditorial(["admin"])).toBe(true);
    expect(canManageEditorial(["reviewer"])).toBe(false);
    expect(canManageEditorial([])).toBe(false);
  });

  it("allows only administrators and reviewers into review tools", () => {
    expect(canAccessEditorial(["admin"])).toBe(true);
    expect(canAccessEditorial(["reviewer"])).toBe(true);
    expect(canAccessEditorial(["reader"])).toBe(false);
    expect(canReviewArticles(["reviewer"])).toBe(true);
    expect(canReviewArticles(["reader"])).toBe(false);
  });

  it("requires a source reference before submission for medical review", () => {
    const article = {
      title: "Barrier care",
      excerpt: "A balanced introduction.",
      body_markdown: "A complete article body.",
      source_references: [] as string[],
    };
    expect(canSubmitArticleForReview(article)).toBe(false);
    expect(canSubmitArticleForReview({ ...article, source_references: ["Clinical guideline"] })).toBe(true);
  });

  it("requires a useful note when requesting changes", () => {
    expect(isReviewDecisionValid("approved", "")).toBe(true);
    expect(isReviewDecisionValid("changes_requested", "Please add a source.")).toBe(true);
    expect(isReviewDecisionValid("changes_requested", "Short")).toBe(false);
  });
});