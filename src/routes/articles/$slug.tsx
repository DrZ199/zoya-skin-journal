import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronDown, ShieldAlert } from "lucide-react";
import { ArticleCard, AuthorLine, Eyebrow } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";

import { listArticles, readArticle } from "@/features/journal.functions";

export const Route = createFileRoute("/articles/$slug")({
  loader: async ({ params }) => {
    const [article, articles] = await Promise.all([
      readArticle({ data: params.slug }),
      listArticles(),
    ]);
    if (!article) throw notFound();
    return { article, articles };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.article.title ?? "Article"} | Dr. Zoya Journal` },
      {
        name: "description",
        content:
          loaderData?.article.excerpt ?? "Evidence-informed skin health and aesthetic medicine.",
      },
      { property: "og:title", content: loaderData?.article.title ?? "Dr. Zoya Journal" },
      {
        property: "og:description",
        content:
          loaderData?.article.excerpt ??
          "Thoughtful reading for a more informed relationship with your skin.",
      },
      { property: "og:type", content: "article" },
      ...(loaderData
        ? [
            { property: "og:image", content: loaderData.article.image },
            { name: "author", content: loaderData.article.author ?? "Dr. Zoya Arshad" },
            { name: "twitter:title", content: loaderData.article.title },
            { name: "twitter:description", content: loaderData.article.excerpt },
          ]
        : [{ name: "robots", content: "noindex" }]),
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticleDetail,
});

function ArticleDetail() {
  const { article, articles } = Route.useLoaderData();
  const related = articles
    .filter((item) => item.slug !== article.slug && item.topic === article.topic)
    .slice(0, 2);
  const more = (
    related.length ? related : articles.filter((item) => item.slug !== article.slug)
  ).slice(0, 2);
  return (
    <article className="article-page">
      <div className="article-topline">
        <Link to="/articles">
          <ArrowLeft aria-hidden="true" /> All stories
        </Link>
        <span>{article.category}</span>
      </div>
      <header className="article-header">
        <Eyebrow>
          {article.topic} <span aria-hidden="true">·</span> {article.readMinutes} min read
        </Eyebrow>
        <h1>{article.title}</h1>
        <p className="article-deck">{article.excerpt}</p>
        <div className="article-meta">
          <AuthorLine name={article.author} qualification={article.authorCredentials} />
          <span className="review-badge">
            <ShieldAlert aria-hidden="true" />{" "}
            {article.reviewedDate ? "Medically reviewed" : "Medical review required"}
          </span>
        </div>
        <p className="review-date">
          {article.reviewedDate
            ? `Reviewed ${article.reviewedDate}`
            : "Clinical review date unavailable."}
        </p>
      </header>
      <img className="article-hero-image" src={article.image} alt="" />
      <aside className="medical-note">
        <strong>A note on medical information</strong>
        <p>{medicalNotice}</p>
      </aside>
      <div className="article-reading-layout">
        <aside className="contents-card">
          <strong>In this story</strong>
          <nav aria-label="Table of contents">
            {article.sections.map((section) => (
              <a href={`#${section.id}`} key={section.id}>
                {section.title}
              </a>
            ))}
            <a href="#references">References</a>
          </nav>
        </aside>
        <div className="article-body">
          {article.sections.map((section) => (
            <section id={section.id} key={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.quote && (
                <blockquote>
                  {section.quote}
                  <span>— Dr. Zoya Arshad</span>
                </blockquote>
              )}
            </section>
          ))}
          <details className="references-details" id="references">
            <summary>
              <span>Evidence & further reading</span>
              <ChevronDown aria-hidden="true" />
            </summary>
            <ol>
              {article.references.map((reference) => (
                <li key={reference}>{reference}</li>
              ))}
            </ol>
          </details>
          <div className="article-signoff">
            <AuthorLine name={article.author} qualification={article.authorCredentials} />
          </div>
        </div>
      </div>
      <div className="article-ad-note">
        A considered partnership could be featured here <span>·</span> Sponsorship enquiries welcome
      </div>
      <section className="related-reading">
        <div className="section-heading">
          <div>
            <Eyebrow>CONTINUE READING</Eyebrow>
            <h2>More to explore</h2>
          </div>
          <Link to="/articles" className="text-link">
            All journal stories <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="related-grid">
          {more.map((item) => (
            <ArticleCard key={item.slug} article={item} />
          ))}
        </div>
      </section>
    </article>
  );
}
