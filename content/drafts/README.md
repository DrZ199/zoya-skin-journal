# Drafts — publication checklist

This folder stages articles and their featured images for clinician review before they are ingested into `src/data/editorial.ts` and published at `/articles/<slug>`. The illustrations are AI-generated and must be labeled as editorial illustrations when used. Use consented, verified photographs for any real patient examples.

## Prepare each CMS entry

1. Use the draft H1 as the visible heading, its SEO title for the page title, and its meta description for the search description. Use the planned slug at `/articles/<slug>` after checking for an existing page with the same intent.
2. Upload the matching WebP from `public/images/journal/` or use its deployed absolute URL. Set the visible image credit and the descriptive alt text supplied with the image. Supporting visuals in the drafts are editorial briefs.
3. Add the verified author and medical reviewer, link their bios where available, and show actual review and publication dates. Review clinical claims against the linked sources and confirm the booking link and service scope before enabling the consultation call to action.
4. Keep the direct answer, tables, and FAQs in the visible article. Verify that the current CMS renderer preserves them as semantic headings, tables and links. Add links to related live articles and the live consultation page. Do not link to planned URLs before they are available.
5. Use accurate BlogPosting and BreadcrumbList markup when the published page has the corresponding visible details. Check the title, description, canonical, robots directives and sitemap entry after publication. Google AI features require no special markup, and snippets or citations are not guaranteed. [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)

---

## Batch 01 — staged for clinician review

Five articles and their featured images are staged for review:

- `chemical-peels-pigmentation-brown-skin.md`
- `laser-hair-removal-brown-skin-pakistan.md`
- `microneedling-before-wedding.md`
- `microneedling-recovery-day-by-day.md`
- `microneedling-sessions-acne-scars.md`

### Internal link targets (Batch 01)

| From | Anchor | Proposed target |
| --- | --- | --- |
| Scar sessions | microneedling recovery by day | /articles/microneedling-recovery-day-by-day |
| Wedding timing | choosing a course for acne scars | /articles/microneedling-sessions-acne-scars |
| Wedding timing | microneedling recovery by day | /articles/microneedling-recovery-day-by-day |
| Recovery | planning microneedling before a wedding | /articles/microneedling-before-wedding |
| Laser hair reduction | everyday sun protection | /articles/everyday-sun-care (verify availability) |
| Pigmentation peels | everyday sun protection | /articles/everyday-sun-care (verify availability) |

---

## Batch 02 — microneedling content cluster (staged for clinician review)

A pillar article plus six supporting posts forming an internal-linking cluster targeting Pakistan + international English audiences. Each draft includes SEO title, meta description, slug, primary keyword, intent, an internal-link map, FAQs for featured snippets, references, and a per-article clinician review checklist.

### Cluster structure

- **Pillar:** `microneedling-benefits-sessions-recovery-results.md`
  - 1. `microneedling-for-acne-scars-how-many-sessions.md`
  - 2. `microneedling-before-and-after-week-by-week.md`
  - 3. `is-microneedling-safe-for-dark-skin.md`
  - 4. `microneedling-aftercare-first-7-days.md`
  - 5. `who-should-not-have-microneedling.md`
  - 6. `bb-glow-vs-microneedling.md`

### Internal linking map (apply when all cluster posts are live)

| From | Links to |
| --- | --- |
| Pillar | all 6 supporting posts |
| Post 1 (acne scars) | Pillar, Post 2, Post 4 |
| Post 2 (before/after) | Pillar, Post 1, Post 4 |
| Post 3 (dark skin) | Pillar, Post 5, Post 4 |
| Post 4 (aftercare) | Pillar, Post 2, Post 3 |
| Post 5 (contraindications) | Pillar, Post 3 |
| Post 6 (BB Glow vs) | Pillar, Post 3, Post 1 |

### Overlap with Batch 01 (resolve during review)

- `microneedling-for-acne-scars-how-many-sessions.md` (Batch 02) overlaps with `microneedling-sessions-acne-scars.md` (Batch 01). Decide whether to consolidate (preferred) or publish both with distinct intent.
- `microneedling-aftercare-first-7-days.md` (Batch 02) overlaps with `microneedling-recovery-day-by-day.md` (Batch 01). Decide whether to consolidate (preferred) or publish both with distinct intent (aftercare vs recovery timeline).

### Review priorities before ingestion into `src/data/editorial.ts`

1. **Verify every PKR price range** against current clinic pricing in Lahore, Karachi, Islamabad. The drafts flag all price claims as unverified.
2. **Verify device claims** (e.g., SkinPen FDA-cleared status) and replace "studies show" phrasing with specific cited sources.
3. **Replace quantified improvement claims** (e.g., "50–75% improvement") with cautious language or cited peer-reviewed sources, in line with the editorial tone of Batch 01.
4. **Verify needle-depth guidance** (e.g., "safe cosmetic depths 0.5–1.5mm") against current clinical guidance, or rephrase as clinic-specific.
5. **Confirm the isotretinoin wait period** ("6 months") and all contraindication timings against current dermatology guidance.
6. **Add verified byline, medical reviewer, and review date** to each article before publication.
7. **Commission or supply the seven featured WebP images** in `public/images/journal/` using the slugs above. Mark any AI-generated illustration as an editorial illustration; show no simulated treatment outcomes.

### Publication steps after review

1. Ingest each reviewed draft into `src/data/editorial.ts` as an `Article` object (slug, title, excerpt, topic, image, readMinutes, date, category, sections, references, author, authorCredentials, reviewedDate).
2. Apply the internal-linking map above using live `/articles/<slug>` URLs only (do not link to planned URLs before they exist).
3. Add BlogPosting and BreadcrumbList structured data, then verify canonical, robots directives, and the sitemap entry for each new URL.
4. Confirm the consultation call-to-action on each article points to the live `/consultation` page.
5. Update title-tag dates for freshness signals and re-verify PKR pricing at least yearly.
