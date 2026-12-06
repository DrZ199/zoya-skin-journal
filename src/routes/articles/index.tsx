import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArticleCard, PageIntro } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";

import { listArticles } from "@/features/journal.functions";

export const Route = createFileRoute("/articles/")({
  loader: () => listArticles(),
  head: () => ({
    meta: [
      { title: "The Journal | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Evidence-informed stories on skin health, aesthetic medicine and holistic wellbeing by Dr. Zoya Arshad.",
      },
      { property: "og:title", content: "The Journal | Dr. Zoya" },
      {
        property: "og:description",
        content: "Thoughtful reading for a more informed relationship with your skin.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticleLibrary,
});

function ArticleLibrary() {
  const articles = Route.useLoaderData();
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All topics");
  const topics = ["All topics", ...Array.from(new Set(articles.map((article) => article.topic)))];
  const filtered = useMemo(
    () =>
      articles.filter(
        (article) =>
          (topic === "All topics" || article.topic === topic) &&
          `${article.title} ${article.excerpt} ${article.topic}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [articles, search, topic],
  );

  const browsing = !search.trim() && topic === "All topics";
  const newest = browsing ? filtered.slice(0, 3) : [];
  const remaining = filtered.slice(newest.length);

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="THE JOURNAL · ISSUE NO. 01"
        title="Skin, in context."
        description="A growing collection of considered, clinician-led stories. Grounded in evidence, written with care."
      />
      <section className="library-tools" aria-label="Find a journal article">
        <label className="library-search">
          <span className="sr-only">Search journal articles</span>
          <input
            type="search"
            placeholder="Search the journal…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="sr-only" htmlFor="library-topic">
          Filter by topic
        </label>
        <select id="library-topic" value={topic} onChange={(event) => setTopic(event.target.value)}>
          {topics.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <span className="result-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "story" : "stories"}
        </span>
      </section>
      {newest.length > 0 && (
        <section className="journal-shelf" aria-labelledby="newly-published">
          <h2 id="newly-published">Newly published</h2>
          <div className="library-grid">{newest.map((article) => (
            <ArticleCard key={article.slug} article={article} showDate />
          ))}</div>
        </section>
      )}
      {browsing && remaining.length > 0 && <h2 className="journal-archive-heading">More from the journal</h2>}
      <section className="library-grid" aria-label={browsing ? "More from the journal" : "Search results"}>
        {remaining.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
        {!filtered.length && (
          <p className="empty-results">No stories match your search yet. Try a different phrase.</p>
        )}
      </section>
      <aside className="medical-note">
        <strong>A note on medical information</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
