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
import { articles, medicalNotice } from "@/data/editorial";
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
import { treatmentsData } from "@/data/treatments";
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
              "The skin condition you are looking for could not be found. Browse the full A–Z skin library for diverse skin phototypes.",
          },
          { property: "og:title", content: "Condition not found | Dr. Zoya Skin" },
        ],
        links: [{ rel: "stylesheet", href: conditionsCss }],
      };
    }
    const { condition } = loaderData;
    const title = `${condition.name} (Clinical Guide) | Dr. Zoya Skin`;
    const description = `${condition.shortDescription} Clinical guidance for diverse skin phototypes from Dr. Zoya Arshad.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: `${condition.name} | Dr. Zoya Skin` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "MedicalCondition", name: condition.name, alternateName: condition.medicalTerm, description: condition.shortDescription, associatedPathophysiology: condition.clinicalOverview, possibleTreatment: treatmentsData.filter(t => t.conditionsTreated.includes(condition.slug)).map(t => ({ "@type": "MedicalTherapy", name: t.name, url: `https://www.drzoyaskinaesthetics.com/treatments/${t.slug}` })) }, { "@type": "BreadcrumbList", itemListElement: ["Home", "Conditions", condition.name].map((name, index) => ({ "@type": "ListItem", position: index + 1, name, item: "https://www.drzoyaskinaesthetics.com" + ["/", "/conditions", `/conditions/${condition.slug}`][index] })) }] }) }],
      links: [
        { rel: "stylesheet", href: conditionsCss },
        { rel: "canonical", href: `https://www.drzoyaskinaesthetics.com/conditions/${condition.slug}` },
      ],
    };
  },
  component: ConditionDetailPage,
});

function ConditionDetailPage() {
  const { condition, extension } = Route.useLoaderData();

  return (
    <div className="page-wrap condition-detail v3-clinical-detail">
      <nav className="condition-back" aria-label="Back to skin library">
        <Link to="/conditions" className="text-link">
          <ArrowLeft aria-hidden="true" size={16} /> Back to skin library
        </Link>
      </nav>
      <ConditionHeader condition={condition} extension={extension} />
      <div className="condition-guide-layout">
        <nav className="condition-guide-nav" aria-label="In this guide">
          <h2>In this guide</h2>
          <ul>
            <li><a href="#overview-heading">Overview</a></li>
            <li><a href="#doctor-heading">When to see a doctor</a></li>
            <li><a href="#home-care-heading">At-home care</a></li>
            <li><a href="#avoid-heading">What to avoid</a></li>
            <li><a href="#clinic-heading">Treatment options</a></li>
            <li><a href="#differential-heading">Similar conditions</a></li>
          </ul>
        </nav>

        <div className="condition-guide-content">
          <ConditionOverview condition={condition} />
          <WhenToSeeDoctor condition={condition} />
          <AtHomeManagement condition={condition} />
          <WhatToAvoid extension={extension} />
          <KeyTriggers condition={condition} />
          <FitzpatrickConsiderations condition={condition} />
          <InClinicTreatments condition={condition} />
          <RecommendedModalities condition={condition} />
          <TieredPathway extension={extension} />
          <DifferentialDiagnosis extension={extension} />
          <RelatedResources condition={condition} />
          {!!condition.citations?.length && (
            <ConditionSection title="Sources and further reading">
              <ul>{condition.citations.map((source) => <li key={source.url}><a className="text-link" href={source.url}>{source.label}</a></li>)}</ul>
            </ConditionSection>
          )}
        </div>
      </div>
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
  const rating = extension.fitzpatrickSafetyRating;
  return (
    <header className="condition-header">
      <p className="eyebrow">
        {condition.category}
      </p>
      <h1 className="condition-title">{condition.name}</h1>
      {condition.medicalTerm.toLowerCase() !== condition.name.toLowerCase() && (
        <p className="condition-medical-term">{condition.medicalTerm}</p>
      )}
      <p className="condition-guide-summary">{condition.shortDescription}</p>
      <p className="condition-guide-author">
        <Link to="/about">{conditionsAuthor.name}</Link>
        <span>Educational information for patients</span>
      </p>
      <div className="condition-badges">
        {rating && <span
          className={safetyBadgeClass(rating)}
          aria-label={`Fitzpatrick safety rating: ${extension.fitzpatrickSafetyRating}`}
        >
          <Shield aria-hidden="true" size={15} />
          {rating}
        </span>}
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
        Overview
      </h2>
      <p className="condition-overview-text">{condition.clinicalOverview}</p>
    </section>
  );
}

// ───────────────────────── What to avoid ─────────────────────────

function WhatToAvoid({ extension }: { extension: ConditionExtension }) {
  return (
    <aside className="condition-avoid" aria-labelledby="avoid-heading" role="note">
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
    <section className="condition-section condition-highlight" aria-labelledby="fitz-heading">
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
    <section className="condition-section" aria-labelledby="differential-heading">
      <h2 id="differential-heading" className="condition-section-title">
        What else can look similar?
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
    <section className="condition-section" aria-labelledby="pathway-heading">
      <h2 id="pathway-heading" className="condition-section-title">
        <ListChecks aria-hidden="true" size={18} /> A tiered clinical pathway
      </h2>
      <p className="condition-section-intro">
        Use these steps to discuss assessment, treatment options and follow-up with a qualified clinician.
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
        Options depend on your diagnosis, skin and medical history.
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
    <ConditionSection title="At-home care" headingId="home-care-heading">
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
                    <BookOpen aria-hidden="true" size={15} />{" "}
                    {articles.find((article) => article.slug === slug)?.title ?? "Read guide"}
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
      </div>
    </section>
  );
}

// ───────────────────────── Disclaimer ─────────────────────────

function ConditionDisclaimer() {
  return (
    <aside className="medical-note condition-disclaimer">
      <strong>Medical disclaimer</strong>
      <p>{medicalNotice}</p>
    </aside>
  );
}

// ───────────────────────── Section wrapper helper ─────────────────────────

function ConditionSection({
  title,
  headingId,
  children,
}: {
  title: string;
  headingId?: string;
  children: ReactNode;
}) {
  return (
    <section className="condition-section" aria-labelledby={headingId}>
      <h2 id={headingId} className="condition-section-title">{title}</h2>
      {children}
    </section>
  );
}

function RecommendedModalities({ condition }: { condition: SkinCondition }) {
  const matches = treatmentsData.filter(t => t.conditionsTreated.includes(condition.slug));
  if (!matches.length) return null;
  return <section className="condition-section"><h2 className="condition-section-title">Explore related procedures</h2><p>Options to discuss after diagnosis; suitability is individual.</p><ul className="related-links">{matches.map(t => <li key={t.slug}><Link to="/treatments/$slug" params={{ slug: t.slug }}>{t.name}</Link></li>)}</ul></section>;
}
