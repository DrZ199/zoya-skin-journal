import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleHelp } from "lucide-react";
import { ConsultationCta, PageIntro } from "@/components/editorial";
import { medicalNotice, treatments } from "@/data/editorial";

export const Route = createFileRoute("/treatments/")({
  head: () => ({
    meta: [
      { title: "Aesthetic Treatment Guides | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Understand aesthetic treatments with balanced guides on chemical peels, laser resurfacing and microneedling.",
      },
      { property: "og:title", content: "Aesthetic Treatment Guides | Dr. Zoya" },
      {
        property: "og:description",
        content: "Balanced introductions to aesthetic procedures, risks and questions to ask.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TreatmentsPage,
});

function TreatmentsPage() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="TREATMENT GUIDES"
        title="Informed, never rushed."
        description="A calm, balanced introduction to aesthetic procedures—so you can ask better questions and make choices that feel right for you."
      />
      <section className="treatment-list">
        {treatments.map((treatment, index) => (
          <article key={treatment.name} className="treatment-card">
            <span className="treatment-number">0{index + 1}</span>
            <div>
              <p className="eyebrow">AESTHETIC MEDICINE</p>
              <h2>{treatment.name}</h2>
              <p className="treatment-description">{treatment.description}</p>
              <p className="treatment-detail">{treatment.detail}</p>
              <Link to="/consultation" className="text-link">
                Questions to discuss <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <CircleHelp aria-hidden="true" className="treatment-icon" />
          </article>
        ))}
      </section>
      <aside className="medical-note">
        <strong>Before considering a procedure</strong>
        <p>{medicalNotice}</p>
      </aside>
      <ConsultationCta />
    </div>
  );
}
