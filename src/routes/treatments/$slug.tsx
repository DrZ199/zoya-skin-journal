import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  Activity,
  Layers,
  Shield,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import type { ReactNode } from "react";
import { articles, medicalNotice } from "@/data/editorial";
import { skinConditions } from "@/data/conditions";
import { treatmentsData, type Treatment } from "@/data/treatments";
import { treatmentSafety } from "@/data/treatment-safety";
import treatmentsCss from "../../treatments.css?url";
import editorialSystemCss from "../../editorial-system.css?url";

export const Route = createFileRoute("/treatments/$slug")({
  loader: ({ params }) => {
    const treatment = treatmentsData.find((t) => t.slug === params.slug);
    if (!treatment) {
      throw notFound();
    }
    return { treatment };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Treatment not found | Dr. Zoya Skin & Aesthetics" },
          {
            name: "description",
            content:
              "The treatment you are looking for could not be found. Browse the full in-clinic treatment catalogue for Fitzpatrick III–VI skin at Dr. Zoya Skin & Aesthetics.",
          },
          { property: "og:title", content: "Treatment not found | Dr. Zoya Skin" },
        ],
        links: [
          { rel: "stylesheet", href: treatmentsCss },
          { rel: "stylesheet", href: editorialSystemCss },
        ],
      };
    }
    const { treatment } = loaderData;
    const title = `${treatment.name} | Dr. Zoya Skin & Aesthetics`;
    const description = treatment.shortDescription;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${treatment.name} | Dr. Zoya` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "stylesheet", href: treatmentsCss },
        { rel: "stylesheet", href: editorialSystemCss },
        { rel: "canonical", href: `https://www.drzoyaskinaesthetics.com/treatments/${treatment.slug}` },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "MedicalProcedure", name: treatment.name, procedureType: treatment.slug === "microneedling-cit" ? "https://schema.org/PercutaneousProcedure" : "https://schema.org/NoninvasiveProcedure", howPerformed: treatment.clinicalOverview, followup: treatment.postTreatmentCare.join(" "), adverseOutcome: (treatmentSafety[treatment.slug]?.risks ?? []).map(name => ({ "@type": "MedicalEntity", name })) }) }],
    };
  },
  component: TreatmentDetailPage,
});

function TreatmentDetailPage() {
  const { treatment } = Route.useLoaderData();

  return (
    <div className="page-wrap treatment-detail v3-clinical-detail">
      <nav className="treatment-back" aria-label="Back to treatments">
        <Link to="/treatments" className="treatment-back-link">
          <ArrowLeft aria-hidden="true" size={16} /> All treatments
        </Link>
      </nav>
      <nav className="v3-guide-nav" aria-label="Guide sections"><a href="#overview-heading">Overview</a><a href="#pre-heading">Preparation</a><a href="#post-heading">Aftercare</a><a href="#warning-heading">Safety</a><a href="#related-heading">Related reading</a></nav>

      <TreatmentHeader treatment={treatment} />
      <TreatmentMetrics treatment={treatment} />
      <ClinicalOverview treatment={treatment} />
      <PreTreatmentPriming treatment={treatment} />
      <PostTreatmentCare treatment={treatment} />
      <SafetyCriteria treatment={treatment} />
      <ContraindicatedIngredients treatment={treatment} />
      <ConditionsTreated treatment={treatment} />
      <RelatedArticles treatment={treatment} />
      <ConsultationCta treatment={treatment} />
      <TreatmentDisclaimer treatment={treatment} />
    </div>
  );
}

// ───────────────────────── Header ─────────────────────────

function TreatmentHeader({ treatment }: { treatment: Treatment }) {
  return (
    <header className="treatment-header">
      <p className="eyebrow treatment-category-badge">{treatment.category}</p>
      <h1>{treatment.name}</h1>
      <p className="treatment-short-description">{treatment.shortDescription}</p>
    </header>
  );
}

// ───────────────────────── At-a-glance metrics ─────────────────────────

function TreatmentMetrics({ treatment }: { treatment: Treatment }) {
  return (
    <section
      className="treatment-metrics"
      aria-label="At-a-glance clinical metrics"
    >
      <MetricCard
        icon={<Clock aria-hidden="true" />}
        label="Downtime"
        value={treatment.downtime}
      />
      <MetricCard
        icon={<Activity aria-hidden="true" />}
        label="What it may feel like"
        value={treatment.sensation}
      />
      <MetricCard
        icon={<Layers aria-hidden="true" />}
        label="Recommended Sessions"
        value={treatment.recommendedSessions}
      />
      <MetricCard
        icon={<Shield aria-hidden="true" />}
        label="Ideal Fitzpatrick Types"
        value={treatment.idealFitzpatrick}
      />
    </section>
  );
}

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="metric-card">
      <div className="metric-icon" aria-hidden="true">
        {icon}
      </div>
      <p className="metric-label">{label}</p>
      <p className="metric-value">{value}</p>
    </div>
  );
}

// ───────────────────────── Clinical overview ─────────────────────────

function ClinicalOverview({ treatment }: { treatment: Treatment }) {
  return (
    <section
      className="treatment-section treatment-overview-section"
      aria-labelledby="overview-heading"
    >
      <h2 id="overview-heading">Clinical Overview</h2>
      <p className="treatment-overview">{treatment.clinicalOverview}</p>
    </section>
  );
}

// ───────────────────────── Pre-treatment priming ─────────────────────────

function PreTreatmentPriming({ treatment }: { treatment: Treatment }) {
  return (
    <section className="treatment-section" aria-labelledby="pre-heading">
      <h2 id="pre-heading">Pre-Treatment Priming Protocol</h2>
      <p className="treatment-section-intro">
        Discuss whether these steps are appropriate before your first session. Priming may reduce
        complication risk and improves outcomes — especially in melanin-rich
        skin.
      </p>
      <ol className="treatment-checklist treatment-checklist-numbered">
        {treatment.preTreatmentPriming.map((item, index) => (
          <li key={item} className="checklist-item">
            <span className="checklist-number" aria-hidden="true">
              {index + 1}
            </span>
            <span className="checklist-text">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ───────────────────────── Post-treatment care ─────────────────────────

function PostTreatmentCare({ treatment }: { treatment: Treatment }) {
  return (
    <section className="treatment-section" aria-labelledby="post-heading">
      <h2 id="post-heading">Post-Treatment Care Checklist</h2>
      <p className="treatment-section-intro">
        Follow these steps for the duration advised — typically 5–7 days — to
        protect the barrier and prevent post-inflammatory hyperpigmentation.
      </p>
      <ul className="treatment-checklist treatment-checklist-checks">
        {treatment.postTreatmentCare.map((item) => (
          <li key={item} className="checklist-item">
            <CheckCircle
              aria-hidden="true"
              size={18}
              className="checklist-icon"
            />
            <span className="checklist-text">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ───────────────────────── Contraindicated ingredients ─────────────────────────

function ContraindicatedIngredients({ treatment }: { treatment: Treatment }) {
  return (
    <aside
      className="treatment-warning"
      aria-labelledby="warning-heading"
      role="note"
    >
      <div className="warning-header">
        <AlertTriangle aria-hidden="true" size={20} />
        <h2 id="warning-heading" className="warning-title">
          Contraindicated Active Ingredients
        </h2>
      </div>
      <p className="warning-intro">
        Avoid the following before and between sessions. They increase
        irritation, photosensitivity, or the risk of post-inflammatory
        hyperpigmentation in melanin-rich skin. Resume each only after your
        clinician confirms barrier recovery at the follow-up review.
      </p>
      <ul className="warning-list">
        {treatment.contraindicatedIngredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}

// ───────────────────────── Conditions treated ─────────────────────────

function ConditionsTreated({ treatment }: { treatment: Treatment }) {
  if (treatment.conditionsTreated.length === 0) {
    return null;
  }
  return (
    <section className="treatment-section" aria-labelledby="conditions-heading">
      <h2 id="conditions-heading">Conditions Treated</h2>
      <p className="treatment-section-intro">
        This treatment may be considered for selected patients with the following skin
        concerns. Tap a pill to read its clinical brief.
      </p>
      <ul className="condition-pills">
        {treatment.conditionsTreated.map((slug) => {
          const condition = skinConditions.find((c) => c.slug === slug);
          if (!condition) return null;
          const label = condition.name;
          return (
            <li key={slug}>
              <Link to="/conditions/$slug" params={{ slug }}>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ───────────────────────── Related journal articles ─────────────────────────

function RelatedArticles({ treatment }: { treatment: Treatment }) {
  if (treatment.relatedArticleSlugs.length === 0) {
    return null;
  }
  return (
    <section className="treatment-section" aria-labelledby="related-heading">
      <h2 id="related-heading">Related Journal Articles</h2>
      <ul className="related-articles">
        {treatment.relatedArticleSlugs.map((slug) => (
          <li key={slug}>
            <Link to="/articles/$slug" params={{ slug }}>
              <BookOpen aria-hidden="true" size={16} />
              <span>{articles.find((article) => article.slug === slug)?.title ?? "Read the journal guide"}</span>
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

// ───────────────────────── Consultation CTA ─────────────────────────

function ConsultationCta({ treatment }: { treatment: Treatment }) {
  return (
    <section
      className="consultation-cta treatment-cta"
      aria-labelledby="cta-heading"
    >
      <div className="treatment-cta-copy">
        <p className="eyebrow">YOUR NEXT STEP</p>
        <h2 id="cta-heading">Book a {treatment.name} consultation</h2>
        <p>
          An individualised clinical assessment confirms whether this treatment
          is appropriate for your skin type, history, and goals — and tailors
          depth, settings, and session cadence accordingly.
        </p>
      </div>
      <Link to="/consultation" className="button button-dark">
        <Calendar aria-hidden="true" size={16} /> Book consultation
      </Link>
    </section>
  );
}

// ───────────────────────── Disclaimer ─────────────────────────

function TreatmentDisclaimer({ treatment }: { treatment: Treatment }) {
  return (
    <>
      <aside className="medical-note">
        <strong>Medical disclaimer</strong>
        <p>{medicalNotice}</p>
      </aside>
      <p className="treatment-reviewer">
        Clinically reviewed by {treatment.medicalReviewer.name},{" "}
        {treatment.medicalReviewer.credentials}.
      </p>
    </>
  );
}

function SafetyCriteria({ treatment }: { treatment: Treatment }) {
  const safety = treatmentSafety[treatment.slug];
  if (!safety) return null;
  return <aside className="treatment-warning"><h2>Contraindications &amp; Safety Criteria</h2><p>Defer treatment or seek individual clinical clearance in these circumstances:</p><ul className="warning-list">{safety.criteria.map(item => <li key={item}>{item}</li>)}</ul><h3>Potential adverse outcomes</h3><ul className="warning-list">{safety.risks.map(item => <li key={item}>{item}</li>)}</ul></aside>;
}
