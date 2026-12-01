import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, Menu, Search, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { instagramUrl, medicalNotice } from "@/data/editorial";

const navigation = [
  { label: "The journal", to: "/articles" },
  { label: "Skin conditions", to: "/conditions" },
  { label: "Treatments", to: "/treatments" },
  { label: "About Dr. Zoya", to: "/about" },
];

export function SiteHeader() {
  return (
    <>
      <div className="announcement">
        A thoughtful journal for skin, science & self-care <span aria-hidden="true">—</span> by Dr.
        Zoya Arshad
      </div>
      <header className="site-header">
        <Link to="/" className="brand-lockup" aria-label="Dr. Zoya Skin & Aesthetics home">
          <span className="brand-mark" aria-hidden="true">
            Z
          </span>
          <span className="brand-text">
            <strong>DR. ZOYA</strong>
            <small>SKIN & AESTHETICS</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link to="/articles" className="search-link" aria-label="Search the journal">
            <Search aria-hidden="true" />
          </Link>
          <Link to="/consultation" className="button button-dark header-cta">
            Book a consultation <ArrowRight aria-hidden="true" />
          </Link>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <Menu aria-hidden="true" />
            </summary>
            <nav aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link key={item.to} to={item.to}>
                  {item.label}
                </Link>
              ))}
              <Link to="/articles">Search the journal</Link>
              <Link to="/consultation">Book a consultation</Link>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand-lockup">
            <span className="brand-mark" aria-hidden="true">
              Z
            </span>
            <span className="brand-text">
              <strong>DR. ZOYA</strong>
              <small>SKIN & AESTHETICS</small>
            </span>
          </Link>
          <p>
            Clinical perspective, considered care, and a more thoughtful relationship with your
            skin.
          </p>
          <a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">
            <Instagram aria-hidden="true" /> @drzoyaaesthtics
          </a>
        </div>
        <div className="footer-links">
          <h2>Explore</h2>
          <Link to="/articles">The journal</Link>
          <Link to="/conditions">Skin conditions</Link>
          <Link to="/treatments">Treatments</Link>
          <Link to="/about">Meet Dr. Zoya</Link>
        </div>
        <div className="footer-links">
          <h2>Get in touch</h2>
          <Link to="/consultation">Consultation enquiries</Link>
          <Link to="/login">Editorial login</Link>
          <p>Thoughtful care starts with a conversation.</p>
        </div>
        <div className="newsletter">
          <p className="eyebrow">THE OCCASIONAL NOTE</p>
          <h2>A little more considered.</h2>
          <p>New reads and gentle reminders, delivered occasionally.</p>
          <p className="newsletter-status">Newsletter sign-up is coming soon.</p>
          <a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">
            <Instagram aria-hidden="true" /> Follow on Instagram
          </a>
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

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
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

export function SectionHeading({
  eyebrow,
  title,
  linkTo,
  linkText,
}: {
  eyebrow: string;
  title: string;
  linkTo?: string;
  linkText?: string;
}) {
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

export function ArticleCard({
  article,
  featured = false,
}: {
  article: import("@/data/editorial").Article;
  featured?: boolean;
}) {
  return (
    <article className={`article-card${featured ? " article-card-featured" : ""}`}>
      <Link
        to="/articles/$slug"
        params={{ slug: article.slug }}
        className="article-image-link"
        aria-label={`Read ${article.title}`}
      >
        <img src={article.image} alt={article.imageAlt ?? ""} loading="lazy" />
      </Link>
      <div className="article-card-copy">
        <p className="eyebrow">
          {article.topic} <span aria-hidden="true">·</span> {article.readMinutes} min read
        </p>
        <h3>
          <Link to="/articles/$slug" params={{ slug: article.slug }}>
            {article.title}
          </Link>
        </h3>
        <p>{article.excerpt}</p>
        <Link to="/articles/$slug" params={{ slug: article.slug }} className="text-link">
          Read the story <ArrowRight aria-hidden="true" />
        </Link>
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
      <span className="author-monogram" aria-hidden="true">
        {name
          .split(/\s+/)
          .slice(-2)
          .map((part) => part[0])
          .join("")}
      </span>
      <span>
        <strong>{name}</strong>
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
          Share what’s on your mind and take the first step towards considered, individual guidance.
        </p>
      </div>
      <Link to="/consultation" className="button button-ivory">
        Explore a consultation <ArrowRight aria-hidden="true" />
      </Link>
      <Sparkles className="cta-sparkle" aria-hidden="true" />
    </section>
  );
}
