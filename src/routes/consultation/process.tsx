import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Video, FileText, ClipboardList, RefreshCw, MessageCircle } from "lucide-react";
import { medicalNotice } from "@/data/editorial";
import cluster0Css from "../../cluster0.css?url";

export const Route = createFileRoute("/consultation/process")({
  head: () => ({
    meta: [
      { title: "Dr. Zoya Online Consultation Process | Virtual Skin Doctor" },
      {
        name: "description",
        content:
          "Dr. Zoya offers 100% online skin consultations worldwide — clinical evaluation, medical-grade skincare protocols, and in-clinic referrals without traveling.",
      },
      { property: "og:title", content: "Dr. Zoya Online Consultation Process" },
      {
        property: "og:description",
        content:
          "100% virtual skin consultations worldwide — clinical evaluation, bespoke protocols, and in-clinic referrals.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: cluster0Css }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["MedicalBusiness", "MedicalWebPage"],
          name: "Dr. Zoya Skin & Aesthetics — Virtual Consultation",
          medicalSpecialty: ["Dermatology", "Aesthetic Medicine"],
          areaServed: "Global (Online)",
          availableService: {
            "@type": "MedicalProcedure",
            name: "Virtual Dermatological Consultation",
          },
          provider: {
            "@type": "Physician",
            name: "Dr. Zoya Arshad",
            medicalSpecialty: ["Dermatology", "Aesthetic Medicine"],
          },
        }),
      },
    ],
  }),
  component: ProcessPage,
});

const steps = [
  { num: 1, icon: FileText, label: "STEP 1", title: "Clinical Triage & Intake", desc: "High-resolution photo upload under standardized lighting, comprehensive medical history, allergies, current skincare routine, and treatment goals." },
  { num: 2, icon: Video, label: "STEP 2", title: "1-on-1 Virtual Consultation", desc: "A comprehensive 30–45 minute video session covering lifestyle, nutrition, hormonal factors, and detailed skin analysis with Dr. Zoya personally." },
  { num: 3, icon: ClipboardList, label: "STEP 3", title: "Bespoke Medical Protocol", desc: "A tailored AM/PM skincare routine, active ingredient prescription or guidance, lifestyle and nutritional adjustments, and (if needed) in-clinic procedure referrals with vetted local partners." },
  { num: 4, icon: RefreshCw, label: "STEP 4", title: "Continuous Progress Monitoring", desc: "A 4-week review appointment to assess response, titrate formulations, and adjust the protocol based on your skin's healing trajectory." },
];

const idealFor = [
  "Melasma and hormonal pigmentation management",
  "Acne and post-inflammatory hyperpigmentation",
  "Damaged skin barrier rehabilitation",
  "Sensitive skin of color (Fitzpatrick III–VI)",
  "Bridal and event skin planning timelines",
];

const emergencies = [
  "Suspicious, rapidly changing, or bleeding moles or lesions",
  "Acute cellulitis or spreading skin infection",
  "Severe cystic abscesses requiring physical drainage",
  "Sudden, widespread blistering or allergic reactions",
];

function ProcessPage() {
  return (
    <div className="page-wrap cluster0-page">
      <nav className="cluster0-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/consultation">Consultation</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Online Process</span>
      </nav>

      <header className="cluster0-header">
        <p className="eyebrow">VIRTUAL DERMATOLOGY</p>
        <h1>100% Online Consultation Process</h1>
        <p className="lede">
          Dr. Zoya conducts 100% virtual skin consultations worldwide. Patients receive clinical
          diagnostic skin evaluations, medical-grade home skincare regimens, and bespoke in-clinic
          procedure referrals from anywhere — without traveling.
        </p>
      </header>

      <section aria-labelledby="pathway-heading">
        <h2 id="pathway-heading" style={{ fontFamily: '"Playfair Display",serif', fontSize: "1.35rem", fontWeight: 500, color: "#2C2C2C", margin: "0 0 1rem" }}>
          The 4-Step Virtual Consultation Pathway
        </h2>
        <ol className="step-pathway" style={{ listStyle: "none", padding: 0 }}>
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.num} className="step-card">
                <span className="step-number" aria-hidden="true">{step.num}</span>
                <div className="step-body">
                  <p className="eyebrow">{step.label}</p>
                  <h3>
                    <Icon size={16} style={{ color: "#8A7444", marginRight: "0.4rem", verticalAlign: "middle" }} aria-hidden="true" />
                    {step.title}
                  </h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="cluster0-callout">
        <p className="eyebrow">WHO THIS IS IDEAL FOR</p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          {idealFor.map((item) => (
            <li key={item} style={{ display: "flex", gap: "0.5rem", fontSize: "0.92rem", lineHeight: 1.6, color: "#3a3a32" }}>
              <span style={{ color: "#2D4A3E", flexShrink: 0 }}>{"\u2713"}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="cluster0-warning">
        <p className="eyebrow">WHEN IN-PERSON EMERGENCY CARE IS REQUIRED</p>
        <p style={{ marginBottom: "0.75rem" }}>
          Virtual consultations cannot address acute emergencies. Seek immediate in-person medical care for:
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
          {emergencies.map((item) => (
            <li key={item} style={{ display: "flex", gap: "0.5rem", fontSize: "0.9rem", lineHeight: 1.6, color: "#3a3a32" }}>
              <span style={{ color: "#b06434", flexShrink: 0, fontWeight: 600 }}>{"\u26A0"}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <section className="cluster0-cta" aria-labelledby="cta-heading">
        <div>
          <p className="eyebrow">READY TO BEGIN?</p>
          <h2 id="cta-heading">Book your virtual consultation</h2>
          <p>Start your personalised skin journey with Dr. Zoya — from anywhere in the world.</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flexShrink: 0 }}>
          <Link to="/consultation" className="button">
            Book now <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <a
            href="https://wa.me/923000000000?text=Hello%20Dr.%20Zoya%27s%20team%2C%20I%20would%20like%20to%20enquire%20about%20a%20skin%20consultation."
            target="_blank"
            rel="noreferrer"
            className="text-link"
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", fontSize: "0.85rem" }}
          >
            <MessageCircle size={15} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </section>

      <aside className="medical-note">
        <strong>Medical disclaimer</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
