import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { medicalNotice } from "@/data/editorial";
import { conditionsAuthor, skinConditions } from "@/data/conditions";

export const Route = createFileRoute("/conditions/$slug")({
  loader: ({ params }) => {
    const condition = skinConditions.find((item) => item.slug === params.slug);
    if (!condition) throw notFound();
    return { condition };
  },
  head: ({ loaderData }) => {
    const condition = loaderData?.condition;
    if (!condition) return { meta: [{ name: "robots", content: "noindex" }] };
    const description = `${condition.name} in brown and olive skin: evidence-informed management, Fitzpatrick III–VI safety and physician review by Dr. Zoya.`;
    return {
      meta: [
        { title: `${condition.name} in Brown & Olive Skin (Fitzpatrick III–VI) | Dr. Zoya Skin` },
        { name: "description", content: description },
        { property: "og:title", content: `${condition.name} in Brown & Olive Skin | Dr. Zoya` },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "MedicalWebPage",
              name: condition.name,
              description,
              reviewedBy: { "@type": "Person", name: "Dr. Zoya Arshad", jobTitle: conditionsAuthor.credentials },
              mainEntity: {
                "@type": "MedicalCondition",
                name: condition.name,
                alternateName: condition.medicalTerm,
                signOrSymptom: condition.keyTriggers.map((name) => ({ "@type": "MedicalSymptom", name })),
                riskFactor: condition.keyTriggers.map((name) => ({ "@type": "MedicalRiskFactor", name })),
                possibleTreatment: condition.inClinicTreatments.map((name) => ({ "@type": "MedicalProcedure", name })),
              },
            },
          ],
        }),
      }],
    };
  },
  component: ConditionGuide,
});

function ConditionGuide() {
  const { condition } = Route.useLoaderData();
  const risk = condition.category === "Pigmentation & Melanin" || condition.category === "Acne & Texture" ? "High PIH risk" : "Moderate PIH risk";
  const related = condition.relatedArticleSlugs;
  return (
    <article className="page-wrap condition-guide">
      <nav className="condition-breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight aria-hidden="true" /><Link to="/conditions">Skin Library</Link><ChevronRight aria-hidden="true" /><span>{condition.category}</span><ChevronRight aria-hidden="true" /><span aria-current="page">{condition.name}</span>
      </nav>
      <header className="condition-guide-header">
        <p className="eyebrow">{condition.category} · CLINICALLY REVIEWED</p>
        <h1>{condition.name} in Brown & Olive Skin</h1>
        <p className="condition-medical-term">{condition.medicalTerm}</p>
        <p>{condition.clinicalOverview}</p>
        <span className="fitzpatrick-badge">{risk} · Fitzpatrick III–VI</span>
      </header>
      <section className="condition-guide-grid">
        <div>
          <h2>Fitzpatrick III–VI safety framework</h2>
          <p>{condition.fitzpatrickConsiderations}</p>
          <p><strong>Modality guidance:</strong> Use a conservative, diagnosis-led approach. Thermal procedures may need additional caution where pigmentation risk or active inflammation is present; non-thermal options still require a clinician-led plan.</p>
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
