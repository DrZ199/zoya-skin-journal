import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArticleCard, PageIntro } from "@/components/editorial";
import { medicalNotice, clinicalPillars } from "@/data/editorial";

import { listArticles } from "@/features/journal.functions";

const collections = clinicalPillars;
const allTopics = "All topics";

function displayTopic(topic: string) {
  const match = collections.find((c) => c === topic);
  return match ?? topic;
}

function pillarOf(article: { pillar?: string; topic: string }) {
  return article.pillar ?? displayTopic(article.topic);
}

export const Route = createFileRoute("/articles/")({
  validateSearch: (search: Record<string, unknown>): { topic?: string } =>
    typeof search["topic"] === "string" ? { topic: displayTopic(search["topic"]) } : {},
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
      { property: "og:type", content: "website" },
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
  const [limit, setLimit] = useState(12);
  const [alphabetical, setAlphabetical] = useState(false);
  const { topic: requestedTopic } = Route.useSearch();
  const navigate = Route.useNavigate();
  const topics = [allTopics, ...collections];
  const topic = requestedTopic && topics.includes(requestedTopic) ? requestedTopic : allTopics;
  const counts = useMemo(() => {
    const tally: Record<string, number> = { [allTopics]: articles.length };
    for (const article of articles) {
      const pillar = pillarOf(article);
      tally[pillar] = (tally[pillar] ?? 0) + 1;
    }
    return tally;
  }, [articles]);
  const filtered = useMemo(() => {
    const matches = articles.filter(
      (article) =>
        (topic === allTopics || pillarOf(article) === topic) &&
        `${article.title} ${article.excerpt} ${pillarOf(article)}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
    );
    return alphabetical
      ? [...matches].sort((a, b) => a.title.localeCompare(b.title, "en"))
      : matches;
  }, [articles, search, topic, alphabetical]);

  const browsing = !search.trim() && topic === allTopics && !alphabetical;
  const newest = browsing ? filtered.slice(0, 3) : [];
  const remaining = filtered.slice(newest.length);

  return (
    <div className="page-wrap v3-journal">
      <PageIntro
        eyebrow="THE CLINICAL JOURNAL"
        title="Skin science, in context."
        description="A growing collection of considered, clinician-led stories. Grounded in evidence, written with care."
      />
      <nav className="discovery-tags" aria-label="Journal collections">
        {[allTopics, ...collections].map((collection) => (
          <Link
            key={collection}
            to="/articles"
            search={collection === allTopics ? {} : { topic: collection }}
            aria-current={topic === collection ? "page" : undefined}
            onClick={() => { setSearch(""); setLimit(12); }}
          >
            {collection} <span className="v3-collection-count">{counts[collection] ?? 0}</span>
          </Link>
        ))}
      </nav>
      <section className="library-tools" aria-label="Find a journal article">
        <label className="library-search">
          <span className="sr-only">Search journal articles</span>
          <input
            type="search"
            placeholder="Search the journal…"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setLimit(12); }}
          />
        </label>
        <span className="result-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "story" : "stories"}
        </span>
        <button
          type="button"
          className="library-sort"
          aria-pressed={alphabetical}
          onClick={() => {
            setAlphabetical((value) => !value);
            setLimit(12);
            void navigate({ search: topic === allTopics ? {} : { topic }, replace: true });
          }}
        >
          {alphabetical ? "Sort: A–Z" : "Sort: Latest"}
        </button>
      </section>
      {newest.length > 0 && (
        <section className="journal-shelf" aria-labelledby="recent-publications">
          <h2 id="recent-publications">Recent Publications</h2>
          <div className="library-grid">{newest.map((article) => (
            <ArticleCard key={article.slug} article={article} showDate />
          ))}</div>
        </section>
      )}
      {browsing && remaining.length > 0 && <h2 className="journal-archive-heading">More from the journal</h2>}
      <section className="library-grid" aria-label={browsing ? "More from the journal" : "Search results"}>
        {remaining.slice(0, limit).map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
        {!filtered.length && (
          <p className="empty-results">No stories match your search yet. Try a different phrase.</p>
        )}
      </section>
      {remaining.length > limit && <div className="v3-load-more"><button type="button" className="button button-dark" onClick={() => setLimit((n) => n + 12)}>Load more articles</button><p>Showing {newest.length + Math.min(limit, remaining.length)} of {filtered.length} stories</p></div>}
      <aside className="medical-note">
        <strong>A note on medical information</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
