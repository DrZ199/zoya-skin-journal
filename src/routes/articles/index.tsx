import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArticleCard, PageIntro } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";

import { listArticles } from "@/features/journal.functions";

const collections = ["Microneedling", "Laser Hair Removal", "Chemical Peels & Melasma", "Prescription Actives & Barrier", "Injectables, Skin Boosters & Biostimulation"] as const;
const allTopics = "All topics";

function displayTopic(topic: string) {
  if (/injectables|bio-remodelling|polynucleotides|skin boosters|neuromodulators|complications & reversal|biostimulators|regenerative aesthetics/i.test(topic)) return collections[4];
  if (/barrier|prescription actives|skin cycling/i.test(topic)) return collections[3];
  switch (topic) {
    case "Chemical Peels":
    case "Chemical Peels & Resurfacing":
      return collections[2];
    case "Laser Hair Reduction":
      return collections[1];
    default:
      return topic;
  }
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
  const { topic: requestedTopic } = Route.useSearch();
  const navigate = Route.useNavigate();
  const topics = [allTopics, ...new Set(articles.map((article) => displayTopic(article.topic)))];
  const topic = requestedTopic && topics.includes(requestedTopic) ? requestedTopic : allTopics;
  const filtered = useMemo(
    () =>
      articles.filter(
        (article) =>
          (topic === allTopics || displayTopic(article.topic) === topic) &&
          `${article.title} ${article.excerpt} ${article.topic} ${displayTopic(article.topic)}`
            .toLowerCase()
            .includes(search.trim().toLowerCase()),
      ),
    [articles, search, topic],
  );

  const browsing = !search.trim() && topic === allTopics;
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
            {collection} <span className="v3-collection-count">{collection === allTopics ? articles.length : articles.filter((a) => displayTopic(a.topic) === collection).length}</span>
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
        <label className="sr-only" htmlFor="library-topic">
          Filter by topic
        </label>
        <select id="library-topic" value={topic} onChange={(event) => {
          const selected = event.target.value;
          setLimit(12);
          void navigate({ search: selected === allTopics ? {} : { topic: selected }, replace: true });
        }}>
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
