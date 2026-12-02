import { isNotFound } from "@tanstack/react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { articles } from "@/data/editorial";
import { Route as ArticleRoute } from "@/routes/articles/$slug";
import { Route as ConditionRoute } from "@/routes/conditions/$slug";
import { Route as TreatmentRoute } from "@/routes/treatments/$slug";

const { readArticle, listArticles } = vi.hoisted(() => ({
  readArticle: vi.fn(),
  listArticles: vi.fn(),
}));
vi.mock("@/features/journal.functions", () => ({ readArticle, listArticles }));

type Loader = (args: { params: { slug: string } }) => unknown;
const loadArticle = ArticleRoute.options.loader as unknown as Loader;
const loadCondition = ConditionRoute.options.loader as unknown as Loader;
const loadTreatment = TreatmentRoute.options.loader as unknown as Loader;
const missing = "missing-regression-test-slug";

describe("Detail route resilience", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    listArticles.mockResolvedValue(articles);
  });

  it("uses a router 404 for an unknown article", async () => {
    readArticle.mockResolvedValue(null);
    await expect(Promise.resolve().then(() => loadArticle({ params: { slug: missing } })))
      .rejects.toSatisfy(isNotFound);
  });

  it("uses the archive if both server calls reject", async () => {
    readArticle.mockRejectedValue(new Error("offline"));
    listArticles.mockRejectedValue(new Error("offline"));
    const archived = articles[0]!;
    await expect(loadArticle({ params: { slug: archived.slug } })).resolves.toEqual({
      article: archived,
      articles,
    });
  });

  it("uses a router 404 if the server fails and no archive matches", async () => {
    readArticle.mockRejectedValue(new Error("offline"));
    await expect(Promise.resolve().then(() => loadArticle({ params: { slug: missing } })))
      .rejects.toSatisfy(isNotFound);
  });

  it.each([loadCondition, loadTreatment])("uses a router 404 for unknown local detail routes", (loader) => {
    try {
      loader({ params: { slug: missing } });
      throw new Error("Expected a router 404");
    } catch (error) {
      expect(isNotFound(error)).toBe(true);
    }
  });
});
