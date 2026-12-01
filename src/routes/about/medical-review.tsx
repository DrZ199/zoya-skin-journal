import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Stethoscope, BookOpen, ShieldCheck, Ban, RefreshCw } from "lucide-react";
import { medicalNotice } from "@/data/editorial";
import cluster0Css from "../../cluster0.css?url";

export const Route = createFileRoute("/about/medical-review")({
  head: () => ({
    meta: [
      { title: "Medical Review Process | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Our 5-pillar editorial integrity framework: physician-authored, evidence-based, Fitzpatrick III–VI audited, zero commercial bias, and 90-day recertified.",
      },
      { property: "og:title", content: "Medical Review Process | Dr. Zoya Skin" },
      {
        property: "og:description",
        content:
          "Every clinical article is authored or verified by Dr. Zoya Arshad (MBBS, RMP) and re-evaluated every 90 days.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: cluster0Css }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["MedicalWebPage", "WebPage"],
          name: "Medical Review Process — Dr. Zoya Skin & Aesthetics",
          publishingPrinciples: "https://drzoyaskinaesthetics.com/about/medical-review",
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

const pillars = [
  { icon: Stethoscope, title: "Physician-Authored or Reviewed", desc: "100% of clinical guidance is authored or verified by Dr. Zoya Arshad, MBBS, RMP. No article publishes without physician sign-off." },
  { icon: BookOpen, title: "Hierarchy of Clinical Evidence", desc: "Citations must originate from peer-reviewed journals (JAAD, JAMA Dermatology, PubMed, British Journal of Dermatology) or health authorities (AAD, WHO, FDA). No affiliate-sponsored claims." },
  { icon: ShieldCheck, title: "Fitzpatrick III–VI Diversity Check", desc: "Every treatment protocol is audited for safety in melanocyte-dense, olive, and South Asian skin. If a treatment carries PIH risk in brown skin, it is stated explicitly." },
  { icon: Ban, title: "Zero Commercial Bias", desc: "No brand payments influence clinical recommendations. Product mentions are based solely on ingredient efficacy and skin-type suitability. Affiliate links are clearly disclosed and never affect clinical guidance." },
  { icon: RefreshCw, title: "90-Day Recertification", desc: "All clinical content is re-evaluated every 90 days to reflect the latest dermatological consensus. Articles older than 90 days without review display a \"Review pending\" notice." },
];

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
          Every clinical article on this journal is authored or verified by Dr. Zoya Arshad
          (MBBS, RMP) and re-evaluated every 90 days. This is how we maintain Google YMYL editorial
          standards and distinguish this site from non-medical lifestyle blogs.
        </p>
      </header>

      <section aria-labelledby="framework-heading">
        <h2 id="framework-heading" style={{ fontFamily: '"Playfair Display",serif', fontSize: "1.35rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 1rem" }}>
          The 5-Pillar Editorial Integrity Framework
        </h2>
        <ol className="framework-list" style={{ listStyle: "none", padding: 0 }}>
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <li key={pillar.title} className="framework-pillar">
                <span className="framework-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className="framework-body">
                  <h3>
                    <span style={{ color: "#8A7444", marginRight: "0.4rem" }}>{index + 1}.</span>
                    {pillar.title}
                  </h3>
                  <p>{pillar.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="cluster0-callout">
        <p className="eyebrow">HOW TO READ OUR MEDICAL BADGES</p>
        <p style={{ marginBottom: "0.5rem" }}>
          <strong>"Medically Reviewed" badge</strong> — Appears on articles that have passed Dr. Zoya's clinical review.
        </p>
        <p style={{ marginBottom: "0.5rem" }}>
          <strong>Review timestamp</strong> — Shows the date of last clinical verification.
        </p>
        <p>
          <strong>"Review pending" notice</strong> — Appears if content is past its 90-day review window.
        </p>
      </div>

      <div className="cluster0-callout">
        <p className="eyebrow">CORRECTIONS & FEEDBACK POLICY</p>
        <p>
          If you believe any clinical content needs updating, or if you have new peer-reviewed
          literature to share, contact Dr. Zoya's editorial team through the{" "}
          <Link to="/consultation" style={{ color: "#2D4A3E", fontWeight: 500, textDecoration: "underline" }}>
            consultation page
          </Link>
          . Every submission is reviewed and, if verified, incorporated within the next 90-day
          recertification cycle.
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
