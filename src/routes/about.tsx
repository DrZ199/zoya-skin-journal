import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ClipboardCheck,
  FlaskConical,
  GraduationCap,
  Instagram,
  Layers,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
} from "lucide-react";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import { medicalNotice } from "@/data/editorial";
import { instagramUrl } from "@/data/article-shared";
import cluster0Css from "../cluster0.css?url";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Dr. Zoya Arshad | Aesthetic Physician & Laser Specialist" },
      {
        name: "description",
        content:
          "Dr. Zoya Arshad — MBBS, RMP, UK-certified Aesthetic Physician & Laser Specialist. Evidence-based dermatology for Fitzpatrick III–VI skin, holistic nutrition, and 100% online consultations.",
      },
      { property: "og:title", content: "Dr. Zoya Arshad | Aesthetic Physician & Laser Specialist" },
      {
        property: "og:description",
        content:
          "Meet Dr. Zoya Arshad — physician-authored, evidence-based skin health for South Asian, olive, and brown skin.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: cluster0Css }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Person", "Physician"],
          name: "Dr. Zoya Arshad",
          jobTitle: "Aesthetic Physician & Laser Specialist",
          medicalSpecialty: ["Dermatology", "Aesthetic Medicine"],
          alumniOf: [
            {
              "@type": "EducationalOrganization",
              name: "LUMS (Lahore University of Management Sciences)",
            },
          ],
          hasCredential: [
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "degree",
              name: "MBBS",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "RMP (Registered Medical Practitioner)",
            },
            {
              "@type": "EducationalOccupationalCredential",
              name: "UK-Certified Aesthetic Physician & Laser Specialist",
            },
          ],
          sameAs: [
            "https://www.instagram.com/drzoyaaesthtics/",
            "https://zoya-skin-journal.lovable.app",
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

const credentialsShort =
  "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)";

function AboutPage() {
  return (
    <div className="page-wrap about-hub">
      <section className="about-hero">
        <DrZoyaPortrait size="hero" />
        <div className="about-hero-text">
          <p className="eyebrow">MEET YOUR PHYSICIAN</p>
          <h1>Dr. Zoya Arshad</h1>
          <p className="about-hero-title-credentials">{credentialsShort}</p>
          <p className="about-hero-philosophy">
            I believe skin health is never just skin-deep. It reflects your hormones, your
            nutrition, your stress, and the products you trust. My practice blends clinical
            dermatology with holistic, evidence-based aesthetics — with a special focus on the
            safety of South Asian, olive, and brown skin (Fitzpatrick III–VI), where the wrong
            treatment can cause more harm than the original concern.
          </p>
        </div>
      </section>

      <section aria-labelledby="authority-heading">
        <p className="eyebrow" id="authority-heading">EVIDENCE · EXPERTISE · TRUST</p>
        <div className="authority-cards">
          <Link to="/about/qualifications" className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><GraduationCap size={20} /></span>
            <p className="eyebrow">CREDENTIALS</p>
            <h3>Qualifications & Registration</h3>
            <p>Verified MBBS, RMP, UK-certified aesthetic and laser credentials, and LUMS holistic nutrition certification.</p>
            <span className="authority-card-arrow">View credentials <ArrowRight aria-hidden="true" size={14} /></span>
          </Link>
          <Link to="/consultation/process" className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><Calendar size={20} /></span>
            <p className="eyebrow">CONSULTATION</p>
            <h3>100% Online Consultation</h3>
            <p>Virtual skin consultations worldwide — clinical evaluation, bespoke protocols, and in-clinic referrals without traveling.</p>
            <span className="authority-card-arrow">How it works <ArrowRight aria-hidden="true" size={14} /></span>
          </Link>
          <Link to="/about/medical-review" className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><ClipboardCheck size={20} /></span>
            <p className="eyebrow">EDITORIAL</p>
            <h3>Medical Review Process</h3>
            <p>Our 5-pillar editorial integrity framework — physician-authored, evidence-based, Fitzpatrick III–VI audited, zero commercial bias.</p>
            <span className="authority-card-arrow">Read the policy <ArrowRight aria-hidden="true" size={14} /></span>
          </Link>
        </div>
      </section>

      <section style={{ margin: "2.5rem 0" }}>
        <p className="eyebrow">CLINICAL PHILOSOPHY</p>
        <h2 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontSize: "1.5rem", fontWeight: 500, color: "#2C2C2C", margin: "0.3rem 0 1rem" }}>
          Whole-person skin health, evidence-based aesthetics.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
          <div style={{ padding: "1.25rem", background: "#fdfcf7", border: "1px solid rgba(122,99,60,0.15)", borderRadius: "2px" }}>
            <ShieldCheck size={22} style={{ color: "#2D4A3E", marginBottom: "0.5rem" }} aria-hidden="true" />
            <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: "1rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 0.4rem" }}>Fitzpatrick III–VI first</h3>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#5A5A52", margin: 0 }}>Every protocol is evaluated for melanin-rich skin safety. Treatments that risk post-inflammatory hyperpigmentation are flagged — not hidden.</p>
          </div>
          <div style={{ padding: "1.25rem", background: "#fdfcf7", border: "1px solid rgba(122,99,60,0.15)", borderRadius: "2px" }}>
            <Stethoscope size={22} style={{ color: "#2D4A3E", marginBottom: "0.5rem" }} aria-hidden="true" />
            <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: "1rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 0.4rem" }}>Physician-led, always</h3>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#5A5A52", margin: 0 }}>No aesthetic trend drives clinical recommendations. Every piece of guidance is backed by peer-reviewed dermatology literature and Dr. Zoya's clinical experience.</p>
          </div>
          <div style={{ padding: "1.25rem", background: "#fdfcf7", border: "1px solid rgba(122,99,60,0.15)", borderRadius: "2px" }}>
            <Sparkles size={22} style={{ color: "#2D4A3E", marginBottom: "0.5rem" }} aria-hidden="true" />
            <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: "1rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 0.4rem" }}>Holistic, not just topical</h3>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "#5A5A52", margin: 0 }}>The gut-skin axis, hormonal balance, and nutrition are part of every protocol. Skin health starts from within — creams are only one tool.</p>
          </div>
        </div>
      </section>

      <section className="pillar-directory" aria-labelledby="pillars-heading">
        <h2 id="pillars-heading">Explore Dr. Zoya's Clinical Guides</h2>
        <div className="pillar-grid">
          <Link to="/articles" className="pillar-tile">
            <span aria-hidden="true"><BookOpen size={18} style={{ color: "#8A7444" }} /></span>
            <p className="eyebrow">THE JOURNAL</p>
            <h3>Evidence-informed articles</h3>
            <p>Microneedling, chemical peels, laser safety, bridal timelines, and more.</p>
          </Link>
          <Link to="/conditions" className="pillar-tile">
            <span aria-hidden="true"><Layers size={18} style={{ color: "#8A7444" }} /></span>
            <p className="eyebrow">SKIN LIBRARY</p>
            <h3>Conditions A–Z</h3>
            <p>22 conditions with Fitzpatrick safety ratings and tiered clinical pathways.</p>
          </Link>
          <Link to="/treatments" className="pillar-tile">
            <span aria-hidden="true"><FlaskConical size={18} style={{ color: "#8A7444" }} /></span>
            <p className="eyebrow">TREATMENTS</p>
            <h3>In-clinic protocols</h3>
            <p>Chemical peels, microneedling, Nd:YAG laser, and barrier-infusion hydrafacials.</p>
          </Link>
          <Link to="/checker" className="pillar-tile">
            <span aria-hidden="true"><Award size={18} style={{ color: "#8A7444" }} /></span>
            <p className="eyebrow">CLINICAL TOOL</p>
            <h3>Ingredient checker</h3>
            <p>Check if two skincare actives can be safely combined in your routine.</p>
          </Link>
          <Link to="/quiz" className="pillar-tile">
            <span aria-hidden="true"><Sun size={18} style={{ color: "#8A7444" }} /></span>
            <p className="eyebrow">SKIN QUIZ</p>
            <h3>Fitzpatrick assessment</h3>
            <p>Discover your phototype and PIH risk profile in under two minutes.</p>
          </Link>
          <Link to="/consultation" className="pillar-tile">
            <span aria-hidden="true"><Calendar size={18} style={{ color: "#8A7444" }} /></span>
            <p className="eyebrow">CONSULT</p>
            <h3>Book a consultation</h3>
            <p>Start a personalised skin journey with Dr. Zoya — 100% online.</p>
          </Link>
        </div>
      </section>

      <section className="social-verification" aria-label="Official social verification">
        <span className="social-verification-badge" aria-hidden="true"><Instagram size={24} /></span>
        <div className="social-verification-text">
          <p className="eyebrow">VERIFIED OFFICIAL</p>
          <p>
            Follow Dr. Zoya on Instagram at{" "}
            <a href={instagramUrl} target="_blank" rel="noreferrer">@drzoyaaesthtics</a>{" "}
            for clinical skin tips, patient results, and evidence-based skincare guidance.
          </p>
        </div>
      </section>

      <section className="cluster0-cta" aria-labelledby="about-cta-heading">
        <div>
          <p className="eyebrow">YOUR SKIN, YOUR QUESTIONS</p>
          <h2 id="about-cta-heading">Begin a conversation with Dr. Zoya.</h2>
          <p>Every consultation starts with listening. Share your concerns, and receive a personalised, evidence-informed plan — no pressure, no one-size-fits-all protocols.</p>
        </div>
        <Link to="/consultation" className="button">Book a consultation <ArrowRight aria-hidden="true" size={16} /></Link>
      </section>

      <aside className="medical-note">
        <strong>Medical disclaimer</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
