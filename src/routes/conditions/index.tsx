import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Fingerprint } from "lucide-react";
import { PageIntro } from "@/components/editorial";
import { conditions, medicalNotice } from "@/data/editorial";

export const Route = createFileRoute("/conditions/")({
  head: () => ({
    meta: [
      { title: "Skin Conditions A–Z | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Explore clear, balanced introductions to common skin concerns, from acne and barrier dysfunction to melasma and rosacea.",
      },
      { property: "og:title", content: "Skin Conditions A–Z | Dr. Zoya" },
      {
        property: "og:description",
        content: "Clear, considered introductions to common skin concerns.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConditionsPage,
});

function ConditionsPage() {
  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="THE SKIN LIBRARY · A–Z"
        title="Understand your skin."
        description="Clear introductions to common skin concerns, written to support informed conversations with your own healthcare professional."
      />
      <div className="alphabet-bar" aria-label="Conditions listed alphabetically">
        A <span>—</span> B <span>—</span> C <span>—</span> M <span>—</span> R
      </div>
      <div className="reference-grid">
        {conditions.map((item) => (
          <article className="reference-card" key={item.name}>
            <div className="reference-card-top">
              <span>{item.letter}</span>
              <Fingerprint aria-hidden="true" />
            </div>
            <p className="eyebrow">{item.topic}</p>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <Link to="/articles" className="text-link">
              Read related stories <ArrowRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <aside className="medical-note">
        <strong>Every skin is individual</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}
