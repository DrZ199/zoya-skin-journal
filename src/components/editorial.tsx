import { InstallApp } from "./install-app";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Menu, Search, Sparkles, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { instagramUrl, medicalNotice } from "@/data/editorial";

const navigation = [
  { label: "Journal", to: "/articles" },
  { label: "Conditions", to: "/conditions" },
  { label: "Treatments", to: "/treatments" },
  { label: "Ingredients", to: "/checker" },
  { label: "Skin Quiz", to: "/quiz" },
  { label: "About", to: "/about" },
];

const mobileNavCredentials =
  "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="announcement">
        <span className="announcement-long">
          A thoughtful journal for skin, science &amp; self-care <span aria-hidden="true">—</span> by
          Dr. Zoya Arshad
        </span>
        <span className="announcement-short">Physician-led skin journal · Dr. Zoya Arshad</span>
      </div>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <Link to="/" className="brand-lockup" aria-label="Dr. Zoya Skin & Aesthetics home">
          <span className="brand-mark" aria-hidden="true">Z</span>
          <span className="brand-text">
            <strong>DR. ZOYA</strong>
            <small>SKIN & AESTHETICS</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/articles" className="search-link" aria-label="Search the journal">
            <Search aria-hidden="true" />
          </Link>
          <Link to="/consultation" className="button button-dark header-cta">
            Request a consultation <ArrowRight aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="mobile-menu-trigger"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>
      {mobileOpen && (
        <div
          className="mobile-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          onClick={(e) => { if (e.target === e.currentTarget) setMobileOpen(false); }}
        >
          <div id="mobile-nav-drawer" className="mobile-nav-drawer">
            <div className="mobile-nav-header">
              <Link to="/" className="brand-lockup" onClick={() => setMobileOpen(false)}>
                <span className="brand-mark" aria-hidden="true">Z</span>
                <span className="brand-text">
                  <strong>DR. ZOYA</strong>
                  <small>SKIN & AESTHETICS</small>
                </span>
              </Link>
              <button
                type="button"
                className="mobile-nav-close"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <nav className="mobile-nav-links" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                  {item.label}
                  <ArrowRight aria-hidden="true" size={18} />
                </Link>
              ))}
            </nav>
            <div className="mobile-nav-divider" />
            <div className="mobile-nav-actions">
              <Link to="/consultation" className="button button-dark" onClick={() => setMobileOpen(false)}>
                Request a consultation <ArrowRight aria-hidden="true" />
              </Link>
              <Link to="/articles" className="text-link" onClick={() => setMobileOpen(false)}>
                <Search aria-hidden="true" size={16} /> Search the journal
              </Link>
            </div>
            <div className="mobile-nav-credentials">
              <p className="eyebrow">YOUR EDITOR</p>
              <p className="mobile-nav-name">Dr. Zoya Arshad</p>
              <p className="mobile-nav-creds">{mobileNavCredentials}</p>
              <a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">
                <Instagram aria-hidden="true" /> @drzoyaaesthetics
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand-lockup">
            <span className="brand-mark" aria-hidden="true">Z</span>
            <span className="brand-text">
              <strong>DR. ZOYA</strong>
              <small>SKIN & AESTHETICS</small>
            </span>
          </Link>
          <p>
            Clinical perspective, considered care, and a more thoughtful relationship with your skin.
          </p>
          <a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">
            <Instagram aria-hidden="true" /> @drzoyaaesthetics
          </a>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          <Link to="/articles">The journal</Link>
          <Link to="/conditions">Skin conditions</Link>
          <Link to="/treatments">Treatments</Link>
          <Link to="/checker">Ingredient Checker</Link>
          <Link to="/quiz">Skin type quiz</Link>
          <Link to="/about">Meet Dr. Zoya</Link>
          <InstallApp />
        </div>
        <div className="footer-links">
          <h2>About & Medical Authority</h2>
          <Link to="/about">About Dr. Zoya</Link>
          <Link to="/about/qualifications">Qualifications & Registration</Link>
          <Link to="/consultation/process">Online Consultation Process</Link>
          <Link to="/about/medical-review">Medical Review Process</Link>
        </div>
        <div className="footer-links">
          <h2>Get in touch</h2>
          <Link to="/consultation">Consultation enquiries</Link>
          <Link to="/login">Editorial login</Link>
          <p>Thoughtful care starts with a conversation.</p>
        </div>
      </div>
      <div className="footer-disclaimer">
        <strong>A note on medical information</strong>
        <p>{medicalNotice}</p>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Dr. Zoya Skin & Aesthetics</span>
        <span>Made with care for informed skin health</span>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string; }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="intro-description">{description}</p>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function SectionHeading({ eyebrow, title, linkTo, linkText }: { eyebrow: string; title: string; linkTo?: string; linkText?: string; }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {linkTo && linkText && (
        <Link to={linkTo} className="text-link">
          {linkText}
          <ArrowRight aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

const cardSummaries: Record<string, string> = {
  "chemical-peel-burns-pih-complications-triage":
    "Is this normal after a peel, and when should I seek care? Learn which reactions need medical attention.",
  "chemical-peels-depths-acids-guide":
    "Which type of chemical peel fits your skin goals? Compare peel strengths, recovery and considerations for different skin tones.",
  "salicylic-acid-vs-glycolic-acid-peels-comparison":
    "Should you ask about a salicylic or glycolic peel? Compare what each is used for and what to consider if your skin is sensitive.",
  "pre-peel-priming-tyrosinase-inhibitors-protocol":
    "How should you prepare for a chemical peel if your skin tends to develop dark marks?",
  "chemical-peels-for-melasma-pigment-protocol":
    "Can a chemical peel help with melasma? Find out where peels fit into a longer-term plan for managing uneven pigment.",
  "laser-hair-removal-melanin-rich-skin-ndyag":
    "Which laser should you ask about for melanin-rich skin? Compare Nd:YAG, diode and alexandrite.",
};

export function ArticleCard({ article, featured = false, showDate = false }: { article: import("@/data/editorial").Article; featured?: boolean; showDate?: boolean; }) {
  return (
    <article className={`article-card${featured ? " article-card-featured" : ""}`}>
      {article.image ? (
      <Link to="/articles/$slug" params={{ slug: article.slug }} className="article-image-link" aria-label={`Read ${article.title}`}>
        <img src={article.image} alt={article.imageAlt ?? ""} loading="lazy" decoding="async" width={article.imageWidth} height={article.imageHeight} />
      </Link>
      ) : null}
      <div className="article-card-copy">
        <p className="eyebrow">{article.pillar ?? article.topic}</p>
        <h3>
          <Link to="/articles/$slug" params={{ slug: article.slug }}>{article.title}</Link>
        </h3>
        <p>{cardSummaries[article.slug] ?? article.excerpt}</p>
        <p className="article-card-meta">
          <span>{article.readMinutes} min read</span>
          <span aria-hidden="true">·</span>
          <span>{article.reviewedDate ? "Medically reviewed" : "Awaiting clinical review"}</span>
          {showDate && article.date ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
            </>
          ) : null}
        </p>
      </div>
    </article>
  );
}

export function AuthorLine({
  name = "Dr. Zoya Arshad",
  qualification = "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist",
}: { name?: string | undefined; qualification?: string | undefined } = {}) {
  return (
    <div className="author-line">
      <Link to="/about" aria-label={`Learn more about ${name}`} className="author-monogram-link">
        <span className="author-monogram" aria-hidden="true">
          {name.split(/\s+/).slice(-2).map((part) => part[0]).join("")}
        </span>
      </Link>
      <span>
        <strong><Link to="/about" className="author-name-link">{name}</Link></strong>
        <small>{qualification}</small>
      </span>
    </div>
  );
}

export function ConsultationCta() {
  return (
    <section className="consultation-cta">
      <div>
        <p className="eyebrow">YOUR SKIN, YOUR QUESTIONS</p>
        <h2>Good care begins with a conversation.</h2>
        <p>
          Share what's on your mind and take the first step towards considered, individual guidance.
        </p>
      </div>
      <Link to="/consultation" className="button button-ivory">
        Explore a consultation <ArrowRight aria-hidden="true" />
      </Link>
      <Sparkles className="cta-sparkle" aria-hidden="true" />
    </section>
  );
}
