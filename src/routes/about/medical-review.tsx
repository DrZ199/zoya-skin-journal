import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { medicalNotice } from "@/data/editorial";
import cluster0Css from "../../cluster0.css?url";

export const Route = createFileRoute("/about/medical-review")({
  head: () => ({
    meta: [
      { title: "Medical Review Process | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "How to read the journal’s medical review labels, check article sources and report a correction.",
      },
      { property: "og:title", content: "Medical Review Process | Dr. Zoya Skin" },
      { property: "og:type", content: "website" },
      {
        property: "og:description",
        content:
          "Read about review labels, article references and how to request a correction.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: cluster0Css },
      { rel: "canonical", href: "https://www.drzoyaskinaesthetics.com/about/medical-review" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "WebPage"],
          name: "Medical Review Process — Dr. Zoya Skin & Aesthetics",
          publishingPrinciples: "https://www.drzoyaskinaesthetics.com/about/medical-review",
          reviewedBy: {
            "@type": "Physician",
            name: "Dr. Zoya Arshad",
            medicalSpecialty: ["Dermatology", "Aesthetic Medicine"],
          },
        }),
      },
    ],
  }),
  component: MedicalReviewPage,
});

function MedicalReviewPage() {
  return (
    <div className="page-wrap cluster0-page">
      <nav className="cluster0-breadcrumb" aria-label="Breadcrumb">
        <Link to="/about">About Dr. Zoya</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Medical Review Process</span>
      </nav>

      <header className="cluster0-header">
        <p className="eyebrow">EDITORIAL INTEGRITY</p>
        <h1>Our Medical Review Process</h1>
        <p className="lede">
          Use the author, medical review status and references on each guide to see who contributed
          and which sources support the guidance.
        </p>
      </header>

      <div className="cluster0-callout">
        <p className="eyebrow">HOW TO READ OUR MEDICAL BADGES</p>
        <p style={{ marginBottom: "0.5rem" }}>
          <strong>"Medically Reviewed" badge</strong> — Appears on articles that have passed Dr. Zoya's clinical review.
        </p>
        <p style={{ marginBottom: "0.5rem" }}>
          <strong>Review timestamp</strong> — Shows the date of last clinical verification.
        </p>
      </div>

      <div className="cluster0-callout">
        <h2>Report a correction</h2>
        <p>
          If a guide appears inaccurate or out of date, contact the practice through the{" "}
          <Link to="/consultation">consultation enquiry page</Link>. Include the article link, the passage
          in question and a supporting source if you have one.
        </p>
      </div>

      <section className="cluster0-cta" aria-labelledby="cta-heading">
        <div>
          <p className="eyebrow">YOUR SKIN, YOUR QUESTIONS</p>
          <h2 id="cta-heading">Begin a conversation with Dr. Zoya.</h2>
          <p>Every consultation starts with listening — evidence-informed, never pressured.</p>
        </div>
        <Link to="/consultation" className="button">
          Book a consultation <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>

      <nav className="cluster0-breadcrumb" style={{ marginTop: "2rem" }}>
        <Link to="/about">{"\u2190"} Back to About Dr. Zoya</Link>
      </nav>

      <aside className="medical-note">
        <strong>Medical disclaimer</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
