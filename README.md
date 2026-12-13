# Dr. Zoya Skin & Aesthetics — Clinical Journal

A physician-authored, E-E-A-T-optimised clinical dermatology and medical aesthetics journal for Dr. Zoya Arshad (MBBS, RMP, UK-certified Aesthetic Physician & Laser Specialist). Built for Fitzpatrick skin phototypes III–VI with evidence-based treatment guides, condition library, interactive tools, and a luxury editorial design system.

**Live site**: [drzoyaskinaesthetics.com](https://www.drzoyaskinaesthetics.com)

---

## What this is

A world-class luxury dermatology publication — not a blog template. Every article is authored and medically reviewed by Dr. Zoya Arshad, with PubMed-cited references, structured JSON-LD schema, and clinical decision tables designed for Google Featured Snippets and AI search engines.

- **90 clinical articles** across 9 content clusters
- **26 skin conditions** with Fitzpatrick safety ratings, differential diagnosis, and tiered clinical pathways
- **4 treatment guides** with priming protocols and post-care checklists
- **Interactive tools**: Fitzpatrick skin-type quiz, ingredient compatibility checker
- **Authority hub**: About, Qualifications, Medical Review Process, Consultation Process
- **AI search indexing**: `llms.txt`, `llms-full.txt`, explicit crawler permissions in `robots.txt`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (SSR, file-based routing, server functions) |
| Language | TypeScript (strict mode, `exactOptionalPropertyTypes: true`) |
| UI | React + custom luxury design system (ivory, champagne gold, espresso, forest green) |
| Typography | Playfair Display (headings) + DM Sans (body) |
| Backend | Supabase (articles CMS, consultation requests) |
| Deployment | Vercel (auto-deploy from `main`) |
| Build | Lovable.dev → GitHub → Vercel |
| Testing | Vitest |

---

## Content Architecture

### Article Registry (`src/data/editorial.ts`)

The central registry of all 90 articles. Each `Article` object includes:

- `slug`, `title`, `seoTitle`, `excerpt`, `primaryKeyword`
- `directAnswer` (40–55 words, optimized for Featured Snippets)
- `decisionRows` / `quickDecisionRows` (clinical triage tables)
- `keyTakeaways`, `clinicalWarning`, `faqs` (4+ schema-ready Q&As)
- `references` (4+ PubMed citations with PMIDs)
- `sections` with `id`, `title`, `paragraphs` (supports markdown tables, bold, lists)
- `author`, `authorCredentials`, `reviewedDate`, `reviewedBy`, `medicalReviewDate`
- `image`, `imageAlt`, `imageWidth`, `imageHeight` (1376×768 hero images)
- `relatedGuideLinks`, `guideDirectory` (internal linking network)

### Article Files (`src/data/articles/`)

Each article lives in its own file (`NN-slug.ts`) and exports a default `Article` object. The file naming convention uses a number prefix for cluster ordering, but the `slug` field inside the file does **not** include the number prefix.

### Content Clusters

| Cluster | Articles | Topic |
|---|---|---|
| 1 | 01–12 | Microneedling & Collagen Induction |
| 2 | 13–22 | Medical Laser Hair Removal |
| 3 | 23–29 | Chemical Peels & Resurfacing |
| 4 | 30–37 | Prescription Actives & Barrier Rehabilitation |
| 5 | 38–44 | Injectables & Biostimulators |
| 6 | 45–51 | Advanced Melasma & Pigment Blockers |
| 7 | 52–56 | Body Hyperpigmentation & Acanthosis Nigricans |
| 8 | 57–71, 72–81 | Hormonal Acne, Hair Loss & High-Intent Clinical Comparisons |
| 9 | 66, 82–90 | Neuromodulators, Scar Revision & Clinical Technology |

### Conditions Library (`src/data/conditions.ts`)

26 skin conditions with:
- `fitzpatrickSafetyRating` and melanin-rich skin considerations
- `whatToAvoid`, `differentialDiagnosis`, `tieredClinicalPathway`
- `relatedArticleSlugs` (two-way internal linking)
- `citations` (DermNet, PubMed)

---

## Key Features

### Editorial Design System
- Ivory `#FAF9F5`, champagne gold `#C9A96A`, espresso `#2C2C2C`, forest green `#2D4A3E`
- Playfair Display headings + DM Sans body
- Reading progress bar, sticky table of contents, clinical decision tables
- Hero carousel with auto-advancing slides (6s transitions, dot indicators, swipe support)
- Floating WhatsApp concierge with pulse animation

### SEO & Structured Data
- Dynamic `MedicalWebPage`, `Person`, `Physician`, `MedicalBusiness`, `BreadcrumbList`, `FAQPage` JSON-LD
- Dynamic sitemap at `/sitemap.xml` (server function reads from `articles` array)
- Static `public/sitemap.xml` (131 URLs: 90 articles + 26 conditions + 4 treatments + 11 static)
- `llms.txt` and `llms-full.txt` for AI search indexing
- `robots.txt` with explicit AI crawler allow rules (GPTBot, PerplexityBot, ClaudeBot, etc.)
- Canonical URLs, Open Graph, Twitter Cards, `max-image-preview:large`

### Interactive Tools
- **Fitzpatrick Quiz** (`/quiz`) — 5-question quiz with PIH risk scoring
- **Ingredient Checker** (`/checker`) — 10 ingredients, 45 compatibility pairs
- **Consultation Booking** (`/consultation`) — 4-step virtual consultation pathway with triage boundaries

### Authority Hub
- `/about` — First-person physician editorial voice, portrait, 5 sections, authority cards
- `/about/qualifications` — Credentials matrix (MBBS, RMP, UK Aesthetic, UK Laser, LUMS Nutrition)
- `/about/medical-review` — 5-pillar editorial integrity framework
- `/consultation/process` — 4-step virtual consultation pathway

---

## Development

### Prerequisites
- Node.js 20+ and npm
- [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) recommended

### Local Setup

```sh
git clone https://github.com/apkaapna007-a11y/zoya-skin-journal.git
cd zoya-skin-journal
npm install
npm run dev
```

### Environment Variables

```
SUPABASE_URL=your_supabase_url
SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `bunx vitest run` | Run test suite |

### Testing

```sh
bunx vitest run
```

Test suites:
- `src/test/microneedling-seo.test.ts` — Microneedling cluster SEO validation
- `src/test/body-pigmentation-acanthosis-seo.test.ts` — Cluster 7 articles
- `src/test/cluster-9-high-intent-seo.test.ts` — Articles 82–89, 66, 90
- `src/test/app-routing.test.ts` — Route existence tests
- `src/test/editorial-rules.test.ts` — Editorial content validation

---

## Deployment

- **Platform**: Vercel (auto-deploy from `main` branch)
- **Framework preset**: TanStack Start (Lovable)
- **Node version**: 26.x
- **Production domain**: `drzoyaskinaesthetics.com`
- **Preview URLs**: Auto-generated per deployment

Push to `main` on GitHub → Vercel auto-builds → live in ~2 minutes.

> **Note**: If using Lovable, changes pushed to GitHub `main` require clicking **Publish** in the Lovable editor to sync back into the Lovable workspace.

---

## Project Structure

```
src/
├── data/
│   ├── articles/              # 90 article files (NN-slug.ts)
│   ├── editorial.ts           # Article registry + Article type
│   ├── conditions.ts          # 26 skin conditions
│   ├── conditions-extended.ts # Clinical overlays (safety, pathways)
│   ├── treatments.ts          # 4 treatment guides
│   └── article-shared.ts      # Shared constants (credentials, refs)
├── routes/
│   ├── index.tsx              # Homepage with hero carousel
│   ├── about.tsx              # Authority hub
│   ├── about/
│   │   ├── qualifications.tsx
│   │   └── medical-review.tsx
│   ├── consultation.tsx
│   ├── consultation/process.tsx
│   ├── articles/
│   │   ├── index.tsx          # Journal index
│   │   └── $slug.tsx          # Article detail (JSON-LD, decision tables)
│   ├── conditions/
│   │   ├── index.tsx          # Conditions library (A-Z, search, modal)
│   │   └── $slug.tsx          # Condition detail
│   ├── treatments/$slug.tsx
│   ├── quiz.tsx               # Fitzpatrick quiz
│   ├── checker.tsx            # Ingredient checker
│   └── sitemap.xml.ts         # Dynamic sitemap
├── components/
│   ├── editorial.tsx          # SiteHeader, SiteFooter, ArticleCard, etc.
│   ├── dr-zoya-portrait.tsx
│   ├── whatsapp-concierge.tsx
│   ├── product-card.tsx
│   └── ad-slot.tsx
├── features/
│   └── journal.functions.ts   # Server functions (listArticles, readArticle)
└── test/                      # Vitest suites

public/
├── sitemap.xml                # Static sitemap (131 URLs)
├── robots.txt                 # AI crawler rules
├── llms.txt                   # AI search context
└── llms-full.txt              # Comprehensive knowledge index
```

---

## Editorial Standards

- All articles authored by Dr. Zoya Arshad (MBBS, RMP)
- Medical review date tracked on every article
- 4+ PubMed references per article (with PMIDs/PMCIDs)
- Clinical warnings for high-risk treatments
- Fitzpatrick phototype safety ratings on all condition entries
- No AI-generated clinical claims — all content physician-written

---

## License

Proprietary. © 2026 Dr. Zoya Skin & Aesthetics. All rights reserved.
