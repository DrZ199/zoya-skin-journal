// Treatments Library — clinical-grade in-clinic treatment directory
// for Dr. Zoya Skin & Aesthetics.
//
// Authored for Fitzpatrick skin types III–VI with special focus on
// diverse skin phototypes considerations. Every entry is
// evidence-informed educational content, not a diagnosis or prescription.
//
// The Treatment interface is the source of truth for both the
// /treatments index page and the /treatments/$slug detail page.

export interface Treatment {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  clinicalOverview: string;
  downtime: string;
  sensation: string;
  recommendedSessions: string;
  idealFitzpatrick: string;
  preTreatmentPriming: string[];
  postTreatmentCare: string[];
  contraindicatedIngredients: string[];
  conditionsTreated: string[];
  relatedArticleSlugs: string[];
  medicalReviewer: { name: string; credentials: string };
}

// Shared clinical reviewer for every treatment entry — supports E-E-A-T
// authorship signals and consistent medical disclaimer rendering.
export const treatmentsReviewer: Treatment["medicalReviewer"] = {
  name: "Dr. Zoya Arshad",
  credentials:
    "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)",
};

export const treatmentsNotice =
  "This treatment library is for general educational purposes only and is not a prescription or a substitute for individual medical advice. Suitability, depth, and settings are determined in a clinical consultation that reviews your skin type, history, and goals.";

export const treatmentsData: Treatment[] = [
  // ───────────────────────── 1. CHEMICAL PEELS ─────────────────────────
  {
    slug: "chemical-peels",
    name: "Chemical Peels (BioRePeel, Modified Jessner, Mandelic, Cosmelan)",
    category: "Chemical Resurfacing",
    image: "/images/journal/128-chemical-peels-in-winter-best-acids-pigment-safety.jpeg",
    imageAlt:
      "Clinical still life of peel solutions and barrier repair cream on warm stone, illustrating clinician-selected resurfacing",
    shortDescription:
      "Clinician-selected acid-based resurfacing tailored to pigmentation, acne, and texture concerns — with depth, acid, and protocol chosen for melanin-rich skin.",
    clinicalOverview:
      "Chemical peels apply a controlled acid solution to exfoliate the stratum corneum and, at deeper depths, the epidermis or papillary dermis. The resulting controlled injury accelerates cell turnover, disperses surface melanin, and stimulates collagen remodelling. For Fitzpatrick III–VI skin, acid selection is critical: mandelic, lactic, and modified Jessner solutions are preferred over glycolic because their larger molecular weight and lower penetration reduce the risk of post-inflammatory hyperpigmentation (PIH). BioRePeel and Cosmelan depigmentation protocols combine tyrosinase inhibition with superficial exfoliation, making them suitable for stubborn melasma when primed correctly. Peels are staged — a series is more effective and safer than a single aggressive treatment, particularly in melanin-rich skin where the margin between rejuvenation and rebound pigmentation is narrow.",
    downtime: "24–72 hours depending on depth",
    sensation: "You may feel tingling or stinging. Sensation varies with peel strength and skin sensitivity.",
    recommendedSessions: "3–6 sessions spaced 2–4 weeks apart",
    idealFitzpatrick: "III–VI (mandelic and lactic preferred for deeper tones)",
    preTreatmentPriming: [
      "Apply a tyrosinase inhibitor (kojic acid, azelaic acid, arbutin, or tranexamic acid) for 2–4 weeks to suppress melanocyte activity and reduce PIH risk.",
      "Use broad-spectrum SPF 50+ daily, reapplying every 3–4 hours, and avoid deliberate sun exposure.",
      "Discontinue retinoids, AHAs, BHAs, and exfoliating acids 5–7 days before the peel.",
      "Stop waxing, threading, dermaplaning, and depilatory creams on the treatment area for 7 days.",
      "Inform your provider of any active cold sores, keloid history, isotretinoin use in the past 6 months, or recent sunburn.",
      "For Cosmelan protocols, complete the prescribed at-home priming cream exactly as directed before the in-clinic mask application.",
    ],
    postTreatmentCare: [
      "Cleanse with a gentle, non-foaming cleanser for the first 5–7 days; lukewarm water only.",
      "Apply a ceramide-rich moisturiser 2–3 times daily to support barrier repair and reduce flaking.",
      "Use mineral SPF 50+ (zinc oxide or titanium dioxide) every morning, reapplying midday.",
      "Avoid all active ingredients — retinoids, AHAs, BHAs, vitamin C — for 5–7 days post-peel.",
      "Do not pick, rub, or manually peel shedding skin; allow it to flake naturally to avoid scarring and PIH.",
      "Avoid direct sun exposure, saunas, steam, and strenuous exercise for 72 hours.",
      "Resume actives only after your clinician confirms barrier recovery at the follow-up review.",
    ],
    contraindicatedIngredients: [
      "Retinol and prescription retinoids (tretinoin, adapalene)",
      "Alpha-hydroxy acids (glycolic, lactic, mandelic)",
      "Beta-hydroxy acids (salicylic)",
      "Hydroquinone (without medical supervision)",
      "Physical scrubs, exfoliating brushes, and dermaplaning tools",
      "Fragranced or essential-oil-containing products",
    ],
    conditionsTreated: [
      "melasma",
      "post-inflammatory-hyperpigmentation",
      "sun-spots-solar-lentigines",
      "comedonal-acne",
      "atrophic-acne-scars",
      "photoaging-elastosis",
      "keratosis-pilaris",
    ],
    relatedArticleSlugs: [
      "chemical-peels-depths-acids-guide",
      "chemical-peels-for-melasma-pigment-protocol",
      "tca-cross-ice-pick-acne-scars",
      "pre-peel-priming-tyrosinase-inhibitors-protocol",
      "salicylic-acid-vs-glycolic-acid-peels-comparison",
      "chemical-peel-burns-pih-complications-triage",
      "chemical-peels-vs-microneedling-vs-laser-comparison",
      "chemical-peels-pigmentation-brown-skin",
    ],
    medicalReviewer: treatmentsReviewer,
  },

  // ───────────────────────── 2. MICRONEEDLING / CIT ─────────────────────────
  {
    slug: "microneedling-cit",
    name: "Collagen Induction Therapy (Microneedling, RF, PRP, Exosomes)",
    category: "Collagen Induction",
    image: "/images/journal/133-salmon-dna-microneedling-pdrn-skin-rejuvenation.jpeg",
    imageAlt:
      "Clinical still life of sterile serum vials and fine needles on linen, illustrating collagen induction therapy",
    shortDescription:
      "Controlled micro-injury with fine needles — optionally paired with exosome or PRP infusion — to remodel acne scars, refine texture, and rebuild collagen safely in melanin-rich skin.",
    clinicalOverview:
      "Microneedling (collagen induction therapy, CIT) uses a motorised device with sterile, single-use needles to create thousands of controlled micro-channels in the dermis. The injury triggers the wound-healing cascade — platelet-derived growth factor, transforming growth factor-beta, and fibroblast activation — leading to new collagen and elastin deposition over 3–6 months. Unlike ablative lasers, microneedling does not use heat, which is why it is considered one of the safest resurfacing modalities for Fitzpatrick III–VI skin: the risk of post-inflammatory hyperpigmentation is significantly lower than with thermal devices. Pairing microneedling with topical exosomes, PRP, or tranexamic acid infusions exploits the open micro-channels to deliver active ingredients deeper into the dermis. Treatment depth is selected by concern — 0.5–1.0 mm for texture and pores, 1.5–2.5 mm for acne scars — and is always performed by a trained clinician on skin that has been primed and is free of active inflammation.",
    downtime: "24–48 hours of mild redness and warmth",
    sensation: "You may feel prickling or pressure. Sensation varies by area and treatment depth.",
    recommendedSessions: "3–6 sessions spaced 4–6 weeks apart",
    idealFitzpatrick: "I–VI (safest resurfacing option for melanin-rich skin)",
    preTreatmentPriming: [
      "Discontinue retinoids, AHAs, BHAs, and vitamin C for 5–7 days before the session.",
      "Apply daily SPF 50+ for at least two weeks; avoid sunburn or recent tanning.",
      "Treat any active acne to quiescence — microneedling over active pustules spreads bacteria and worsens scarring.",
      "Stop auto-immune modulating supplements (high-dose omega-3, curcumin) only if your clinician advises.",
      "Inform your provider of isotretinoin use in the past 6 months, keloid history, or cold sore outbreaks — antiviral prophylaxis may be prescribed.",
      "Shave the treatment area the morning of the session if applicable; avoid waxing for 7 days prior.",
    ],
    postTreatmentCare: [
      "Cleanse with a gentle, non-foaming cleanser for the first 24–48 hours; lukewarm water only.",
      "Apply hyaluronic acid serum followed by a ceramide barrier cream 2–3 times daily.",
      "Use mineral SPF 50+ every morning; reapply midday. UV exposure in the first 72 hours is the leading cause of PIH after microneedling.",
      "Avoid makeup for 24–48 hours to prevent introducing bacteria into open micro-channels.",
      "Avoid sweating, saunas, and strenuous exercise for 24–48 hours.",
      "Resume actives (retinoids, vitamin C, AHAs) only after 5–7 days and after clinician review.",
      "Do not use exfoliating brushes, scrubs, or sonic cleansing devices for one week.",
    ],
    contraindicatedIngredients: [
      "Retinol and prescription retinoids",
      "L-ascorbic acid (vitamin C) serums",
      "Alpha-hydroxy acids (glycolic, lactic, mandelic)",
      "Beta-hydroxy acids (salicylic)",
      "Physical exfoliants and facial brushes",
      "Essential oils and fragrance",
    ],
    conditionsTreated: [
      "atrophic-acne-scars",
      "enlarged-pores-excess-sebum",
      "fine-lines-dynamic-wrinkles",
      "post-inflammatory-hyperpigmentation",
      "photoaging-elastosis",
    ],
    relatedArticleSlugs: [
      "microneedling-benefits-sessions-recovery-results",
      "microneedling-for-acne-scars-how-many-sessions",
      "is-microneedling-safe-for-dark-skin",
      "microneedling-aftercare-first-7-days",
      "who-should-not-have-microneedling",
    ],
    medicalReviewer: treatmentsReviewer,
  },

  // ───────────────────────── 3. Nd:YAG LASER ─────────────────────────
  {
    slug: "ndyag-laser",
    name: "Long-Pulsed 1064nm Nd:YAG Laser (Hair Removal & Pigment Toning)",
    category: "Laser & Energy",
    image: "/images/journal/153-laser-hair-removal-paradoxical-hypertrichosis-causes-fix.jpeg",
    imageAlt:
      "Editorial clinical still life of laser safety eyewear, cooling gel and mineral sun protection on pale stone",
    shortDescription:
      "For hair reduction in melanin-rich skin, long-pulsed 1064 nm Nd:YAG can lower the risk of pigment changes compared with shorter wavelengths. Pigment changes remain possible, and risk depends on your skin and how treatment is performed.",
    clinicalOverview:
      "Epidermal melanin absorbs less light at 1064 nm than at shorter hair-removal wavelengths. This can reduce the risk of epidermal injury in melanin-rich skin when the clinician selects suitable settings and cooling. For hair reduction, the 1064nm wavelength selectively targets melanin in the hair bulb and bulge, thermally damaging the follicle while sparing the surrounding epidermis. For pigment toning (laser toning), low-fluence, large-spot 1064nm passes fragment dermal melanin without breaching the epidermal barrier — useful for dermal melasma and post-inflammatory hyperpigmentation that resist topical therapy. Q-switched and picosecond 1064nm variants extend the indication to tattoo removal and refractory pigmentation. Treatment settings — fluence, pulse duration, spot size, and cooling — are calibrated to skin type, hair calibre, and target depth, which is why a test spot and patch test are standard before a full-face or full-body session.",
    downtime: "Minimal — transient redness for 2–24 hours",
    sensation: "Pulses can feel like warm pinpricks. Sensation varies by area, settings and cooling.",
    recommendedSessions:
      "6–8 sessions for hair reduction; 3–6 sessions for pigment toning",
    idealFitzpatrick: "Often considered for III–VI after individual assessment",
    preTreatmentPriming: [
      "Shave the treatment area 24 hours before the session; clean stubble only on the day.",
      "Avoid waxing, plucking, threading, and depilatory creams for 4 weeks before and between sessions — the follicle must remain intact for the laser to target it.",
      "Avoid self-tanner, bronzers, and deliberate sun exposure for 4 weeks; a test spot is mandatory on recently tanned skin.",
      "Tell your clinician about all medicines and supplements before treatment. Ask the prescriber before changing any prescribed medicine.",
      "Inform your provider of any tattoos, permanent makeup, or moles in the treatment area — these must be shielded.",
      "Arrive with clean, product-free skin; remove all makeup, deodorant, and lotions before the session.",
    ],
    postTreatmentCare: [
      "Apply cool compresses or chilled aloe vera gel to calm transient redness and heat.",
      "Use broad-spectrum SPF 50+ daily; UV exposure between sessions is the leading cause of rebound pigmentation.",
      "Avoid heat exposure — saunas, hot yoga, steam rooms, and hot showers — for 48 hours.",
      "Do not wax, pluck, or thread between sessions; shave only if needed.",
      "Avoid exfoliating acids, retinoids, and scrubs for 5–7 days after pigment toning sessions.",
      "Allow shed hair to fall out naturally over 1–3 weeks; do not pull emerging hairs.",
      "Report any blistering, prolonged redness beyond 48 hours, or darkening of pigmentation to your clinician promptly.",
    ],
    contraindicatedIngredients: [
      "Self-tanner and bronzing products (4 weeks prior)",
      "Photosensitising medications (isotretinoin, tetracyclines, St John's Wort)",
      "Waxing, plucking, and threading between sessions",
      "Retinol and AHAs (5–7 days post pigment toning)",
      "Sunless tan accelerators",
      "Fragranced body lotions on the treatment area",
    ],
    conditionsTreated: [
      "folliculitis-pseudofolliculitis-barbae",
      "sun-spots-solar-lentigines",
      "melasma",
      "post-inflammatory-hyperpigmentation",
      "broken-capillaries-telangiectasia",
    ],
    relatedArticleSlugs: ["laser-hair-removal-melanin-rich-skin-ndyag"],
    medicalReviewer: treatmentsReviewer,
  },

  // ───────────────────────── 4. HYDRAFACIAL / BARRIER INFUSION ─────────────────────────
  {
    slug: "hydrafacial-barrier-infusion",
    name: "Medical-Grade Hydrafacial & Barrier Infusions",
    category: "Hydration & Barrier",
    image: "/images/journal/146-skin-barrier-repair-ingredients-lipid-ratio-guide.jpeg",
    imageAlt:
      "Clinical still life of ceramide moisturiser, glycerin dropper and linen cloth on travertine, illustrating barrier infusion care",
    shortDescription:
      "A multi-step medical-grade facial that cleanses, exfoliates, extracts, and infuses bespoke serums — ideal for barrier repair, dehydration, and gentle maintenance on all Fitzpatrick types.",
    clinicalOverview:
      "The medical-grade hydrafacial is a multi-step, vortex-extraction device treatment that combines physical exfoliation, chemical exfoliation (low-percentage salicylic and glycolic), painless suction-based pore extraction, and simultaneous infusion of condition-specific serums. Because the exfoliation is superficial and the suction is non-traumatic, the hydrafacial is suitable for every Fitzpatrick type including sensitive, post-procedure, and acne-prone skin. Barrier infusion protocols use ceramide, niacinamide, hyaluronic acid, and peptide serums to repair a compromised stratum corneum — useful after aggressive treatments, in cold-dry climates, and for chronic dehydration. The treatment delivers immediate visible glow with zero downtime, which is why it is often scheduled 24–48 hours before events. Monthly maintenance sustains barrier function, supports topical product absorption, and prevents the slow creep of comedonal congestion that drives breakouts in melanin-rich skin.",
    downtime: "None — makeup can be applied immediately",
    sensation: "You may feel suction or light pressure. Sensitivity varies by area and skin condition.",
    recommendedSessions: "Monthly maintenance; weekly during active barrier repair",
    idealFitzpatrick: "I–VI (all skin types)",
    preTreatmentPriming: [
      "Discontinue retinoids for 3 days before the session to avoid over-exfoliation.",
      "Avoid exfoliating acids, scrubs, and enzyme masks for 5 days prior.",
      "Avoid waxing, threading, and depilatory creams on the treatment area for 5 days.",
      "Inform your provider of any active cold sores, sunburn, open lesions, or recent cosmetic injections (wait 14 days post-botulinum or filler).",
      "Arrive with clean, makeup-free skin for the most effective extraction step.",
      "If treating active acne, your provider may add a salicylic or mandelic booster — flag any salicylate sensitivity in advance.",
    ],
    postTreatmentCare: [
      "Apply broad-spectrum SPF 50+ daily; the freshly exfoliated skin is more UV-sensitive for 72 hours.",
      "Cleanse with a gentle, non-foaming cleanser morning and night.",
      "Apply a ceramide-rich moisturiser twice daily to lock in the infused serum.",
      "Avoid harsh actives — retinoids, AHAs, BHAs — for 3–5 days after the session.",
      "Skip active acne extraction at home; let the next session handle new comedones to avoid scarring.",
      "Avoid saunas, steam, and chlorinated pools for 48 hours.",
      "Schedule monthly maintenance; weekly sessions only during clinician-supervised barrier repair programmes.",
    ],
    contraindicatedIngredients: [
      "Active acne extraction tools at home (3–5 days post)",
      "Retinol and prescription retinoids (3 days pre, 3–5 days post)",
      "AHAs and BHAs (5 days pre, 3–5 days post)",
      "Physical scrubs and enzyme masks",
      "Salicylate-containing boosters (in cases of sensitivity)",
      "Fragranced or essential-oil serums on sensitised skin",
    ],
    conditionsTreated: [
      "impaired-skin-barrier",
      "dehydrated-vs-dry-skin",
      "comedonal-acne",
      "enlarged-pores-excess-sebum",
      "photoaging-elastosis",
    ],
    relatedArticleSlugs: [],
    medicalReviewer: treatmentsReviewer,
  },
];
