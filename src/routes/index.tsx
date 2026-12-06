import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, Instagram, Search } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import portraitCover from "@/assets/home-cover-portrait.webp";
import studioCover from "@/assets/home-cover-studio.webp";
import barrierImage from "@/assets/barrier-story.png";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import {
  ArticleCard,
  ConsultationCta,
  Eyebrow,
  SectionHeading,
} from "@/components/editorial";
import { conditions, instagramUrl } from "@/data/editorial";

import homeCss from "../home-editorial.css?url";

import { listArticles } from "@/features/journal.functions";

export const Route = createFileRoute("/")({
  loader: () => listArticles(),
  head: () => ({
    links: [
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600;700&display=swap" },
      { rel: "stylesheet", href: homeCss },
    ],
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
  }),
  component: HomePage,
});

type Slide = {
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
};

const slides: ReadonlyArray<Slide> = [
  {
    src: portraitCover,
    alt: "Side profile of a woman in soft window light",
    caption: "Clinical Dermatology & Laser Aesthetics",
    subcaption: "Evidence-informed care for every skin tone",
  },
  {
    src: studioCover,
    alt: "Frosted skincare bottle on a limestone tray",
    caption: "Precision Melanin-Safe Protocols",
    subcaption: "Fitzpatrick III–VI specialist approach",
  },
  {
    src: barrierImage,
    alt: "Warm botanical still life in natural light",
    caption: "Holistic Skin & Barrier Health",
    subcaption: "Where nutrition meets dermatology",
  },
];

const SLIDE_INTERVAL = 6000;

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(nextSlide, SLIDE_INTERVAL);
    return () => window.clearInterval(timer);
  }, [isPaused, nextSlide]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    },
    [nextSlide, prevSlide],
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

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
      {/* ── Hero carousel ── */}
      <section
        className="hero-cover hero-carousel"
        aria-labelledby="cover-title"
        aria-roledescription="carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        tabIndex={0}
      >
        <div className="hero-slides">
          {slides.map((slide, index) => (
            <div
              key={slide.alt}
              className={`hero-slide${index === currentSlide ? " active" : ""}`}
              aria-hidden={index !== currentSlide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
        <div className="hero-overlay" />

        <div className="hero-copy">
          <p className="hero-kicker">THE SKIN JOURNAL</p>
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

        <div className="hero-caption-overlay" aria-live="polite">
          <div key={currentSlide} className="hero-caption-inner">
            <p className="hero-caption-title">{slides[currentSlide]?.caption}</p>
            <p className="hero-caption-sub">{slides[currentSlide]?.subcaption}</p>
          </div>
        </div>

        <div className="hero-dots" role="tablist" aria-label="Choose hero slide">
          {slides.map((slide, index) => (
            <button
              key={slide.alt}
              type="button"
              role="tab"
              aria-selected={index === currentSlide}
              aria-label={`Go to slide ${index + 1}: ${slide.caption}`}
              className={`hero-dot${index === currentSlide ? " active" : ""}`}
              onClick={() => setCurrentSlide(index)}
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
          eyebrow="THE JOURNAL"
          title="Newly published"
          linkTo="/articles"
          linkText="All journal articles"
        />
        <div className="story-grid">
          {articles.slice(0, 3).map((article, index) => (
            <ArticleCard key={article.slug} article={article} showDate featured={index === 0} />
          ))}
        </div>
      </section>

      <section className="section-shell discovery-section" id="discover">
        <SectionHeading
          eyebrow="A PLACE TO BEGIN"
          title="What's on your mind?"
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

      {/* ── Doctor feature with real portrait ── */}
      <section className="doctor-feature">
        <div className="doctor-photo">
          <DrZoyaPortrait size="large" alt="Dr. Zoya Arshad — Aesthetic Physician & Laser Specialist" />
          <span className="photo-caption">Dr. Zoya Arshad · MBBS, RMP, UK Certified</span>
        </div>
        <div className="doctor-copy">
          <Eyebrow>CLINICAL DIRECTION</Eyebrow>
          <h2>
            Skin health demands patience, precision, and medical honesty.
          </h2>
          <p>
            Trained in general medicine, advanced UK aesthetic dermatology, and holistic nutrition at
            LUMS, Dr. Zoya Arshad helps patients navigate acne, pigmentation, and barrier recovery
            with measured, evidence-informed care. No aggressive upselling — just physician-guided
            clarity.
          </p>
          <p className="credentials">Dr. Zoya Arshad · MBBS, RMP, UK Certified</p>
          <div className="doctor-links">
            <Link to="/about" className="button button-dark">
              Meet Dr. Zoya <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/consultation" className="button button-ivory">
              Book Consultation <ArrowRight aria-hidden="true" />
            </Link>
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
