import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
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
  Sun,
} from "lucide-react";
import { DrZoyaPortrait } from "@/components/dr-zoya-portrait";
import { medicalNotice } from "@/data/editorial";
import { instagramUrl } from "@/data/article-shared";
import cluster0Css from "../cluster0.css?url";

const canonical = "https://www.drzoyaskinaesthetics.com/about";
const title = "Dr. Zoya Arshad | Aesthetic Physician & Laser Specialist";
const description =
  "Dr. Zoya Arshad — MBBS, RMP, UK-certified Aesthetic Physician & Laser Specialist. Evidence-based dermatology for melanin-rich skin, barrier recovery, and 100% online consultations.";

export const Route = createFileRoute("/about")({
  head: ({ matches }) => matches.at(-1)?.routeId === "/about" ? ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "stylesheet", href: cluster0Css },
      { rel: "canonical", href: canonical },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["ProfilePage", "MedicalWebPage"],
          url: canonical,
          mainEntity: {
            "@type": ["Person", "Physician"],
            name: "Dr. Zoya Arshad",
            jobTitle: "Aesthetic Physician & Laser Specialist",
            medicalSpecialty: ["Dermatology", "Aesthetic Medicine"],
            url: canonical,
            knowsAbout: [
              "Aesthetic medicine",
              "Laser treatments",
              "Skin health",
              "Melanin-rich skin safety",
              "Barrier repair",
              "Holistic nutrition",
            ],
            alumniOf: [
              {
                "@type": "EducationalOrganization",
                name: "LUMS (Lahore University of Management Sciences)",
              },
            ],
            hasCredential: [
              { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "MBBS" },
              { "@type": "EducationalOccupationalCredential", name: "RMP (Registered Medical Practitioner)" },
              { "@type": "EducationalOccupationalCredential", name: "UK-Certified Aesthetic Physician & Laser Specialist" },
            ],
            sameAs: [instagramUrl, "https://drzoyaskinaesthetics.com"],
          },
        }),
      },
    ],
  }) : {},
  component: AboutRoute,
});

const credentialsShort =
  "MBBS, RMP · UK-Certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)";

function AboutRoute() {
  const pathname = useLocation({ select: (location) => location.pathname });
  return pathname.replace(/\/$/, "") === "/about" ? <AboutPage /> : <Outlet />;
}

function AboutPage() {
  return (
    <div className="page-wrap about-editorial v3-physician">
      {/* ── A. Hero & Personal Clinical Perspective ── */}
      <header className="about-editorial-hero">
        <figure className="about-editorial-figure">
          <DrZoyaPortrait size="hero" alt="Portrait of Dr. Zoya Arshad" />
          <figcaption>
            Dr. Zoya Arshad · MBBS, RMP · UK-certified Aesthetic Physician &amp; Laser Specialist
          </figcaption>
        </figure>
        <div className="about-editorial-intro">
          <h1>Dr. Zoya Arshad</h1>
          <p className="about-editorial-role">{credentialsShort}</p>
          <p>
            Every week in clinic, I meet patients who aren’t just struggling with stubborn breakouts
            or pigmentation — they are exhausted from doing too much. Between viral ten-step
            routines, aggressive DIY treatments, and procedures performed without proper skin
            preparation, skin barriers are being pushed far beyond their breaking point.
          </p>
          <p>
            I created this journal and my virtual practice to bring quiet, evidence-led precision
            back into skin health. Your skin is a living, responsive organ; it doesn’t need to be
            punished or over-sensitized to look healthy, luminous, and clear.
          </p>
        </div>
      </header>
      <nav className="v3-guide-nav" aria-label="Physician profile sections"><a href="#philosophy-heading">Clinical philosophy</a><a href="#training-heading">Training</a><a href="#consultation-heading">Consultations</a><Link to="/about/qualifications">Qualifications</Link><Link to="/about/medical-review">Medical review</Link></nav>

      {/* ── B. Clinical Philosophy: Restraint Over Aggression ── */}
      <section className="about-editorial-section" aria-labelledby="philosophy-heading">
        <h2 id="philosophy-heading">My Clinical Philosophy: Restraint Over Aggression</h2>
        <div>
          <p>
            Melanocyte reactivity varies across different skin tones and phototypes. In
            Fitzpatrick III–VI skin, aggressive lasers and harsh peels frequently trigger
            post-inflammatory hyperpigmentation — dark patches that can take months to fade and
            sometimes never fully resolve. True expertise lies in knowing when <em>not</em> to use
            high-heat modalities. A 1064nm Nd:YAG laser, calibrated carefully, can be a powerful
            tool. An ablative fractional CO₂ laser on the wrong skin type is a liability.
          </p>
          <p>
            Before any scar revision or intensive resurfacing, I calm active inflammation and repair
            the lipid moisture barrier. A compromised stratum corneum cannot protect itself;
            layering aggressive actives on broken skin produces more pigmentation, more sensitivity,
            and more frustration. Barrier first, revision second — always.
          </p>
          <p>
            My clinical nutrition training at LUMS connected what I see on the skin to what is
            happening underneath. Persistent cystic acne, hormonal pigmentation, and slow-healing
            barriers often have systemic drivers: insulin resistance, gut dysbiosis, chronic
            stress, and nutritional deficiencies. Topicals alone rarely resolve these. When I assess
            a patient, I am looking at the whole picture — not just the surface.
          </p>
        </div>
      </section>

      {/* ── C. Training & International Standards ── */}
      <section className="about-editorial-section" aria-labelledby="training-heading">
        <h2 id="training-heading">Training & International Standards</h2>
        <div>
          <p>
            My medical foundation is an MBBS degree and active licensing as a Registered Medical
            Practitioner (PMDC). That means I diagnose, prescribe, and treat as a physician — not
            as a technician. My aesthetic training was completed in the United Kingdom, covering
            advanced dermal anatomy, injectable safety, laser physics, Nd:YAG wavelength selection
            for melanin-rich skin, and complication management. I hold a separate certification in
            holistic nutrition from LUMS.
          </p>
          <Link to="/about/qualifications" className="about-editorial-link">
            Qualifications and registration →
          </Link>
        </div>
      </section>

      {/* ── D. The Virtual Consultation Model ── */}
      <section className="about-editorial-section" aria-labelledby="consultation-heading">
        <h2 id="consultation-heading">The Virtual Consultation Model</h2>
        <div>
          <p>
            I offer 100% online clinical consultations because unhurried, 30–45 minute deep-dives
            produce better outcomes than a rushed ten-minute clinic slot. We review your medical
            history, daily habits, high-resolution skin photography, and current product routine —
            then build a protocol together. No one-size-fits-all templates.
          </p>
          <p>
            Virtual consultations are appropriate for acne, melasma, barrier recovery, anti-aging
            regimens, and pre-event skin planning. They are <strong>not</strong> appropriate for
            suspicious changing moles, acute spreading infections, severe cystic abscesses requiring
            drainage, or any condition that needs physical palpation or in-person biopsy. If you
            have a rapidly changing lesion, see a dermatologist in person immediately.
          </p>
          <div className="about-editorial-actions">
            <Link to="/consultation" className="button about-editorial-button">
              Request a Consultation
            </Link>
            <Link to="/consultation/process" className="about-editorial-link">
              How consultations work →
            </Link>
          </div>
        </div>
      </section>

      {/* ── E. Why This Journal Exists ── */}
      <section className="about-editorial-section" aria-labelledby="journal-heading">
        <h2 id="journal-heading">Why This Journal Exists</h2>
        <div>
          <p>
            The internet does not lack skincare content — it lacks medical clarity. This journal is
            independent, physician-reviewed, and free of paid brand placements. Every treatment
            protocol is audited for safety across the full Fitzpatrick spectrum. Ingredient
            recommendations are based on published clinical evidence, not affiliate revenue.
          </p>
          <nav aria-label="Explore clinical tools and guides" className="about-editorial-links">
            <Link to="/about/medical-review">Read the medical review policy</Link>
            <Link to="/checker">Check ingredient compatibility</Link>
            <Link to="/quiz">Take the Fitzpatrick phototype quiz</Link>
            <Link to="/conditions">Browse the skin conditions library</Link>
          </nav>
        </div>
      </section>

      {/* ── Authority card row ── */}
      <section aria-labelledby="authority-heading" style={{ margin: "2.5rem 0" }}>
        <p className="eyebrow" id="authority-heading">EVIDENCE · EXPERTISE · TRUST</p>
        <div className="authority-cards">
          <Link to="/about/qualifications" className="authority-card">
            <span className="authority-card-icon" aria-hidden="true"><GraduationCap size={20} /></span>
            <p className="eyebrow">CREDENTIALS</p>
            <h3>Qualifications & Registration</h3>
            <p>Verified MBBS, RMP, UK-certified aesthetic and laser credentials, and LUMS nutrition certification.</p>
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

      {/* ── Pillar directory ── */}
      <section className="pillar-directory" aria-labelledby="pillars-heading">
        <h2 id="pillars-heading">Explore Dr. Zoya’s Clinical Guides</h2>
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
            <h3>Request a consultation</h3>
            <p>Start a personalised skin journey with Dr. Zoya — 100% online.</p>
          </Link>
        </div>
      </section>

      {/* ── Social verification ── */}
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

      <aside className="medical-note">
        <strong>Medical disclaimer</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
