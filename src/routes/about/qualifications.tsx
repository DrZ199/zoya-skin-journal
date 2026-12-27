import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Award, BookOpen } from "lucide-react";
import { medicalNotice } from "@/data/editorial";
import cluster0Css from "../../cluster0.css?url";

export const Route = createFileRoute("/about/qualifications")({
  head: () => ({
    meta: [
      { title: "Dr. Zoya Qualifications & Registration | MBBS, RMP, UK-Certified" },
      {
        name: "description",
        content:
          "Verified medical credentials of Dr. Zoya Arshad — MBBS, RMP, UK-Certified Aesthetic Physician & Laser Specialist, and LUMS-certified Holistic Nutrition.",
      },
      { property: "og:title", content: "Dr. Zoya Qualifications & Registration" },
      { property: "og:type", content: "website" },
      {
        property: "og:description",
        content:
          "Verified MBBS, RMP, UK-certified aesthetic and laser credentials, and LUMS holistic nutrition certification.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: cluster0Css },
      { rel: "canonical", href: "https://www.drzoyaskinaesthetics.com/about/qualifications" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["Person", "Physician"],
          name: "Dr. Zoya Arshad",
          jobTitle: "Aesthetic Physician & Laser Specialist",
          medicalSpecialty: ["Dermatology", "Aesthetic Medicine"],
          alumniOf: [{ "@type": "EducationalOrganization", name: "LUMS" }],
          hasCredential: [
            { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MBBS" },
            { "@type": "EducationalOccupationalCredential", name: "RMP (Registered Medical Practitioner)" },
            { "@type": "EducationalOccupationalCredential", name: "UK-Certified Aesthetic Physician & Laser Specialist" },
          ],
          sameAs: ["https://www.instagram.com/drzoyaaesthtics/"],
        }),
      },
    ],
  }),
  component: QualificationsPage,
});

const credentials = [
  { icon: "MBBS", tag: "Medical Degree", title: "Bachelor of Medicine, Bachelor of Surgery", desc: "Formal medical degree from an accredited medical university. The foundational qualification for all clinical practice — diagnosing, prescribing, and treating patients." },
  { icon: "RMP", tag: "Licence to Practice", title: "Registered Medical Practitioner", desc: "Active, licensed clinical practitioner registered with the Pakistan Medical & Dental Council (PMDC). Confirms authority to diagnose, prescribe, and treat." },
  { icon: "UK", tag: "Aesthetic Medicine", title: "UK-Certified Aesthetic Physician", desc: "Advanced certification in dermal aesthetics, injectable safety, facial anatomy, and non-surgical facial rejuvenation from a United Kingdom-accredited aesthetic medicine body." },
  { icon: "UK", tag: "Laser Safety", title: "UK-Certified Laser Specialist", desc: "Specialist certification in laser physics, wavelength selection for Fitzpatrick III–VI skin, Nd:YAG safety protocols, and complications management." },
  { icon: "LUMS", tag: "Holistic Nutrition", title: "Certified in Holistic Nutrition", desc: "Lahore University of Management Sciences certification covering the gut-skin axis, systemic inflammation, metabolic drivers of acne and hyperpigmentation, and evidence-based nutritional dermatology." },
];

const scopeItems = [
  "Pigmentation disorders — melasma, PIH, sun damage, periorbital darkening",
  "Acne and post-acne scarring — comedonal, cystic, atrophic scar revision",
  "Skin barrier rehabilitation and sensitive-skin management",
  "Laser therapy planning for Fitzpatrick III–VI skin",
  "Nutritional and holistic skin support — gut-skin axis, anti-inflammatory protocols",
];

function QualificationsPage() {
  return (
    <div className="page-wrap cluster0-page v3-qualifications">
      <nav className="cluster0-breadcrumb" aria-label="Breadcrumb">
        <Link to="/about">About Dr. Zoya</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Qualifications & Registration</span>
      </nav>

      <header className="cluster0-header">
        <p className="eyebrow">EVIDENCE · EXPERTISE · TRUST</p>
        <h1>Qualifications & Board Registration</h1>
        <p className="lede">
          Dr. Zoya Arshad's verified medical credentials, international aesthetic certifications,
          and clinical scope of practice — established for patient safety and Google E-E-A-T authority.
        </p>
      </header>
      <nav className="v3-guide-nav" aria-label="Qualifications sections"><a href="#creds-heading">Credentials</a><a href="#scope-heading">Scope of practice</a><a href="#seals-heading">Registration and training</a></nav>

      <section aria-labelledby="creds-heading">
        <h2 id="creds-heading" style={{ fontFamily: '"Playfair Display",serif', fontSize: "1.35rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 1rem" }}>
          Verified Credentials Matrix
        </h2>
        <div className="credentials-matrix">
          {credentials.map((c) => (
            <div key={c.title} className="credential-row">
              <span className="credential-badge" style={{ fontSize: "0.85rem", fontWeight: 600 }} aria-hidden="true">{c.icon}</span>
              <div className="credential-body">
                <p className="credential-tag">{c.tag}</p>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="scope-heading" style={{ margin: "2rem 0" }}>
        <h2 id="scope-heading" style={{ fontFamily: '"Playfair Display",serif', fontSize: "1.35rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 0.75rem" }}>
          Clinical Scope of Practice
        </h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {scopeItems.map((item) => (
            <li key={item} style={{ display: "flex", gap: "0.6rem", fontSize: "0.92rem", lineHeight: 1.6, color: "#3a3a32" }}>
              <span style={{ color: "#C9A96A", flexShrink: 0 }}>{"\u2022"}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="seals-heading" style={{ margin: "2rem 0" }}>
        <h2 id="seals-heading" style={{ fontFamily: '"Playfair Display",serif', fontSize: "1.35rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 1rem" }}>
          Registration and training
        </h2>
        <div className="authority-cards">
          <div className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><ShieldCheck size={20} /></span>
            <h3>PMDC Registered (RMP)</h3>
            <p>Search for Dr. Zoya Arshad by name in the practitioner register to check licence validity and registered qualifications.</p>
            <a href="https://www.pmdc.pk/" className="text-link">Open the PMDC practitioner register</a>
          </div>
          <div className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><Award size={20} /></span>
            <h3>UK Aesthetic Certified</h3>
            <p>Aesthetic medicine and laser training</p>
          </div>
          <div className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><BookOpen size={20} /></span>
            <h3>LUMS Nutrition Certified</h3>
            <p>Holistic, evidence-based approach</p>
          </div>
        </div>
      </section>

      <section className="cluster0-cta" aria-labelledby="cta-heading">
        <div>
          <p className="eyebrow">YOUR NEXT STEP</p>
          <h2 id="cta-heading">Request a consultation with Dr. Zoya</h2>
          <p>Every consultation is 100% online and tailored to your skin type, history, and goals.</p>
        </div>
        <Link to="/consultation" className="button">
          Request a consultation <ArrowRight aria-hidden="true" size={16} />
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
