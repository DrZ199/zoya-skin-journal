import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  Droplets,
  Sparkles,
  Zap,
  ScanLine,
} from "lucide-react";
import type { ReactNode } from "react";
import { PageIntro } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";
import {
  treatmentsData,
  treatmentsNotice,
  treatmentsReviewer,
  type Treatment,
} from "@/data/treatments";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    meta: [
      { title: "Treatments | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "A focused portfolio of evidence-informed in-clinic treatments — chemical peels, microneedling, Nd:YAG laser, and medical-grade hydrafacials — calibrated for Fitzpatrick III–VI skin.",
      },
      { property: "og:title", content: "Treatments | Dr. Zoya Skin & Aesthetics" },
      { property: "og:type", content: "website" },
      {
        property: "og:description",
        content:
          "Chemical peels, collagen induction therapy, 1064nm Nd:YAG laser, and barrier-infusion hydrafacials — each calibrated for melanin-rich skin.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TreatmentsIndexPage,
});

// Per-treatment icons keyed by slug — kept in sync with treatmentsData.
// A Sparkles fallback is used if a slug is not yet mapped.
const treatmentIcons: Record<string, ReactNode> = {
  "chemical-peels": <Droplets aria-hidden="true" />,
  "microneedling-cit": <Sparkles aria-hidden="true" />,
  "ndyag-laser": <Zap aria-hidden="true" />,
  "hydrafacial-barrier-infusion": <ScanLine aria-hidden="true" />,
};

function TreatmentsIndexPage() {
  return (
    <div className="page-wrap v3-treatment-library">
      <PageIntro
        eyebrow="CLINICAL TREATMENT GUIDES"
        title="Precision care, informed choices."
        description="A focused portfolio of evidence-informed in-clinic treatments, calibrated for diverse skin phototypes and melanin-rich skin (Fitzpatrick III–VI). Every protocol is reviewed by Dr. Zoya Arshad and tailored to your skin type, history, and goals in a one-to-one consultation."
      />

      <div className="v3-library-note"><strong>Understand your options before treatment</strong><p>These guides explain procedures, recovery and safety considerations. Consult Dr. Zoya online to discuss individual suitability and service availability.</p><Link to="/consultation/process" className="text-link">How consultations work <ArrowRight aria-hidden="true" size={16} /></Link></div>
      {/* ── Treatment catalogue ── */}
      <section className="treatment-list" aria-label="Treatment catalogue">
        {treatmentsData.map((treatment, index) => (
          <TreatmentCard
            key={treatment.slug}
            treatment={treatment}
            number={String(index + 1).padStart(2, "0")}
          />
        ))}
      </section>

      {/* ── Authorship ── */}
      <section className="treatments-authorship" aria-label="Clinical authorship">
        <p className="eyebrow">CLINICAL AUTHORSHIP</p>
        <h2>Reviewed by {treatmentsReviewer.name}</h2>
        <p className="authorship-credentials">{treatmentsReviewer.credentials}</p>
        <p className="authorship-note">
          This treatment library is written for general educational purposes and focuses
          on the considerations of Fitzpatrick skin types III–VI, including melanin-rich skin and Fitzpatrick phototypes III–VI. It is not a prescription and not a substitute for an
          individual medical consultation.
        </p>
      </section>

      {/* ── Consultation CTA ── */}
      <section className="consultation-cta">
        <div>
          <p className="eyebrow">YOUR NEXT STEP</p>
          <h2>Not sure which treatment is right for you?</h2>
          <p>
            Book a clinical consultation and Dr. Zoya will map a personalised treatment
            plan to your skin type, concerns, and timeline — selecting depth, settings,
            and session cadence with attention to safety and realistic outcomes.
          </p>
        </div>
        <Link to="/consultation" className="button button-dark">
          <Calendar aria-hidden="true" size={16} /> Book a consultation
        </Link>
      </section>

      {/* ── Medical disclaimer ── */}
      <aside className="medical-note">
        <strong>Every treatment is individual</strong>
        <p>{treatmentsNotice}</p>
      </aside>

      {/* ── Reused journal disclaimer for compatibility ── */}
      <p className="treatment-disclaimer">{medicalNotice}</p>
    </div>
  );
}

// ───────────────────────── Treatment Card ─────────────────────────

function TreatmentCard({
  treatment,
  number,
}: {
  treatment: Treatment;
  number: string;
}) {
  return (
    <article className="treatment-card">
      <div className="treatment-number" aria-hidden="true">
        {number}
      </div>
      <div className="treatment-icon" aria-hidden="true">
        {treatmentIcons[treatment.slug] ?? <Sparkles aria-hidden="true" />}
      </div>
      <p className="eyebrow">{treatment.category}</p>
      <h2 className="treatment-name">
        <Link to="/treatments/$slug" params={{ slug: treatment.slug }}>
          {treatment.name}
        </Link>
      </h2>
      <p className="treatment-description">{treatment.shortDescription}</p>
      <p className="treatment-detail">
        <span className="treatment-detail-pair">
          Downtime · {treatment.downtime}
        </span>
        <span className="treatment-detail-pair">
          Sessions · {treatment.recommendedSessions}
        </span>
        <span className="treatment-detail-pair">
          {treatment.sensation}
        </span>
      </p>
      <Link
        to="/treatments/$slug"
        params={{ slug: treatment.slug }}
        className="text-link treatment-card-link"
      >
        Read the clinical brief <ArrowRight aria-hidden="true" size={15} />
      </Link>
    </article>
  );
}
