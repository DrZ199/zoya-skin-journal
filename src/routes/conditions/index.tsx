import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Eye,
  Fingerprint,
  Search,
  Stethoscope,
  X,
} from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useMemo, useState } from "react";
import { PageIntro } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";
import {
  activeLetters,
  categoryTabs,
  type ConditionCategory,
  type SkinCondition,
  conditionsAuthor,
  conditionsNotice,
  skinConditions,
} from "@/data/conditions";
import conditionsCss from "../../conditions.css?url";

export const Route = createFileRoute("/conditions/")({
  head: () => ({
    meta: [
      { title: "Skin Conditions A–Z | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "A clinical-grade dermatology library for South Asian and brown skin — melasma, PIH, acne scars, rosacea, hair loss and more, with Fitzpatrick-aware guidance.",
      },
      { property: "og:title", content: "Skin Conditions A–Z | Dr. Zoya" },
      {
        property: "og:description",
        content:
          "Evidence-informed introductions to common skin concerns, written for melanin-rich skin.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: conditionsCss }],
  }),
  component: ConditionsPage,
});

function ConditionsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ConditionCategory | "All">("All");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [selected, setSelected] = useState<SkinCondition | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return skinConditions
      .filter((c) => activeCategory === "All" || c.category === activeCategory)
      .filter((c) => activeLetter === null || c.letter.toUpperCase() === activeLetter)
      .filter(
        (c) =>
          q === "" ||
          `${c.name} ${c.medicalTerm} ${c.shortDescription} ${c.clinicalOverview} ${c.keyTriggers.join(" ")} ${c.category}`
            .toLowerCase()
            .includes(q),
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [search, activeCategory, activeLetter]);

  return (
    <div className="page-wrap">
      <PageIntro
        eyebrow="THE SKIN LIBRARY · CLINICAL A–Z"
        title="Understand your skin."
        description="An evidence-informed dermatology directory, written with special attention to South Asian, olive, and brown skin (Fitzpatrick III–VI). Every entry is reviewed by Dr. Zoya Arshad to support — not replace — an individual clinical consultation."
      />

      {/* ── Toolbar: search + category tabs + A-Z nav ── */}
      <section className="library-tools conditions-tools" aria-label="Filter the skin library">
        <label className="library-search">
          <span className="sr-only">Search skin conditions</span>
          <Search aria-hidden="true" />
          <input
            type="search"
            placeholder="Search by condition, symptom, or keyword…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <div className="category-tabs" role="tablist" aria-label="Filter by category">
          {categoryTabs.map((tab) => (
            <button
              key={tab.value}
              role="tab"
              aria-selected={activeCategory === tab.value}
              className={`category-tab${activeCategory === tab.value ? " active" : ""}`}
              onClick={() => setActiveCategory(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <nav className="alphabet-bar alphabet-bar-interactive" aria-label="Filter by first letter">
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => {
            const isActive = activeLetters.includes(letter);
            const isSelected = activeLetter === letter;
            return (
              <button
                key={letter}
                className={`alpha-letter${isSelected ? " selected" : ""}${isActive ? "" : " disabled"}`}
                disabled={!isActive}
                onClick={() => setActiveLetter(isSelected ? null : letter)}
                aria-label={`Filter conditions starting with ${letter}`}
                aria-pressed={isSelected}
              >
                {letter}
              </button>
            );
          })}
          {activeLetter && (
            <button
              className="alpha-clear"
              onClick={() => setActiveLetter(null)}
              aria-label="Clear letter filter"
            >
              <X aria-hidden="true" size={14} /> Clear
            </button>
          )}
        </nav>

        <span className="result-count" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "condition" : "conditions"}
        </span>
      </section>

      {/* ── Condition grid ── */}
      {filtered.length > 0 ? (
        <section className="reference-grid conditions-grid" aria-label="Skin conditions">
          {filtered.map((condition) => (
            <ConditionCard
              key={condition.slug}
              condition={condition}
              onOpen={() => setSelected(condition)}
            />
          ))}
        </section>
      ) : (
        <p className="empty-results">
          No conditions match your search. Try a different keyword or clear the filters.
        </p>
      )}

      {/* ── E-E-A-T authorship block ── */}
      <section className="conditions-authorship" aria-label="Clinical authorship">
        <div className="authorship-mark" aria-hidden="true">
          <Stethoscope />
        </div>
        <div>
          <p className="eyebrow">CLINICAL AUTHORSHIP</p>
          <h2>Reviewed by {conditionsAuthor.name}</h2>
          <p className="authorship-credentials">{conditionsAuthor.credentials}</p>
          <p className="authorship-note">
            This library is written for general educational purposes and focuses on the
            considerations of Fitzpatrick skin types III–VI, including South Asian, olive, and brown
            skin. It is not a diagnosis and not a substitute for individual medical advice.
          </p>
        </div>
      </section>

      <aside className="medical-note">
        <strong>Every skin is individual</strong>
        <p>{conditionsNotice}</p>
      </aside>

      {/* ── Detail modal (quick view) ── */}
      {selected && (
        <ConditionDialog
          condition={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

// ───────────────────────── Condition Card ─────────────────────────

function ConditionCard({
  condition,
  onOpen,
}: {
  condition: SkinCondition;
  onOpen: () => void;
}) {
  return (
    <article className="reference-card condition-card">
      <div className="reference-card-top">
        <span aria-hidden="true">{condition.letter}</span>
        <Fingerprint aria-hidden="true" />
      </div>
      <p className="eyebrow">{condition.category}</p>
      <h2 className="condition-card-title">
        <Link
          to="/conditions/$slug"
          params={{ slug: condition.slug }}
          aria-label={`Read the full guide to ${condition.name}`}
        >
          {condition.name}
        </Link>
      </h2>
      <p className="condition-medical-term">{condition.medicalTerm}</p>
      <p>{condition.shortDescription}</p>
      <div className="condition-card-actions">
        <button
          className="text-link condition-open-btn"
          onClick={onOpen}
          aria-label={`Quick view ${condition.name}`}
        >
          <Eye aria-hidden="true" size={15} /> Quick view
        </button>
        <Link
          to="/conditions/$slug"
          params={{ slug: condition.slug }}
          className="text-link condition-guide-btn"
          aria-label={`Read the full clinical guide to ${condition.name}`}
        >
          Read full guide <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </div>
      <div className="condition-card-footer">
        <Link to="/consultation" className="text-link condition-consult-btn">
          <Calendar aria-hidden="true" size={15} /> Consult
        </Link>
      </div>
    </article>
  );
}

// ───────────────────────── Detail Dialog (quick view) ─────────────────────────

function ConditionDialog({
  condition,
  onClose,
}: {
  condition: SkinCondition;
  onClose: () => void;
}) {
  // Close on Escape and lock body scroll while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <dialog
      className="condition-dialog"
      open
      aria-labelledby={`dlg-${condition.slug}-title`}
      onClick={(e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="condition-dialog-inner" role="document">
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Close condition details"
        >
          <X aria-hidden="true" />
        </button>

        <header className="dialog-header">
          <p className="eyebrow">
            {condition.category} <span aria-hidden="true">·</span> {condition.letter}
          </p>
          <h2 id={`dlg-${condition.slug}-title`}>{condition.name}</h2>
          <p className="dialog-medical-term">{condition.medicalTerm}</p>
          <p className="dialog-overview">{condition.clinicalOverview}</p>
        </header>

        <div className="dialog-body">
          <ConditionSection title="Key triggers">
            <ul>
              {condition.keyTriggers.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </ConditionSection>

          <ConditionSection title="Fitzpatrick III–VI considerations" highlight>
            <p>{condition.fitzpatrickConsiderations}</p>
          </ConditionSection>

          <ConditionSection title="In-clinic treatments">
            <ul>
              {condition.inClinicTreatments.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </ConditionSection>

          <ConditionSection title="At-home management">
            <ul>
              {condition.atHomeManagement.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </ConditionSection>

          <ConditionSection title="When to see a doctor" highlight>
            <p>{condition.whenToSeeDoctor}</p>
          </ConditionSection>

          {(condition.relatedTreatments.length > 0 ||
            condition.relatedArticleSlugs.length > 0) && (
            <ConditionSection title="Related reading & treatments">
              <div className="dialog-related">
                {condition.relatedTreatments.length > 0 && (
                  <div>
                    <p className="eyebrow">TREATMENTS</p>
                    <ul className="related-pills">
                      {condition.relatedTreatments.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {condition.relatedArticleSlugs.length > 0 && (
                  <div>
                    <p className="eyebrow">JOURNAL GUIDES</p>
                    <ul className="related-links">
                      {condition.relatedArticleSlugs.map((slug) => (
                        <li key={slug}>
                          <Link to="/articles/$slug" params={{ slug }}>
                            <BookOpen aria-hidden="true" size={15} /> Read guide
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </ConditionSection>
          )}
        </div>

        <footer className="dialog-footer">
          <Link
            to="/conditions/$slug"
            params={{ slug: condition.slug }}
            className="button button-dark"
          >
            Read the full guide <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <Link to="/consultation" className="text-link">
            <Calendar aria-hidden="true" size={16} /> Book a consultation
          </Link>
        </footer>

        <p className="dialog-disclaimer">{medicalNotice}</p>
      </div>
    </dialog>
  );
}

function ConditionSection({
  title,
  highlight = false,
  children,
}: {
  title: string;
  highlight?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={`dialog-section${highlight ? " dialog-section-highlight" : ""}`}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}
