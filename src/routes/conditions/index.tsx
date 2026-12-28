import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Eye,
  Search,
  Stethoscope,
  X,
} from "lucide-react";
import { type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import libraryCover from "@/assets/home-cover-portrait.webp";
import { medicalNotice } from "@/data/editorial";
import {
  categoryTabs,
  type ConditionCategory,
  type SkinCondition,
  conditionsAuthor,
  conditionsNotice,
  skinConditions,
} from "@/data/conditions";
import conditionsCss from "../../conditions.css?url";
import editorialSystemCss from "../../editorial-system.css?url";

export const Route = createFileRoute("/conditions/")({
  head: () => ({
    meta: [
      { title: "Skin Conditions A–Z | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "A clinical-grade dermatology library for diverse skin phototypes — melasma, PIH, acne scars, rosacea, hair loss and more, with Fitzpatrick-aware guidance.",
      },
      { property: "og:title", content: "Skin Conditions A–Z | Dr. Zoya" },
      { property: "og:type", content: "website" },
      {
        property: "og:description",
        content:
          "Evidence-informed introductions to common skin concerns, written for melanin-rich skin.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: conditionsCss },
      { rel: "stylesheet", href: editorialSystemCss },
    ],
  }),
  component: ConditionsPage,
});

const featuredGuides = [
  { slug: "melasma", label: "Melasma" },
  { slug: "atrophic-acne-scars", label: "Acne scars" },
  { slug: "impaired-skin-barrier", label: "Damaged skin barrier" },
  { slug: "rosacea", label: "Rosacea" },
];

const normalizeSearch = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function ConditionsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<ConditionCategory | "All">("All");
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const [selected, setSelected] = useState<SkinCondition | null>(null);

  const matches = useMemo(() => {
    const query = normalizeSearch(search);
    const terms = query.split(" ").filter(Boolean);
    return skinConditions.flatMap((condition) => {
      const title = normalizeSearch(`${condition.name} ${condition.medicalTerm}`);
      const details = normalizeSearch(`${title} ${condition.shortDescription} ${condition.clinicalOverview} ${condition.keyTriggers.join(" ")} ${condition.category}`);
      if (!terms.every((term) => details.includes(term))) return [];
      const relevance = query && title.includes(query) ? 2 : terms.length && terms.every((term) => title.includes(term)) ? 1 : 0;
      return [{ condition, relevance }];
    }).sort((a, b) => b.relevance - a.relevance || a.condition.name.localeCompare(b.condition.name));
  }, [search]);

  const categoryMatches = matches.filter(({ condition }) => activeCategory === "All" || condition.category === activeCategory);
  const availableLetters = new Set(categoryMatches.map(({ condition }) => condition.letter.toUpperCase()));
  const filtered = categoryMatches
    .filter(({ condition }) => activeLetter === null || condition.letter.toUpperCase() === activeLetter)
    .map(({ condition }) => condition);

  function resetFilters() {
    setSearch("");
    setActiveCategory("All");
    setActiveLetter(null);
  }

  return (
    <div className="page-wrap condition-library v3-condition-library">
      <header className="condition-library-cover">
        <div className="condition-library-intro">
          <p className="eyebrow">Dermatology A–Z</p>
          <h1>Clinical condition guides</h1>
          <p>Explore {skinConditions.length} guides to skin, hair and scalp concerns, with care options and signs that deserve a closer look.</p>
          <a className="cover-browse" href="#condition-search">Find a condition <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <img src={libraryCover} alt="" width="800" height="600" fetchPriority="high" />
      </header>

      <nav className="condition-featured" aria-label="Featured condition guides">
        <h2>Start with a guide</h2>
        <ul>
          {featuredGuides.map(({ slug, label }) => (
            <li key={slug}>
              <Link to="/conditions/$slug" params={{ slug }}>
                {label} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* ── Toolbar: search + category tabs + A-Z nav ── */}
      <section className="library-tools conditions-tools" aria-label="Filter the skin library">
        <label className="library-search">
          <span className="sr-only">Search skin conditions</span>
          <Search aria-hidden="true" />
          <input
            id="condition-search"
            type="search"
            placeholder="Try “dandruff”, “white bumps” or “thinning edges”"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setActiveLetter(null); }}
          />
        </label>

        <div className="category-tabs" role="group" aria-label="Filter by category">
          {categoryTabs.map((tab) => (
            <button
              key={tab.value}
              aria-pressed={activeCategory === tab.value}
              className={`category-tab${activeCategory === tab.value ? " active" : ""}`}
              onClick={() => { setActiveCategory(tab.value); setActiveLetter(null); }}
            >
              {tab.label} <span className="v3-collection-count">{tab.value === "All" ? matches.length : matches.filter(({ condition }) => condition.category === tab.value).length}</span>
            </button>
          ))}
        </div>

        <details className="condition-alphabet">
          <summary>Browse A–Z{activeLetter && ` · ${activeLetter}`}</summary>
        <div className="alphabet-bar alphabet-bar-interactive" role="group" aria-label="Filter by first letter">
          {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => {
            const isActive = availableLetters.has(letter);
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
        </div>
        </details>

        {(search || activeCategory !== "All" || activeLetter) && <button type="button" className="text-link" onClick={resetFilters}>Reset filters</button>}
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
          No conditions match these filters.{" "}<button type="button" className="text-link" onClick={resetFilters}>Show all conditions</button>
        </p>
      )}

      {/* ── E-E-A-T authorship block ── */}
      <section className="conditions-authorship" aria-label="Clinical authorship">
        <div className="authorship-mark" aria-hidden="true">
          <Stethoscope />
        </div>
        <div>
          <p className="eyebrow">CLINICAL AUTHORSHIP</p>
          <h2>About {conditionsAuthor.name}</h2>
          <p className="authorship-credentials">{conditionsAuthor.credentials}</p>
          <Link className="text-link" to="/about">Meet {conditionsAuthor.name} <ArrowRight size={15} aria-hidden="true" /></Link>
          <p className="authorship-note">
            This library is written for general educational purposes and focuses on the
            considerations of Fitzpatrick skin types III–VI, including melanin-rich skin. It is not a diagnosis and not a substitute for individual medical advice.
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
      <p className="condition-category-line">{condition.category}</p>
      <h2 className="condition-card-title">
        <Link
          to="/conditions/$slug"
          params={{ slug: condition.slug }}
          aria-label={`Read the full guide to ${condition.name}`}
        >
          {condition.name}
        </Link>
      </h2>
      {normalizeSearch(condition.medicalTerm) !== normalizeSearch(condition.name) && (
        <p className="condition-medical-term">{condition.medicalTerm}</p>
      )}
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="condition-dialog"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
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
