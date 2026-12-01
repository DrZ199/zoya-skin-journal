import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ListChecks,
  Shield,
  Stethoscope,
  Sun,
} from "lucide-react";
import { type ReactNode } from "react";
import { medicalNotice } from "@/data/editorial";
import {
  conditionsAuthor,
  type SkinCondition,
  skinConditions,
} from "@/data/conditions";
import {
  conditionExtensions,
  type ConditionExtension,
  type FitzpatrickSafetyRating,
} from "@/data/conditions-extended";
import conditionsCss from "../../conditions.css?url";

export const Route = createFileRoute("/conditions/$slug")({
  loader: ({ params }) => {
    const condition = skinConditions.find((c) => c.slug === params.slug);
    if (!condition) {
      throw notFound();
    }
    const extension = conditionExtensions[condition.slug];
    if (!extension) {
      throw notFound();
    }
    return { condition, extension };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Condition not found | Dr. Zoya Skin & Aesthetics" },
          {
            name: "description",
            content:
              "The skin condition you are looking for could not be found. Browse the full A–Z skin library for South Asian, olive, and brown skin.",
          },
          { property: "og:title", content: "Condition not found | Dr. Zoya Skin" },
        ],
        links: [{ rel: "stylesheet", href: conditionsCss }],
      };
    }
    const { condition } = loaderData;
    const title = `${condition.name} in Brown & Olive Skin (Fitzpatrick III–VI) | Dr. Zoya Skin`;
    const description = `${condition.shortDescription} Clinical guidance for South Asian, olive, and brown skin from Dr. Zoya Arshad.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${condition.name} | Dr. Zoya Skin` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "stylesheet", href: conditionsCss }],
    };
  },
  component: ConditionDetailPage,
});

function ConditionDetailPage() {
  const { condition, extension } = Route.useLoaderData();

  return (
    <div className="page-wrap condition-detail">
      <nav className="condition-back" aria-label="Back to skin library">
        <Link to="/conditions" className="text-link">
          <ArrowLeft aria-hidden="true" size={16} /> Back to skin library
        </Link>
      </nav>

      <ConditionHeader condition={condition} extension={extension} />

      <ConditionOverview condition={condition} />

      <WhatToAvoid extension={extension} />

      <FitzpatrickConsiderations condition={condition} />

      <DifferentialDiagnosis extension={extension} />

      <TieredPathway extension={extension} />

      <KeyTriggers condition={condition} />

      <InClinicTreatments condition={condition} />

      <AtHomeManagement condition={condition} />

      <WhenToSeeDoctor condition={condition} />

      <RelatedResources condition={condition} />

      <ConsultationCta condition={condition} />

      <ConditionDisclaimer />
    </div>
  );
}

// ───────────────────────── Header ─────────────────────────

function ConditionHeader({
  condition,
  extension,
}: {
  condition: SkinCondition;
  extension: ConditionExtension;
}) {
  const safetyClass = safetyBadgeClass(extension.fitzpatrickSafetyRating);
  return (
    <header className="condition-header">
      <p className="eyebrow">
        {condition.category} <span aria-hidden="true">·</span> {condition.letter}
      </p>
      <h1 className="condition-title">{condition.name}</h1>
      <p className="condition-medical-term">{condition.medicalTerm}</p>
      <div className="condition-badges">
        <span
          className={safetyClass}
          aria-label={`Fitzpatrick safety rating: ${extension.fitzpatrickSafetyRating}`}
        >
          <Shield aria-hidden="true" size={15} />
          {extension.fitzpatrickSafetyRating}
        </span>
        <span className="condition-category-badge">{condition.category}</span>
      </div>
    </header>
  );
}

function safetyBadgeClass(rating: FitzpatrickSafetyRating): string {
  if (rating === "Low PIH Risk") return "safety-badge safety-low";
  if (rating === "Moderate PIH Risk") return "safety-badge safety-moderate";
  return "safety-badge safety-high";
}

// ───────────────────────── Clinical overview ─────────────────────────

function ConditionOverview({ condition }: { condition: SkinCondition }) {
  return (
    <section className="condition-section condition-overview" aria-labelledby="overview-heading">
      <h2 id="overview-heading" className="condition-section-title">
        Clinical overview
      </h2>
      <p className="condition-overview-text">{condition.clinicalOverview}</p>
    </section>
  );
}

// ───────────────────────── What to avoid ─────────────────────────

function WhatToAvoid({ extension }: { extension: ConditionExtension }) {
  return (
    <aside
      className="condition-avoid"
      aria-labelledby="avoid-heading"
      role="note"
    >
      <div className="condition-avoid-header">
        <AlertTriangle aria-hidden="true" size={20} />
        <h2 id="avoid-heading" className="condition-avoid-title">
          What to avoid
        </h2>
      </div>
      <p className="condition-avoid-intro">
        In melanin-rich skin, the following are common drivers of rebound
        pigmentation or barrier damage. Review this list before starting any
        new product or procedure.
      </p>
      <ul className="condition-avoid-list">
        {extension.whatToAvoid.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}

// ───────────────────────── Fitzpatrick considerations ─────────────────────────

function FitzpatrickConsiderations({ condition }: { condition: SkinCondition }) {
  return (
    <section
      className="condition-section condition-highlight"
      aria-labelledby="fitz-heading"
    >
      <h2 id="fitz-heading" className="condition-section-title">
        <Sun aria-hidden="true" size={18} /> Fitzpatrick III–VI considerations
      </h2>
      <p>{condition.fitzpatrickConsiderations}</p>
    </section>
  );
}

// ───────────────────────── Differential diagnosis ─────────────────────────

function DifferentialDiagnosis({ extension }: { extension: ConditionExtension }) {
  return (
    <section
      className="condition-section"
      aria-labelledby="differential-heading"
    >
      <h2 id="differential-heading" className="condition-section-title">
        Is it {extension.differentialDiagnosis[0]?.condition ?? "this"} — or something else?
      </h2>
      <p className="condition-section-intro">
        Several conditions can look similar. These distinctions guide a clinical
        assessment — they are not a substitute for one.
      </p>
      <div className="differential-grid">
        {extension.differentialDiagnosis.map((entry) => (
          <article key={entry.condition} className="differential-card">
            <p className="eyebrow">LOOKALIKE</p>
            <h3 className="differential-condition">{entry.condition}</h3>
            <p className="differential-distinction">{entry.distinction}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// ───────────────────────── Tiered clinical pathway ─────────────────────────

function TieredPathway({ extension }: { extension: ConditionExtension }) {
  return (
    <section
      className="condition-section"
      aria-labelledby="pathway-heading"
    >
      <h2 id="pathway-heading" className="condition-section-title">
        <ListChecks aria-hidden="true" size={18} /> A tiered clinical pathway
      </h2>
      <p className="condition-section-intro">
        A staged approach — always starting with barrier and sun protection,
        proceeding to in-clinic procedures only once the skin is stable, and
        finishing with lifelong maintenance. Brown skin rewards patience.
      </p>
      <ol className="pathway-list">
        {extension.tieredClinicalPathway.map((step, index) => (
          <li key={step.step} className="pathway-step">
            <span className="pathway-number" aria-hidden="true">
              {index + 1}
            </span>
            <div className="pathway-content">
              <p className="pathway-step-label">{step.step}</p>
              <h3 className="pathway-step-title">{step.title}</h3>
              <p className="pathway-step-desc">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ───────────────────────── Key triggers ─────────────────────────

function KeyTriggers({ condition }: { condition: SkinCondition }) {
  return (
    <ConditionSection title="Key triggers">
      <ul className="condition-bullet-list">
        {condition.keyTriggers.map((trigger) => (
          <li key={trigger}>{trigger}</li>
        ))}
      </ul>
    </ConditionSection>
  );
}

// ───────────────────────── In-clinic treatments ─────────────────────────

function InClinicTreatments({ condition }: { condition: SkinCondition }) {
  return (
    <section className="condition-section" aria-labelledby="clinic-heading">
      <h2 id="clinic-heading" className="condition-section-title">
        <Stethoscope aria-hidden="true" size={18} /> In-clinic treatments
      </h2>
      <p className="condition-section-intro">
        Performed by Dr. Zoya or a qualified clinician, with settings selected
        for Fitzpatrick III–VI.
      </p>
      <ul className="condition-bullet-list">
        {condition.inClinicTreatments.map((treatment) => (
          <li key={treatment}>{treatment}</li>
        ))}
      </ul>
    </section>
  );
}

// ───────────────────────── At-home management ─────────────────────────

function AtHomeManagement({ condition }: { condition: SkinCondition }) {
  return (
    <ConditionSection title="At-home management">
      <ul className="condition-bullet-list">
        {condition.atHomeManagement.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </ConditionSection>
  );
}

// ───────────────────────── When to see a doctor ─────────────────────────

function WhenToSeeDoctor({ condition }: { condition: SkinCondition }) {
  return (
    <aside
      className="condition-section condition-highlight condition-doctor"
      aria-labelledby="doctor-heading"
    >
      <h2 id="doctor-heading" className="condition-section-title">
        <AlertTriangle aria-hidden="true" size={18} /> When to see a doctor
      </h2>
      <p>{condition.whenToSeeDoctor}</p>
    </aside>
  );
}

// ───────────────────────── Related resources ─────────────────────────

function RelatedResources({ condition }: { condition: SkinCondition }) {
  const hasTreatments = condition.relatedTreatments.length > 0;
  const hasArticles = condition.relatedArticleSlugs.length > 0;
  if (!hasTreatments && !hasArticles) {
    return null;
  }
  return (
    <section className="condition-section" aria-labelledby="related-heading">
      <h2 id="related-heading" className="condition-section-title">
        Related treatments & journal guides
      </h2>
      <div className="condition-related">
        {hasTreatments && (
          <div>
            <p className="eyebrow">TREATMENTS</p>
            <ul className="related-pills">
              {condition.relatedTreatments.map((treatment) => (
                <li key={treatment}>{treatment}</li>
              ))}
            </ul>
          </div>
        )}
        {hasArticles && (
          <div>
            <p className="eyebrow">JOURNAL GUIDES</p>
            <ul className="related-links">
              {condition.relatedArticleSlugs.map((slug) => (
                <li key={slug}>
                  <Link to="/articles/$slug" params={{ slug }}>
                    <BookOpen aria-hidden="true" size={15} /> Read guide
                    <ArrowRight aria-hidden="true" size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

// ───────────────────────── Consultation CTA ─────────────────────────

function ConsultationCta({ condition }: { condition: SkinCondition }) {
  return (
    <section className="condition-cta" aria-labelledby="cta-heading">
      <div className="condition-cta-inner">
        <p className="eyebrow">PERSONALISED CARE</p>
        <h2 id="cta-heading" className="condition-cta-title">
          Book a consultation about {condition.name}
        </h2>
        <p className="condition-cta-text">
          Every skin is individual. A clinical assessment with {conditionsAuthor.name}{" "}
          identifies your specific triggers, skin type, and the safest
          evidence-informed plan for your skin — never a one-size-fits-all
          protocol.
        </p>
        <div className="condition-cta-actions">
          <Link to="/consultation" className="button button-dark">
            <Calendar aria-hidden="true" size={16} /> Book a clinical consultation
          </Link>
          <Link to="/conditions" className="text-link">
            Explore the full library <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <aside className="condition-warning"><strong>What to avoid</strong><ul>{condition.whatToAvoid?.map((item) => <li key={item}>{item}</li>) ?? <li>Avoid harsh scrubs, unverified bleaching mixtures, potent topical steroid creams without medical direction, picking, and any procedure during active inflammation or infection.</li>}</ul></aside>
      </section>
      <section className="condition-pathway">
        <h2>Clinical treatment pathway</h2>
        {condition.clinicalPathway ? <ol>{condition.clinicalPathway.map((item) => <li key={item.step}><strong>{item.step}:</strong> {item.detail}</li>)}</ol> : <ol>
          <li><strong>First-line barrier and topical preparation:</strong> {condition.atHomeManagement.slice(0, 2).join("; ")}.</li>
          <li><strong>In-clinic medical aesthetics:</strong> {condition.inClinicTreatments.join("; ")}.</li>
          <li><strong>Maintenance and recurrence prevention:</strong> protect against relevant triggers, maintain sun protection, and review a changing treatment plan with a clinician.</li>
        </ol>}
      </section>
      <section className="condition-differential"><h2>Could it be something else?</h2>{condition.differentialDiagnosis ? <dl>{condition.differentialDiagnosis.map((item) => <div key={item.comparison}><dt>{item.comparison}</dt><dd>{item.distinction}</dd></div>)}</dl> : <p>Several conditions can look similar. A changing, painful, bleeding, widespread, or treatment-resistant presentation needs an in-person assessment rather than self-diagnosis.</p>}</section>
      <section><h2>When to seek medical care</h2><p>{condition.whenToSeeDoctor}</p></section>
      {condition.citations?.length ? <section className="condition-citations"><h2>Clinical references</h2><ol>{condition.citations.map((citation) => <li key={citation.url}><a href={citation.url} target="_blank" rel="noreferrer">{citation.label}</a></li>)}</ol></section> : null}
      {related.length ? <section><h2>Related journal guidance</h2><ul>{related.map((slug) => <li key={slug}><Link to="/articles/$slug" params={{ slug }}>Read the related clinical guide <ArrowRight aria-hidden="true" /></Link></li>)}</ul></section> : null}
      <aside className="consultation-callout"><strong>Personalised skin analysis</strong><p>For a plan tailored to your skin, history and concern, <Link to="/consultation">book a consultation with Dr. Zoya Arshad</Link>.</p></aside>
      <aside className="medical-note"><strong>Medical information notice</strong><p>{medicalNotice}</p></aside>
    </article>
  );
}
