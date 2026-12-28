import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Beaker, Pause, Play, ScanLine } from "lucide-react";
import { useEffect, useState } from "react";
import portraitCover from "@/assets/home-cover-portrait.webp";
import studioCover from "@/assets/home-cover-studio.webp";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import { ArticleCard } from "@/components/editorial";

import homeCss from "../home-v3.css?url";
import editorialSystemCss from "../editorial-system.css?url";

import { listArticles } from "@/features/journal.functions";
import { treatmentsData } from "@/data/treatments";

export const Route = createFileRoute("/")({
  loader: () => listArticles(),
  head: () => ({
    links: [
      {
        rel: "preload",
        as: "image",
        href: "/images/home/clinic-consultation.webp",
        fetchPriority: "high",
      },
      { rel: "stylesheet", href: homeCss },
      { rel: "stylesheet", href: editorialSystemCss },
    ],
    meta: [
      { title: "Dr. Zoya Skin & Aesthetics | Thoughtful, Physician-Led Care" },
      {
        name: "description",
        content:
          "Discover physician-led skin care, evidence-informed aesthetic treatments and personalised online consultations with Dr. Zoya Arshad.",
      },
      { property: "og:title", content: "Dr. Zoya Skin & Aesthetics" },
      { property: "og:type", content: "website" },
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

const heroImages = [
  {
    src: "/images/home/clinic-consultation.webp",
    label: "Care, considered",
    alt: "A dermatologist speaking with a patient in a softly lit, contemporary skin clinic",
    position: "center",
  },
  {
    src: "/images/home/hero-skin-macro.webp",
    label: "Skin, understood",
    alt: "Close-up of healthy, dewy skin across the cheek and jawline in warm window light",
    position: "center 42%",
  },
  {
    src: portraitCover,
    label: "Skin, in its own light",
    alt: "Natural, healthy skin in warm window light",
    position: "center",
  },
  {
    src: "/images/home/hero-still-life.webp",
    label: "A considered ritual",
    alt: "Amber serum bottle and ivory ceramic jar on a travertine plinth beside folded linen and an olive branch",
    position: "center 58%",
  },
  {
    src: "/images/home/hero-clinical-detail.webp",
    label: "Precision, in practice",
    alt: "A physician's hands holding a dermatoscope above a linen-covered consulting table with an amber vial",
    position: "center",
  },
  {
    src: studioCover,
    label: "Quiet science",
    alt: "A quiet skincare still life in a softly lit studio",
    position: "center",
  },
];

function HeroImageSequence() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanAnimate(!motion.matches && !document.hidden);
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!playing || !canAnimate) return;
    const timer = window.setInterval(() => {
      setActive((previous) => (previous + 1) % heroImages.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [playing, canAnimate]);

  return (
    <div className="ph-hero-photo" role="group" aria-label="Homepage images">
      {heroImages.map((image, index) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          aria-hidden={active !== index}
          className={active === index ? "is-current" : undefined}
          style={{ objectPosition: image.position }}
          fetchPriority={index === 0 ? "high" : "low"}
          loading="eager"
          decoding="async"
        />
      ))}
      <div className="ph-hero-controls">
        {heroImages.map((image, index) => (
          <button
            key={image.src}
            type="button"
            className="ph-hero-step"
            aria-label={`Image ${index + 1} of ${heroImages.length}: ${image.label}`}
            aria-pressed={active === index}
            onClick={() => {
              setActive(index);
              setPlaying(false);
            }}
          />
        ))}
        <button
          type="button"
          className="ph-hero-play"
          aria-label={playing ? "Pause image rotation" : "Play image rotation"}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

function HomePage() {
  const articles = Route.useLoaderData();

  useEffect(() => {
    const root = document.querySelector(".premium-home");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!root || reduceMotion || !("IntersectionObserver" in window)) return;

    const sections = root.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    root.classList.add("has-reveals");
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      root.classList.remove("has-reveals");
    };
  }, []);

  return (
    <div className="premium-home">
      <section className="ph-hero" aria-labelledby="cover-title">
        <HeroImageSequence />
        <div className="ph-hero-shade" aria-hidden="true" />
        <div className="ph-hero-copy">
          <p className="ph-kicker">PHYSICIAN-LED SKINCARE · PERSONAL TO YOU</p>
          <h1 id="cover-title">
            A more considered approach to <em>your skin.</em>
          </h1>
          <p className="ph-lede">
            Thoughtful skin health and aesthetic care, guided by medical expertise and a deep
            understanding of skin of colour.
          </p>
          <div className="ph-actions">
            <Link to="/consultation" className="ph-button">
              Begin a conversation <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/treatments" className="ph-outline">
              Explore treatments <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <p className="ph-byline">Dr. Zoya Arshad · Aesthetic Physician &amp; Laser Specialist</p>
        </div>
        <p className="ph-hero-caption" aria-hidden="true">
          Thoughtful care. Naturally you.
        </p>
      </section>

      <div className="ph-trust" aria-label="Our approach">
        <Link to="/about/medical-review">
          <Check size={17} aria-hidden="true" /> Physician-led guidance
        </Link>
        <Link to="/about/qualifications">
          <Check size={17} aria-hidden="true" /> Evidence-informed care
        </Link>
        <Link to="/consultation/process">
          <Check size={17} aria-hidden="true" /> Personal online consultations
        </Link>
      </div>

      <section className="ph-section ph-library" data-reveal>
        <div className="ph-heading">
          <div>
            <p className="ph-kicker">A THOUGHTFUL PLACE TO BEGIN</p>
            <h2>
              Every skin story is <em>different.</em>
            </h2>
          </div>
          <Link to="/conditions" className="ph-link">
            Explore the skin library <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <p className="ph-intro-copy">
          Clear, physician-reviewed guidance for the questions that matter to you—grounded in
          clinical evidence and made with melanin-rich skin in mind.
        </p>
        <div className="ph-concerns">
          <Link to="/conditions/$slug" params={{ slug: "melasma" }}>
            <img src="/images/journal/IMG_6294.jpeg" alt="" loading="lazy" decoding="async" />
            <div>
              <h3>Pigmentation</h3>
              <p>Melasma and uneven skin tone</p>
              <ArrowRight size={19} aria-hidden="true" />
            </div>
          </Link>
          <Link to="/conditions/$slug" params={{ slug: "atrophic-acne-scars" }}>
            <img
              src="/images/journal/acne-scars-sessions-hero.webp"
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3>Acne &amp; scars</h3>
              <p>Texture and acne-related concerns</p>
              <ArrowRight size={19} aria-hidden="true" />
            </div>
          </Link>
          <Link to="/conditions/$slug" params={{ slug: "impaired-skin-barrier" }}>
            <img src="/images/journal/IMG_6297.jpeg" alt="" loading="lazy" decoding="async" />
            <div>
              <h3>Barrier repair</h3>
              <p>Sensitivity and skin recovery</p>
              <ArrowRight size={19} aria-hidden="true" />
            </div>
          </Link>
        </div>
        <div className="ph-tools">
          <Link to="/checker">
            <Beaker size={22} aria-hidden="true" />
            <span>
              <strong>Ingredient checker</strong>
              <small>Explore skincare combinations</small>
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/quiz">
            <ScanLine size={22} aria-hidden="true" />
            <span>
              <strong>Skin assessment</strong>
              <small>Understand your sun-response phototype</small>
            </span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="ph-treatments" aria-labelledby="treatments-title" data-reveal>
        <div className="ph-section">
          <div className="ph-heading">
            <div>
              <p className="ph-kicker">TREATMENTS, THOUGHTFULLY CHOSEN</p>
              <h2 id="treatments-title">
                Care shaped around <em>you.</em>
              </h2>
            </div>
            <Link to="/treatments" className="ph-link">
              View all treatments <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="ph-treatment-grid">
            {treatmentsData.slice(0, 3).map((treatment) => (
              <Link
                key={treatment.slug}
                to="/treatments/$slug"
                params={{ slug: treatment.slug }}
                className="ph-treatment-card"
              >
                <figure>
                  <img
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <span className="ph-treatment-category">{treatment.category}</span>
                <h3>
                  {treatment.slug === "chemical-peels"
                    ? "Chemical peels"
                    : treatment.slug === "microneedling-cit"
                      ? "Collagen induction"
                      : "Nd:YAG laser"}
                </h3>
                <p>{treatment.shortDescription}</p>
                <span className="ph-treatment-link">
                  Explore the treatment <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ph-approach" aria-labelledby="approach-title" data-reveal>
        <div className="ph-section">
          <p className="ph-kicker">WHY DR. ZOYA</p>
          <div className="ph-heading">
            <h2 id="approach-title">
              Expertise, with <em>empathy.</em>
            </h2>
          </div>
          <div className="ph-values">
            <article>
              <span>01</span>
              <h3>Physician-led</h3>
              <p>
                Your care is informed by medical training, clinical experience and an honest
                conversation about what is right for you.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Made for your skin</h3>
              <p>
                Guidance considers skin tone, history and individual goals—especially the needs of
                melanin-rich skin.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Evidence over excess</h3>
              <p>
                Clear explanations, realistic expectations and a measured approach to every
                treatment decision.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="ph-journal" data-reveal>
        <div className="ph-section">
          <p className="ph-kicker">THE SKIN JOURNAL</p>
          <div className="ph-heading">
            <h2>
              Knowledge is <em>part of care.</em>
            </h2>
            <Link to="/articles" className="ph-link">
              Browse the journal <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="ph-stories">
            {articles.slice(0, 3).map((article, index) => (
              <ArticleCard key={article.slug} article={article} featured={index === 0} showDate />
            ))}
          </div>
        </div>
      </section>

      <section className="ph-section ph-doctor" data-reveal>
        <div className="ph-doctor-photo">
          <DrZoyaPortrait size="large" alt="Dr. Zoya Arshad, aesthetic physician" />
        </div>
        <div>
          <p className="ph-kicker">MEET YOUR PHYSICIAN</p>
          <h2>
            Precision. Patience. <em>Medical honesty.</em>
          </h2>
          <p className="ph-lede">
            Dr. Zoya Arshad helps patients navigate acne, pigmentation and barrier recovery with
            measured, evidence-informed care.
          </p>
          <p className="ph-byline">MBBS · RMP · UK Certified</p>
          <div className="ph-actions">
            <Link to="/about" className="ph-button">
              Meet Dr. Zoya <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/about/qualifications" className="ph-link">
              Qualifications <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="ph-consult" data-reveal>
        <p className="ph-kicker">PERSONALISED CARE</p>
        <h2>
          Good care begins with <em>a conversation.</em>
        </h2>
        <p>
          Share what is on your mind and take the first step toward thoughtful, individual guidance.
        </p>
        <Link to="/consultation" className="ph-button">
          Request a consultation <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
}
