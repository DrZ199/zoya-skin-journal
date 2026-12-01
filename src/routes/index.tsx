import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, Instagram, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import portraitCover from "@/assets/home-cover-portrait.webp";
import studioCover from "@/assets/home-cover-studio.webp";
import nutritionImage from "@/assets/nutrition-story.png";
import {
  ArticleCard,
  AuthorLine,
  ConsultationCta,
  Eyebrow,
  SectionHeading,
} from "@/components/editorial";
import { conditions, credentials, instagramUrl } from "@/data/editorial";

import { listArticles } from "@/features/journal.functions";

export const Route = createFileRoute("/")({
  loader: () => listArticles(),
  head: () => ({
    meta: [
      { title: "Dr. Zoya | A Thoughtful Journal for Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Explore thoughtful, evidence-informed perspectives on skin health, aesthetic medicine and holistic wellbeing with Dr. Zoya Arshad.",
      },
      { property: "og:title", content: "A thoughtful journal for skin & aesthetics" },
      {
        property: "og:description",
        content:
          "Clinical perspective, considered care, and a more thoughtful relationship with your skin.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://drzoyaskinaesthetics.com/" }],
  }),
  component: HomePage,
});

const covers = [
  { src: portraitCover, alt: "Side profile of a woman in soft window light", caption: "Clinical Dermatology & Laser Aesthetics" },
  { src: studioCover, alt: "Frosted skincare bottle on a limestone tray", caption: "Precision Melanin-Safe Protocols" },
  { src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=2200&q=85", alt: "Calm editorial still life of premium skincare bottles", caption: "Evidence-Led Skin Health" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=2200&q=85", alt: "Refined clinical treatment room prepared for an aesthetic consultation", caption: "Considered, Personalised Care" },
] as const;

function HomePage() {
  const [cover, setCover] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const photo = covers[cover] ?? covers[0];

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setCover((current) => (current + 1) % covers.length), 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const moveCover = (direction: 1 | -1) => setCover((current) => (current + direction + covers.length) % covers.length);
  const articles = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All topics");
  const topics = ["All topics", ...Array.from(new Set(articles.map((article) => article.topic)))];
  const filtered = useMemo(
    () =>
      articles.filter((article) => {
        const matchesTopic = topic === "All topics" || article.topic === topic;
        const matchesQuery = `${article.title} ${article.excerpt} ${article.topic}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesTopic && matchesQuery;
      }),
    [articles, query, topic],
  );
  const matchingConditions = useMemo(
    () =>
      query.trim()
        ? conditions.filter((condition) =>
            `${condition.name} ${condition.description} ${condition.topic}`
              .toLowerCase()
              .includes(query.toLowerCase()),
          )
        : [],
    [query],
  );

  return (
    <div className="home-page">
      <section className="hero-cover hero-carousel" aria-labelledby="cover-title" aria-roledescription="carousel" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onFocusCapture={() => setIsPaused(true)} onBlurCapture={() => setIsPaused(false)} onTouchStart={(event) => { swipeStart.current = event.touches[0]?.clientX ?? null; }} onTouchEnd={(event) => { const start = swipeStart.current; const end = event.changedTouches[0]?.clientX; if (start !== null && end !== undefined && Math.abs(end - start) > 40) moveCover(end < start ? 1 : -1); swipeStart.current = null; }}>
        {covers.map((item, index) => <img key={item.alt} className={`hero-carousel-slide${cover === index ? " is-active" : ""}`} src={item.src} alt={cover === index ? item.alt : ""} aria-hidden={cover !== index} fetchPriority={index === 0 ? "high" : "auto"} />)}
        <div className="hero-overlay" />
        <div className="hero-copy">
          <p className="hero-kicker">{photo.caption}</p>
          <h1 id="cover-title">
            Good skin begins with <em>understanding.</em>
          </h1>
          <p className="hero-description">
            A considered guide to skin health, aesthetic medicine and the small rituals that help
            you feel at home in your skin.
          </p>
          <div className="hero-cta-row">
            <Link to="/articles" className="button button-ivory">
              Explore the journal <ArrowRight aria-hidden="true" />
            </Link>
            <span className="hero-byline">Curated by Dr. Zoya Arshad</span>
          </div>
        </div>
        <div className="hero-photo-picker" role="tablist" aria-label="Hero slides">
          {covers.map((item, index) => (
            <button
              key={item.alt}
              type="button"
              role="tab"
              aria-label={`Show slide ${index + 1}: ${item.caption}`}
              aria-selected={cover === index}
              onClick={() => setCover(index)}
            />
          ))}
        </div>
      </section>

      <section className="section-shell editorial-intro">
        <div>
          <Eyebrow>THE JOURNAL</Eyebrow>
          <h2>
            A little more insight.
            <br />
            <em>A lot more intention.</em>
          </h2>
        </div>
        <p>
          Thoughtful, clinician-led stories to help you navigate skin health with greater
          clarity—grounded in evidence, never in pressure.
        </p>
      </section>

      <section className="section-shell stories-section">
        <SectionHeading
          eyebrow="IN THIS ISSUE"
          title="Stories for your skin"
          linkTo="/articles"
          linkText="All journal articles"
        />
        <div className="story-grid">
          {articles.slice(0, 3).map((article, index) => (
            <ArticleCard key={article.slug} article={article} featured={index === 0} />
          ))}
        </div>
      </section>

      <section className="section-shell discovery-section" id="discover">
        <SectionHeading
          eyebrow="A PLACE TO BEGIN"
          title="What’s on your mind?"
          linkTo="/conditions"
          linkText="Browse all concerns"
        />
        <form
          className="discovery-controls"
          onSubmit={(event) => event.preventDefault()}
          role="search"
        >
          <label className="search-box">
            <Search aria-hidden="true" />
            <span className="sr-only">Search articles and skin concerns</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search skin concerns, guides, stories…"
            />
          </label>
          <label className="sr-only" htmlFor="topic-filter">
            Filter journal stories by topic
          </label>
          <select
            id="topic-filter"
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            {topics.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </form>
        <div className="discovery-results" aria-live="polite">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
          {matchingConditions.map((condition) => (
            <Link to="/conditions" className="concern-result" key={condition.name}>
              <span className="concern-result-mark">A–Z</span>
              <span>
                <strong>{condition.name}</strong>
                <small>{condition.description}</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
          {!filtered.length && !matchingConditions.length && (
            <p className="empty-results">
              No stories or skin concerns found. Try another search or topic.
            </p>
          )}
        </div>
        <div className="discovery-tags">
          {conditions.map((condition) => (
            <Link to="/conditions" key={condition.name}>
              {condition.name}
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section-shell conditions-section">
        <SectionHeading
          eyebrow="THE SKIN LIBRARY"
          title="Clearer answers, at your pace"
          linkTo="/conditions"
          linkText="Explore the A–Z library"
        />
        <div className="condition-grid">
          {conditions.map((condition) => (
            <Link className="condition-tile" to="/conditions" key={condition.name}>
              <span className="condition-initial">{condition.letter}</span>
              <span>
                <strong>{condition.name}</strong>
                <small>{condition.description}</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
        <div className="treatment-teaser">
          <div>
            <Eyebrow>CARE, EXPLAINED</Eyebrow>
            <h3>Curious about a treatment?</h3>
            <p>
              Explore clear, balanced guides to aesthetic procedures—what to ask, what to expect and
              how to make an informed choice.
            </p>
          </div>
          <Link to="/treatments" className="text-link">
            Read treatment guides <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="doctor-feature">
        <div className="doctor-photo">
          <img src={nutritionImage} alt="Warm, natural light across a calm botanical still life" />
          <span className="photo-caption">A considered approach to skin health</span>
        </div>
        <div className="doctor-copy">
          <Eyebrow>A NOTE FROM YOUR EDITOR</Eyebrow>
          <h2>
            Care starts with
            <br />
            <em>being understood.</em>
          </h2>
          <p>
            Dr. Zoya Arshad brings together clinical practice, aesthetic medicine and a holistic
            view of wellbeing. This journal is a place for clear answers, thoughtful questions and
            care that feels like your own.
          </p>
          <AuthorLine />
          <p className="credentials">{credentials}</p>
          <div className="doctor-links">
            <Link to="/about" className="button button-dark">
              Meet Dr. Zoya <ArrowRight aria-hidden="true" />
            </Link>
            <a className="social-link" href={instagramUrl} target="_blank" rel="noreferrer">
              <Instagram aria-hidden="true" /> Follow along
            </a>
          </div>
        </div>
      </section>

      <div className="ad-slot">
        <span>INDEPENDENT EDITORIAL</span>
        <span>Room for a considered partnership</span>
        <span>ADVERTISE WITH US · COMING SOON</span>
      </div>
      <section className="section-shell values-section">
        <div>
          <Eyebrow>OUR EDITORIAL PROMISE</Eyebrow>
          <h2>
            Less noise.
            <br />
            <em>More knowing.</em>
          </h2>
        </div>
        <div className="values-list">
          <div>
            <span>01</span>
            <p>
              <strong>Evidence over trends</strong>We make space for nuance and trusted sources.
            </p>
            <Check aria-hidden="true" />
          </div>
          <div>
            <span>02</span>
            <p>
              <strong>Care without pressure</strong>Your questions deserve a thoughtful, unhurried
              answer.
            </p>
            <Check aria-hidden="true" />
          </div>
          <div>
            <span>03</span>
            <p>
              <strong>Every skin is individual</strong>Education informs care—it never replaces it.
            </p>
            <Check aria-hidden="true" />
          </div>
        </div>
      </section>
      <ConsultationCta />
      <Link className="back-to-discover" to="/articles">
        <ArrowDown aria-hidden="true" /> Take a moment, find your next read
      </Link>
    </div>
  );
}
