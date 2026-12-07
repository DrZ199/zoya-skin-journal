import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import portraitCover from "@/assets/home-cover-portrait.webp";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import {
  ArticleCard,
  ConsultationCta,
  Eyebrow,
  SectionHeading,
} from "@/components/editorial";
import { conditions } from "@/data/editorial";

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

function HomePage() {
  const articles = Route.useLoaderData();
  return (
    <div className="home-page">
      <section className="hero-cover v3-hero" aria-labelledby="cover-title">
        <div className="hero-copy">
          <p className="hero-kicker">PHYSICIAN-LED SKINCARE</p>
          <h1 id="cover-title">Healthy skin begins with <em>understanding.</em></h1>
          <p className="hero-description">Evidence-informed skin health, aesthetic medicine and personalised online consultations with Dr. Zoya Arshad.</p>
          <div className="hero-cta-row">
            <Link to="/consultation" className="button button-dark">Request a consultation <ArrowRight aria-hidden="true" /></Link>
            <Link to="/articles" className="button button-ivory">Explore the journal <ArrowRight aria-hidden="true" /></Link>
          </div>
          <span className="hero-byline">Dr. Zoya Arshad · Aesthetic Physician &amp; Laser Specialist</span>
        </div>
        <div className="v3-hero-image"><img src={portraitCover} alt="Side profile of a woman in soft window light" fetchPriority="high" loading="eager" /></div>
      </section>
      <div className="v3-trust-strip" aria-label="Our clinical approach">
        <Link to="/about/medical-review"><Check aria-hidden="true" /> Physician-led editorial review</Link>
        <Link to="/editorial"><Check aria-hidden="true" /> Evidence-informed guidance</Link>
        <Link to="/consultation/process"><Check aria-hidden="true" /> Online consultations</Link>
      </div>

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

      <section className="section-shell discovery-section" id="discover">
        <SectionHeading eyebrow="A PLACE TO BEGIN" title="What would you like to do?" />
        <div className="condition-grid">
          <Link className="condition-tile" to="/conditions">
            <span><strong>Find a skin concern</strong><small>Browse the A–Z skin library.</small></span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="condition-tile" to="/treatments">
            <span><strong>Compare treatments</strong><small>Explore sessions, recovery and what each treatment feels like.</small></span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link className="condition-tile" to="/consultation">
            <span><strong>Request a consultation</strong><small>Ask the practice about availability and next steps.</small></span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-shell stories-section">
        <SectionHeading
          eyebrow="THE JOURNAL"
          title="Newly published"
          linkTo="/articles"
          linkText="All journal articles"
        />
        <div className="story-grid">
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} showDate />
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
