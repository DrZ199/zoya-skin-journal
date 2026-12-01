// ─────────────────────────────────────────────────────────────────────────
// ProductCard
// A reusable, dermatologist-approved product recommendation card.
// Designed for editorial product round-ups and condition "at-home" shelves.
// Uses the warm ivory / champagne gold / forest design system.
//
// The component is self-contained: it injects its own scoped styles once
// per instance via a <style> tag (rules are idempotent across instances).
// ─────────────────────────────────────────────────────────────────────────

import { BadgeCheck, ExternalLink, Stethoscope } from "lucide-react";

export interface ProductRecommendation {
  name: string;
  brand: string;
  /** e.g. "Cleanser", "Serum", "Moisturizer", "SPF" */
  category: string;
  keyIngredients: string[];
  /** e.g. "All skin types", "Fitzpatrick III-VI", "Acne-prone" */
  suitability: string;
  physicianNote: string;
  buyUrl?: string;
  /** Reserved for a future product image; describes the image alt text. */
  imageAlt?: string;
}

const productCardStyles = `
.product-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.75rem 1.5rem 1.5rem;
  background: #fdfcf7;
  border: 1px solid rgba(122, 99, 60, 0.18);
  border-radius: 3px;
  box-shadow: 0 1px 3px rgba(44, 44, 44, 0.04);
  transition: box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
  height: 100%;
}

.product-card:hover {
  box-shadow: 0 10px 30px rgba(44, 44, 44, 0.08);
  transform: translateY(-2px);
  border-color: rgba(184, 155, 94, 0.45);
}

.product-card__badge {
  position: absolute;
  top: -0.7rem;
  left: 1.25rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.7rem;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #fdfcf7;
  background: linear-gradient(135deg, #b89b5e 0%, #8a7444 100%);
  border-radius: 2px;
  box-shadow: 0 2px 6px rgba(138, 116, 68, 0.3);
}

.product-card__head {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.product-card__category {
  margin: 0;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #8a7444;
}

.product-card__name {
  margin: 0;
  font-family: "Playfair Display", Georgia, "Times New Roman", serif;
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1.25;
  color: #2c2c2c;
}

.product-card__brand {
  margin: 0;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.85rem;
  font-style: italic;
  color: #5a5a52;
}

.product-card__body {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
}

.product-card__field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.product-card__field-label {
  margin: 0;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(90, 90, 82, 0.7);
}

.product-card__pills {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.product-card__pill {
  display: inline-block;
  padding: 0.22rem 0.6rem;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.72rem;
  letter-spacing: 0.01em;
  color: #2d4a3e;
  background: rgba(45, 74, 62, 0.08);
  border: 1px solid rgba(45, 74, 62, 0.18);
  border-radius: 999px;
}

.product-card__suitability {
  margin: 0;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.88rem;
  line-height: 1.5;
  color: #3a3a32;
}

.product-card__note {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  margin: 0;
  padding: 0.85rem 0.95rem;
  background: rgba(184, 155, 94, 0.08);
  border-left: 2px solid #b89b5e;
  border-radius: 2px;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.82rem;
  line-height: 1.55;
  color: #3a3a32;
}

.product-card__note svg {
  flex-shrink: 0;
  margin-top: 0.1rem;
  color: #8a7444;
}

.product-card__note em {
  font-style: italic;
  color: #2c2c2c;
}

.product-card__foot {
  margin-top: 0.25rem;
  padding-top: 0.85rem;
  border-top: 1px solid rgba(122, 99, 60, 0.14);
}

.product-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: #2d4a3e;
  background: transparent;
  border: 1px solid #2d4a3e;
  border-radius: 2px;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.product-card__link:hover,
.product-card__link:focus-visible {
  background: #2d4a3e;
  color: #fdfcf7;
  outline: none;
}

.product-card__link:focus-visible {
  box-shadow: 0 0 0 2px #fdfcf7, 0 0 0 4px #b89b5e;
}

@media (prefers-reduced-motion: reduce) {
  .product-card {
    transition: none;
  }
  .product-card:hover {
    transform: none;
  }
}
`;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProductCard({ product }: { product: ProductRecommendation }) {
  const {
    name,
    brand,
    category,
    keyIngredients,
    suitability,
    physicianNote,
    buyUrl,
  } = product;

  const headingId = `product-card-${slugify(name)}-title`;

  return (
    <>
      <style>{productCardStyles}</style>
      <article className="product-card" aria-labelledby={headingId}>
        <span className="product-card__badge" aria-label="Dr. Zoya approved">
          <BadgeCheck size={12} aria-hidden="true" /> Dr. Zoya Approved
        </span>

        <header className="product-card__head">
          <p className="product-card__category">{category}</p>
          <h3 id={headingId} className="product-card__name">
            {name}
          </h3>
          <p className="product-card__brand">{brand}</p>
        </header>

        <div className="product-card__body">
          <div className="product-card__field">
            <p className="product-card__field-label">Key actives</p>
            <ul className="product-card__pills" aria-label="Key active ingredients">
              {keyIngredients.map((ingredient) => (
                <li key={ingredient} className="product-card__pill">
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="product-card__field">
            <p className="product-card__field-label">Best for</p>
            <p className="product-card__suitability">{suitability}</p>
          </div>

          <p className="product-card__note">
            <Stethoscope size={14} aria-hidden="true" />
            <em>{physicianNote}</em>
          </p>
        </div>

        {buyUrl && (
          <footer className="product-card__foot">
            <a
              href={buyUrl}
              className="product-card__link"
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              aria-label={`View ${name} by ${brand} on partner site (opens in a new tab)`}
            >
              View product <ExternalLink size={14} aria-hidden="true" />
            </a>
          </footer>
        )}
      </article>
    </>
  );
}

export default ProductCard;
