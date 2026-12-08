// Skin Conditions Library — clinical-grade dermatology directory
// for Dr. Zoya Skin & Aesthetics.
//
// Authored for Fitzpatrick skin types III–VI with special focus on
// diverse skin phototypes considerations. Every entry is
// evidence-informed educational content, not a diagnosis or prescription.

export type ConditionCategory =
  | "Pigmentation & Melanin"
  | "Acne & Texture"
  | "Barrier & Sensitivity"
  | "Vascular & Redness"
  | "Aging, Elasticity & Collagen"
  | "Hair & Scalp";

export interface SkinCondition {
  slug: string;
  name: string;
  medicalTerm: string;
  letter: string;
  category: ConditionCategory;
  shortDescription: string;
  clinicalOverview: string;
  keyTriggers: string[];
  fitzpatrickConsiderations: string;
  inClinicTreatments: string[];
  atHomeManagement: string[];
  whenToSeeDoctor: string;
  relatedTreatments: string[];
  relatedArticleSlugs: string[];
  whatToAvoid?: string[];
  differentialDiagnosis?: { condition: string; distinction: string }[];
  clinicalPathway?: { step: string; detail: string }[];
  citations?: { label: string; url: string }[];
}

export const categoryOrder: ConditionCategory[] = [
  "Pigmentation & Melanin",
  "Acne & Texture",
  "Barrier & Sensitivity",
  "Vascular & Redness",
  "Aging, Elasticity & Collagen",
  "Hair & Scalp",
];

// Category labels used by the filter tabs (shorter than the full category name)
export const categoryTabs: { label: string; value: ConditionCategory | "All" }[] = [
  { label: "All", value: "All" },
  { label: "Pigmentation", value: "Pigmentation & Melanin" },
  { label: "Acne & Scars", value: "Acne & Texture" },
  { label: "Barrier & Redness", value: "Barrier & Sensitivity" },
  { label: "Anti-Aging & Texture", value: "Aging, Elasticity & Collagen" },
  { label: "Vascular", value: "Vascular & Redness" },
  { label: "Hair & Scalp", value: "Hair & Scalp" },
];

export const conditionsAuthor = {
  name: "Dr. Zoya Arshad",
  credentials:
    "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)",
};

export const conditionsNotice =
  "This skin library is for general educational purposes only and is not a diagnosis or a substitute for individual medical advice. Always consult a qualified healthcare professional about your own skin, especially for persistent or changing lesions.";

export const skinConditions: SkinCondition[] = [
  {
    "slug": "atopic-eczema",
    "name": "Atopic eczema",
    "medicalTerm": "Atopic dermatitis",
    "letter": "A",
    "category": "Barrier & Sensitivity",
    "shortDescription": "Itchy, dry patches that flare, settle and may thicken where you scratch.",
    "clinicalOverview": "Atopic eczema is a recurring inflammatory condition. Itch can interrupt sleep even when little redness is visible. The rash may affect cheeks in infancy, skin folds in older children, or hands and other areas in adults.",
    "keyTriggers": [
      "Dry air, soap and repeated washing can aggravate symptoms.",
      "Heat, sweat or friction may trigger itching."
    ],
    "fitzpatrickConsiderations": "Flare-ups may look brown, violet or grey. Feel for roughness and ask about itch; colour alone can underestimate inflammation.",
    "inClinicTreatments": [
      "A clinician can select an anti-inflammatory treatment for the site and age and check for infection."
    ],
    "atHomeManagement": [
      "Use a fragrance-free emollient regularly.",
      "Wash gently with lukewarm water and pat dry."
    ],
    "whenToSeeDoctor": "Arrange review for disrupted sleep or frequent flares. Seek same-day care for rapidly spreading painful blisters, fever or a sudden painful eruption near the eyes.",
    "relatedTreatments": [],
    "relatedArticleSlugs": [],
    "citations": [
      {
        "label": "DermNet · Atopic eczema",
        "url": "https://dermnetnz.org/topics/atopic-dermatitis"
      }
    ]
  },
  {
    "slug": "seborrhoeic-dermatitis",
    "name": "Seborrhoeic dermatitis",
    "medicalTerm": "Dandruff and seborrhoeic eczema",
    "letter": "S",
    "category": "Hair & Scalp",
    "shortDescription": "Recurring flakes on the scalp, brows, sides of the nose or behind the ears.",
    "clinicalOverview": "This form of dermatitis affects oil-rich skin. Some people notice only dandruff; others develop itchy or greasy scale on the face as well. It can recur after a period of clear skin.",
    "keyTriggers": [
      "Flares often recur in colder weather.",
      "Stress or fatigue can accompany a flare."
    ],
    "fitzpatrickConsiderations": "Patches can appear lighter than nearby skin. Fine scale in the eyebrows and around the nose can be more noticeable than redness.",
    "inClinicTreatments": [
      "A clinician can recommend an antifungal shampoo or topical treatment according to the area involved."
    ],
    "atHomeManagement": [
      "Use an anti-dandruff shampoo as directed on its label.",
      "Wash facial skin gently and avoid scraping off scale."
    ],
    "whenToSeeDoctor": "Seek review if symptoms persist despite care, affect the eyelids or cause pain, crusting or patchy hair loss.",
    "relatedTreatments": [],
    "relatedArticleSlugs": [],
    "citations": [
      {
        "label": "DermNet · Seborrhoeic dermatitis",
        "url": "https://dermnetnz.org/topics/seborrhoeic-dermatitis"
      }
    ]
  },
  {
    "slug": "milia",
    "name": "Milia",
    "medicalTerm": "Small keratin cysts",
    "letter": "M",
    "category": "Acne & Texture",
    "shortDescription": "Tiny, firm white bumps, often on the eyelids or cheeks.",
    "clinicalOverview": "A milium is a small pocket of keratin beneath the surface. Milia occur in newborns and adults and sometimes form as skin heals. Many can be left alone.",
    "keyTriggers": [
      "Often there is no obvious trigger.",
      "Some appear after blistering or other skin injury."
    ],
    "fitzpatrickConsiderations": "The pale bump may stand out against deeper skin tones. Picking can leave a longer-lasting dark mark.",
    "inClinicTreatments": [
      "A clinician can confirm the diagnosis and discuss sterile removal of persistent bothersome lesions."
    ],
    "atHomeManagement": [
      "Leave the bumps undisturbed and cleanse gently.",
      "Avoid needles or squeezing, particularly near the eye."
    ],
    "whenToSeeDoctor": "Have a changing, painful, bleeding or uncertain eyelid lump examined before attempting treatment.",
    "relatedTreatments": [],
    "relatedArticleSlugs": [],
    "citations": [
      {
        "label": "DermNet · Milia",
        "url": "https://dermnetnz.org/topics/milium"
      }
    ]
  },
  {
    "slug": "alopecia-areata",
    "name": "Alopecia areata",
    "medicalTerm": "Patchy autoimmune hair loss",
    "letter": "A",
    "category": "Hair & Scalp",
    "shortDescription": "One or more smooth, round bald patches on the scalp, beard or brows.",
    "clinicalOverview": "The immune system temporarily disrupts hair growth in affected follicles. Patches may regrow, enlarge or recur. The pattern and condition of the skin help distinguish it from infection or scarring hair loss.",
    "keyTriggers": [
      "An autoimmune process affects susceptible follicles.",
      "Often no specific event explains the onset."
    ],
    "fitzpatrickConsiderations": "A smooth patch can occur in any skin tone. New growth sometimes appears pale at first.",
    "inClinicTreatments": [
      "A dermatologist can examine follicles with magnification and discuss observation or anti-inflammatory treatment."
    ],
    "atHomeManagement": [
      "Protect exposed scalp from sun.",
      "Use gentle grooming and take periodic photographs in similar light."
    ],
    "whenToSeeDoctor": "Arrange assessment for new bald patches, eyebrow loss or rapid progression. Tenderness, scaling or pustules warrant earlier review for other causes.",
    "relatedTreatments": [],
    "relatedArticleSlugs": [],
    "citations": [
      {
        "label": "DermNet · Alopecia areata",
        "url": "https://dermnetnz.org/topics/alopecia-areata"
      }
    ]
  },
  {
    "slug": "vitiligo",
    "name": "Vitiligo",
    "medicalTerm": "Acquired depigmentation",
    "letter": "V",
    "category": "Pigmentation & Melanin",
    "shortDescription": "Well-defined white patches where skin has lost pigment.",
    "clinicalOverview": "Vitiligo develops when pigment-producing cells are lost. Patches may involve the face, hands or other sites and can change slowly. Several other conditions can make skin look pale, so examination matters.",
    "keyTriggers": [
      "Immune activity affects pigment cells.",
      "In some people new patches develop at sites of repeated skin injury."
    ],
    "fitzpatrickConsiderations": "Contrast can be especially visible in melanin-rich skin. The distribution and degree of pigment loss help distinguish vitiligo from fading after a rash.",
    "inClinicTreatments": [
      "A clinician may use a Wood’s lamp and discuss topical treatment, phototherapy or observation."
    ],
    "atHomeManagement": [
      "Protect depigmented areas from sunburn using clothing and broad-spectrum sunscreen.",
      "Cosmetic camouflage is an option if desired."
    ],
    "whenToSeeDoctor": "Arrange assessment for new or spreading white patches or if changes are affecting your wellbeing.",
    "relatedTreatments": [],
    "relatedArticleSlugs": [],
    "citations": [
      {
        "label": "DermNet · Vitiligo",
        "url": "https://dermnetnz.org/topics/vitiligo"
      }
    ]
  },
  {
    "slug": "traction-alopecia",
    "name": "Traction alopecia",
    "medicalTerm": "Hair loss from repeated pulling",
    "letter": "T",
    "category": "Hair & Scalp",
    "shortDescription": "Thinning edges or broken hairs where a hairstyle repeatedly pulls on the roots.",
    "clinicalOverview": "Persistent tension can damage follicles along the hairline or elsewhere under strain. Early changes may improve after tension stops. Longstanding damage can cause permanent scarring.",
    "keyTriggers": [
      "Tight braids, ponytails, buns or heavy extensions.",
      "Repeated tension in the same parting or hairline."
    ],
    "fitzpatrickConsiderations": "The distribution follows areas under tension across skin tones. Look for broken hairs, tenderness or small bumps even when redness is subtle.",
    "inClinicTreatments": [
      "A clinician can check for ongoing inflammation and distinguish early traction from scarring alopecia."
    ],
    "atHomeManagement": [
      "Loosen or remove a style that hurts.",
      "Vary the parting and avoid repeatedly pulling the same area tight."
    ],
    "whenToSeeDoctor": "Seek assessment for persistent thinning, a shiny smooth patch, pain or inflamed bumps. Earlier recognition gives follicles a better chance to recover.",
    "relatedTreatments": [],
    "relatedArticleSlugs": [],
    "citations": [
      {
        "label": "DermNet · Traction alopecia",
        "url": "https://dermnetnz.org/topics/traction-alopecia"
      }
    ]
  },
  // ───────────────────── PIGMENTATION & MELANIN ─────────────────────
  {
    slug: "melasma",
    name: "Melasma",
    medicalTerm: "Acquired bilateral facial melanosis",
    letter: "M",
    category: "Pigmentation & Melanin",
    shortDescription:
      "Patchy brown-grey pigmentation on the cheeks, forehead and upper lip, driven by melanocyte overactivity.",
    clinicalOverview:
      "Melasma is a chronic pigmentary disorder in which melanocytes produce excess melanin in response to hormonal and light triggers, creating symmetrical brown-grey patches on sun-exposed facial skin. It is common in women, during pregnancy, and in Fitzpatrick III–VI skin. It tends to recur and requires long-term management rather than a one-time cure.",
    keyTriggers: [
      "UV and visible light exposure",
      "Hormonal shifts — pregnancy, oral contraceptives, HRT",
      "Heat and infrared radiation",
      "Genetic predisposition and thyroid dysfunction",
    ],
    fitzpatrickConsiderations:
      "Melasma is significantly more prevalent and persistent in melanin-rich skin because melanocytes in Fitzpatrick III–VI are inherently more reactive. Dermal melasma (deeper pigment) is harder to clear than epidermal melasma. Aggressive treatments like ablative lasers can cause post-inflammatory rebound darkening, so a gentle, staged approach is essential. Visible light, not just UV, triggers melanocytes in melanin-rich skin — tinted mineral SPF with iron oxides is strongly recommended.",
    inClinicTreatments: [
      "Tailored chemical peels (mandelic, lactic, or modified Jessner — selected for melanin-rich skin)",
      "Q-switched and picosecond Nd:YAG laser (low-fluence, fractional)",
      "Microneedling with tranexamic acid infusion",
      "Mesotherapy with glutathione and vitamin C",
    ],
    atHomeManagement: [
      "Tinted mineral SPF 50+ with iron oxides, reapplied every 3–4 hours",
      "Tyrosinase inhibitors: prescription hydroquinone (short course), azelaic acid, kojic acid, arbutin",
      "Tranexamic acid oral or topical (under medical supervision)",
      "Vitamin C and niacinamide serums for maintenance",
      "Avoid heat, saunas, and direct sun during peak hours",
    ],
    whenToSeeDoctor:
      "If pigmentation is spreading rapidly, appears after starting a new medication, or if a single dark patch changes in size, shape, or colour — book a clinical assessment to rule out other causes. Melasma that does not respond to 8–12 weeks of topical management needs a dermatologist's review.",
    relatedTreatments: ["Chemical peels", "Laser resurfacing", "Microneedling"],
    relatedArticleSlugs: [
      "tranexamic-acid-melasma-dark-spots-protocol",
      "cysteamine-cream-vs-hydroquinone-melasma-guide",
      "melasma-mustache-upper-lip-pigmentation-treatment",
      "hydroquinone-rebound-exogenous-ochronosis-tapering-guide",
      "dermal-melasma-vs-epidermal-pigment-woods-lamp-dermoscopy",
      "chemical-peels-for-melasma-pigment-protocol",
      "pre-peel-priming-tyrosinase-inhibitors-protocol",
      "chemical-peels-depths-acids-guide",
      "microneedling-benefits-sessions-recovery-results",
    ],
  },
  {
    slug: "post-inflammatory-hyperpigmentation",
    name: "Post-Inflammatory Hyperpigmentation (PIH)",
    medicalTerm: "Post-inflammatory melanosis",
    letter: "P",
    category: "Pigmentation & Melanin",
    shortDescription:
      "Dark marks left after skin inflammation heals — the most common pigment concern in melanin-rich skin.",
    clinicalOverview:
      "PIH is the darkening of skin following any inflammatory injury — acne, eczema, burns, abrasions, or aggressive treatments. In melanin-rich skin, the melanocyte response to inflammation is exaggerated, producing excess pigment that can linger for months. PIH is flat (not raised) and benign, but cosmetically distressing. It is distinct from scarring and often fades with time, though treatment accelerates clearing.",
    keyTriggers: [
      "Acne lesions, especially cystic and picked pimples",
      "Eczema, dermatitis, and insect bites",
      "Aggressive skin treatments — deep peels, ablative lasers, harsh scrubs",
      "Hot waxing, threading trauma, and friction",
    ],
    fitzpatrickConsiderations:
      "PIH is a common pigment concern in melanin-rich skin and a reason to avoid unnecessarily aggressive treatments. Melanin-rich skin (Fitzpatrick III–VI) reacts to injury by overproducing pigment, which is why ablative lasers, deep peels, and even harsh exfoliation can worsen pigmentation. The safest resurfacing approach for melanin-rich skin prioritises mechanical (microneedling) over heat-based (laser) modalities, always with strict sun protection.",
    inClinicTreatments: [
      "Microneedling (mechanical, no heat — ideal for melanin-rich skin)",
      "Superficial mandelic or lactic acid peels",
      "Low-fluence Q-switched Nd:YAG laser",
      "PRP (platelet-rich plasma) to speed healing",
    ],
    atHomeManagement: [
      "Azelaic acid 10–20% (safe for long-term use in melanin-rich skin)",
      "Vitamin C serum in the morning",
      "Niacinamide 5–10% to reduce inflammation-driven pigment",
      "Tinted mineral SPF 50+ daily — sun deepens PIH",
      "Stop all retinoids and exfoliating acids during active inflammation",
    ],
    whenToSeeDoctor:
      "If dark marks are spreading without an obvious trigger, if a pigmented patch is raised or changing, or if PIH has not improved after 3 months of consistent skincare — seek a dermatologist's assessment to confirm the diagnosis and rule out other pigmentation disorders.",
    relatedTreatments: ["Microneedling", "Chemical peels", "Laser resurfacing"],
    relatedArticleSlugs: [
      "chemical-peel-burns-pih-complications-triage",
      "pre-peel-priming-tyrosinase-inhibitors-protocol",
      "is-microneedling-safe-for-dark-skin",
      "microneedling-for-acne-scars-how-many-sessions",
    ],
  },
  {
    slug: "sun-spots-solar-lentigines",
    name: "Sun Spots (Solar Lentigines)",
    medicalTerm: "Solar lentigo",
    letter: "S",
    category: "Pigmentation & Melanin",
    shortDescription:
      "Localised flat brown patches from cumulative UV exposure, typically on face, hands, and chest.",
    clinicalOverview:
      "Solar lentigines are benign, well-defined brown macules caused by localised proliferation of melanocytes after chronic sun exposure. Unlike a tan, they do not fade in winter. They appear on photo-exposed areas — face, dorsal hands, forearms, décolletage — and increase in number with age. In melanin-rich skin they can be deeper and more stubborn than in lighter skin.",
    keyTriggers: [
      "Chronic cumulative UV exposure",
      "Outdoor occupation or lifestyle without sun protection",
      "Tanning bed use",
      "Age — cumulative damage surfacing in the 40s and beyond",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, sun spots can co-exist with melasma and PIH, making diagnosis important before treatment. Pigment-specific lasers that are safe on light skin (like 532nm KTP) carry a higher PIH risk on Fitzpatrick IV–VI and must be used cautiously. Picosecond lasers and low-fluence Q-switched Nd:YAG are generally safer for melanin-rich skin. Strict SPF prevents recurrence after treatment.",
    inClinicTreatments: [
      "Picosecond laser (safe for melanin-rich skin, lower PIH risk)",
      "Low-fluence Q-switched Nd:YAG laser",
      "Mandelic or lactic acid chemical peels",
      "Cryotherapy for isolated spots (with caution on darker skin)",
    ],
    atHomeManagement: [
      "Mineral SPF 50+ every morning, reapply outdoors",
      "Vitamin C serum to brighten and protect",
      "Azelaic acid or kojic acid for gradual fading",
      "Retinol (introduced gradually) to accelerate turnover",
      "Antioxidant serum with ferulic acid and phloretin",
    ],
    whenToSeeDoctor:
      "Any new, changing, or irregularly pigmented spot — especially one that is dark, multi-coloured, growing, or bleeding — must be examined by a doctor to rule out melanoma or atypical moles. Do not assume a new spot is a sun spot without clinical confirmation.",
    relatedTreatments: ["Laser resurfacing", "Chemical peels"],
    relatedArticleSlugs: ["microneedling-before-and-after-week-by-week"],
  },
  {
    slug: "acanthosis-nigricans",
    name: "Acanthosis Nigricans",
    medicalTerm: "Acanthosis nigricans",
    letter: "A",
    category: "Pigmentation & Melanin",
    shortDescription:
      "Velvety, darkened, thickened skin in skin folds — a visible marker of insulin resistance.",
    clinicalOverview:
      "Acanthosis nigricans presents as symmetric, velvety, hyperpigmented plaques in skin folds — the neck, axillae, groin, and sometimes the knuckles. It is not a primary pigment disorder but a dermatological sign of insulin resistance, metabolic syndrome, or (less commonly) an endocrine tumour. It may be a visible marker of metabolic risk. Treatment of the underlying metabolic cause is the primary intervention.",
    keyTriggers: [
      "Insulin resistance and type 2 diabetes",
      "Obesity and metabolic syndrome",
      "Polycystic ovary syndrome (PCOS)",
      "Certain medications (systemic corticosteroids, niacin in high doses)",
    ],
    fitzpatrickConsiderations:
      "Acanthosis nigricans is very common in melanin-rich skin and is often mistaken for poor hygiene or 'dirt' that won't wash off. The darkening is not dirt — it is a metabolic and proliferative skin change. In melanin-rich skin the contrast can be more visible and cosmetically distressing. Lightening creams alone have limited effect; managing insulin resistance through diet, weight, and medical care is the most effective approach. The appearance improves as metabolic health improves.",
    inClinicTreatments: [
      "Medical assessment for insulin resistance and metabolic health",
      "Keratolytic treatments (salicylic acid, urea) to reduce thickness",
      "Topical retinoids (prescription-strength, carefully selected for melanin-rich skin)",
      "Weight management and nutritional counselling",
    ],
    atHomeManagement: [
      "Low-glycaemic, anti-inflammatory nutrition (consult a nutritionist)",
      "Regular cardiovascular and resistance exercise to improve insulin sensitivity",
      "Moisturisers with urea 10% or lactic acid to soften texture",
      "Niacinamide body lotions for gradual brightening",
      "Do not scrub or bleach — these do not address the cause",
    ],
    whenToSeeDoctor:
      "Acanthosis nigricans warrants a medical evaluation for insulin resistance, diabetes, and metabolic syndrome. Book a doctor's appointment for blood glucose, insulin, and lipid testing. Sudden, rapidly progressing, or widespread onset (especially with weight loss) needs urgent assessment to rule out underlying malignancy.",
    relatedTreatments: ["Chemical peels"],
    relatedArticleSlugs: ["is-microneedling-safe-for-dark-skin", "microneedling-aftercare-first-7-days"],
    whatToAvoid: [
      "Scrubbing, loofahs, lemon, baking soda, or unverified bleaching mixtures",
      "Potent steroid creams or combination creams without a clinician's direction",
      "Cosmetic procedures that promise to erase the cause without metabolic assessment",
    ],
    differentialDiagnosis: [
      { condition: "Acanthosis nigricans vs friction pigment", distinction: "Acanthosis nigricans is typically velvety and thickened in symmetric folds; friction-related darkening may lack the characteristic texture and warrants an examination when uncertain." },
      { condition: "Acanthosis nigricans vs post-inflammatory pigmentation", distinction: "PIH usually follows visible inflammation or injury, whereas acanthosis nigricans often develops gradually in folds and may point to metabolic or endocrine factors." },
      { condition: "Benign pattern vs urgent change", distinction: "Sudden, rapidly spreading, extensive disease, unexplained weight loss, or new symptoms requires prompt medical evaluation." },
    ],
    clinicalPathway: [
      { step: "1. Confirm the pattern and assess metabolic risk", detail: "A clinician can review onset, medicines, family history, blood-pressure and metabolic history, and decide whether glucose, HbA1c, lipids or other tests are appropriate." },
      { step: "2. Treat the driver before the appearance", detail: "Where insulin resistance, PCOS, a medicine effect or another condition is present, management of that cause is the central treatment plan." },
      { step: "3. Address texture and appearance cautiously", detail: "After assessment, a clinician may discuss keratolytics or topical retinoids for selected patients; cosmetic procedures are secondary and should not replace medical evaluation." },
      { step: "4. Maintain and monitor", detail: "Avoid friction and harsh products, follow the agreed metabolic plan, and return if the pattern changes or progresses." },
    ],
    citations: [
      { label: "Acanthosis Nigricans: An Updated Review · PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/36698243/" },
      { label: "Current treatment options for acanthosis nigricans · PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/30122971/" },
      { label: "Acanthosis nigricans and insulin resistance in young people · PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/36645747/" },
    ],
  },
  {
    slug: "periorbital-hyperpigmentation",
    name: "Periorbital Hyperpigmentation (Dark Circles)",
    medicalTerm: "Periorbital hyperpigmentation",
    letter: "P",
    category: "Pigmentation & Melanin",
    shortDescription:
      "Darkened under-eye skin caused by pigment, visible vessels, hollowing, or a combination of all three.",
    clinicalOverview:
      "Dark circles are multifactorial. The perceived darkness may be true pigment (melanin deposition in the lower eyelid skin), visible blood vessels through thin skin (vascular), a shadow cast by a tear-trough hollow (structural), or — most commonly — a combination. Correct treatment depends on identifying the dominant cause, which a clinician assesses during consultation. Generic 'dark circle creams' often fail because they do not address the underlying mechanism.",
    keyTriggers: [
      "Genetic predisposition",
      "Sleep deprivation and chronic stress",
      "Allergic rhinitis and eye rubbing (post-inflammatory pigment)",
      "Volume loss and thinning skin with age",
    ],
    fitzpatrickConsiderations:
      "Melanin-rich skin frequently has hereditary periorbital melanin deposition that appears from childhood. This pigment type responds slowly to topical tyrosinase inhibitors and is best managed with consistent, gentle brightening rather than aggressive peels (which risk PIH in the delicate peri-orbital area). The tear-trough hollow casts a shadow that mimics pigmentation — structural correction with dermal filler may be more effective than any cream if the darkness is actually a shadow.",
    inClinicTreatments: [
      "Hyaluronic acid dermal filler for structural tear-trough hollows",
      "Platelet-rich plasma (PRP) under the eyes",
      "Gentle mandelic acid peels (very low strength, patch-tested)",
      "Microneedling with brightening serums (shallow depth only)",
    ],
    atHomeManagement: [
      "Caffeine eye cream (for vascular contribution)",
      "Vitamin K and arnica for circulatory darkening",
      "Azelaic acid or kojic acid (2% strength) for pigment — applied sparingly",
      "Cold compresses to reduce morning puffiness",
      "Sleep elevation and 7–8 hours of sleep",
      "Allergy management (antihistamines if allergic rhinitis is a factor)",
    ],
    whenToSeeDoctor:
      "If dark circles appear suddenly, are accompanied by swelling or itching (suggesting allergy), or if one eye is significantly more affected than the other, seek clinical assessment. Sudden periorbital pigmentation can occasionally signal underlying systemic issues that need investigation.",
    relatedTreatments: ["Microneedling"],
    relatedArticleSlugs: [
      "tranexamic-acid-melasma-dark-spots-protocol",
      "cysteamine-cream-vs-hydroquinone-melasma-guide",
      "melasma-mustache-upper-lip-pigmentation-treatment",
      "hydroquinone-rebound-exogenous-ochronosis-tapering-guide",
      "dermal-melasma-vs-epidermal-pigment-woods-lamp-dermoscopy",
    ],
  },
  // ───────────────────── ACNE & TEXTURE ─────────────────────
  {
    slug: "comedonal-acne",
    name: "Comedonal Acne",
    medicalTerm: "Acne vulgaris — comedonal type",
    letter: "C",
    category: "Acne & Texture",
    shortDescription:
      "Non-inflammatory blackheads and whiteheads caused by clogged pores, often the first stage of acne.",
    clinicalOverview:
      "Comedonal acne presents as open (blackheads) and closed (whiteheads) comedones without significant redness or pus. It occurs when excess sebum and dead skin cells obstruct the hair follicle. It commonly affects the T-zone, forehead, and chin. Because there is no active inflammation, comedonal acne responds well to keratolytic and retinoid therapies, and early treatment prevents progression to inflammatory scarring acne.",
    keyTriggers: [
      "Excess sebum production (hormonal, stress-related)",
      "Inadequate cell turnover (lack of exfoliation)",
      "Comedogenic skincare, heavy makeup, or hair products",
      "Humidity and sweating",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, even comedonal acne leaves PIH after lesions resolve, so early and gentle treatment is critical. Harsh physical scrubs and high-strength salicylic acid can inflame the skin and trigger more pigment. Adapalene (a retinoid) is effective but must be introduced gradually in melanin-rich skin to avoid irritation-driven darkening. Do not pick or extract comedones at home — this is a leading cause of PIH and scarring in melanin-rich skin.",
    inClinicTreatments: [
      "Professional comedone extraction (sterile, by a clinician)",
      "Salicylic acid chemical peels (low strength for melanin-rich skin)",
      "Prescription topical retinoids (adapalene, tretinoin)",
      "Blue light therapy",
    ],
    atHomeManagement: [
      "Salicylic acid 2% cleanser or leave-on (introduced gradually)",
      "Adapalene 0.1% gel at night (start every other night)",
      "Non-comedogenic, fragrance-free moisturiser and SPF",
      "Double cleanse in the evening to remove sunscreen and sebum",
      "Avoid heavy, oil-based products on acne-prone areas",
    ],
    whenToSeeDoctor:
      "If comedonal acne is spreading, becoming inflamed (red, tender, pus-filled), or not improving after 8–12 weeks of over-the-counter retinoids and salicylic acid, book a dermatology consultation. Early professional treatment prevents scarring and PIH.",
    relatedTreatments: ["Chemical peels"],
    relatedArticleSlugs: [
      "salicylic-acid-vs-glycolic-acid-peels-comparison",
      "chemical-peels-depths-acids-guide",
    ],
  },
  {
    slug: "inflammatory-cystic-acne",
    name: "Inflammatory Cystic Acne",
    medicalTerm: "Acne vulgaris — nodulocystic type",
    letter: "I",
    category: "Acne & Texture",
    shortDescription:
      "Deep, painful, inflamed nodules and cysts that carry the highest risk of scarring and pigmentation.",
    clinicalOverview:
      "Nodulocystic acne is the most severe form of acne vulgaris, presenting as deep, painful, inflamed nodules and cysts that extend into the dermis. These lesions are likely to scar and leave long-lasting PIH, especially in melanin-rich skin. This type of acne rarely responds to topicals alone and typically requires systemic treatment — oral isotretinoin, hormonal therapy, or oral antibiotics — prescribed and monitored by a dermatologist.",
    keyTriggers: [
      "Hormonal fluctuations — puberty, PCOS, menstrual cycle",
      "Propionibacterium acnes overgrowth and deep inflammation",
      "Stress and elevated cortisol",
      "High-glycaemic diet and dairy (in susceptible individuals)",
    ],
    fitzpatrickConsiderations:
      "Cystic acne in melanin-rich skin may leave PIH and atrophic scarring, which makes timely assessment important across phototypes. Never microneedle or laser over active cystic acne — this spreads infection and worsens scarring. Isotretinoin is highly effective but requires procedure-specific assessment of timing and device guidance before resurfacing. Steroid injections into painful cysts can prevent scarring when done early by a clinician.",
    inClinicTreatments: [
      "Oral isotretinoin (dermatologist-prescribed and monitored)",
      "Intralesional corticosteroid injections for painful cysts",
      "Hormonal therapy (spironolactone or combined oral contraceptive, for women)",
      "Oral antibiotics (short course, as part of a broader plan)",
    ],
    atHomeManagement: [
      "Benzoyl peroxide 2.5–5% (patch-test first in melanin-rich skin)",
      "Topical retinoid (adapalene) — once inflammation subsides",
      "Gentle, non-stripping cleanser twice daily",
      "Low-glycaemic nutrition and adequate hydration",
      "Do NOT pick, squeeze, or lance cysts at home",
    ],
    whenToSeeDoctor:
      "Cystic acne always warrants a dermatologist — home care cannot manage deep inflammation. If you have painful, deep nodules; if acne is causing scarring; if it is affecting your mental wellbeing; or if over-the-counter products have not worked after 6–8 weeks, seek specialist care promptly. The earlier systemic treatment begins, the less scarring occurs.",
    relatedTreatments: ["Chemical peels", "Microneedling"],
    relatedArticleSlugs: ["who-should-not-have-microneedling"],
  },
  {
    slug: "atrophic-acne-scars",
    name: "Atrophic Acne Scars (Ice Pick / Boxcar / Rolling)",
    medicalTerm: "Atrophic post-acne scarring",
    letter: "A",
    category: "Acne & Texture",
    shortDescription:
      "Indented scars left after deep acne heals — ice pick, boxcar, and rolling types each need tailored treatment.",
    clinicalOverview:
      "Atrophic acne scars are depressions in the skin caused by collagen loss during deep acne inflammation. They fall into three types: ice pick (narrow, deep pits), boxcar (wide, rectangular depressions with sharp edges), and rolling (broad, wave-like depressions tethered to deeper tissue). Most patients have a mix. No single treatment resolves all types; a combination approach over several sessions delivers the best improvement.",
    keyTriggers: [
      "Deep inflammatory acne (cysts and nodules)",
      "Delayed treatment of cystic acne",
      "Picking, squeezing, and self-extraction",
      "Genetic tendency toward poor wound healing",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, atrophic scars may co-exist with PIH, so treatment must address both the texture and the pigment. Microneedling is a possible resurfacing option for melanin-rich skin because it uses mechanical injury without heat, minimising pigment-rebound risk. Subcision (releasing tethered rolling scars) and TCA cross (for ice pick scars) can be used in melanin-rich skin but require an experienced clinician. Ablative fractional lasers carry higher PIH risk and are generally not first-line for Fitzpatrick IV–VI.",
    inClinicTreatments: [
      "Microneedling (3–6 sessions, 4–6 weeks apart)",
      "Microneedling with PRP for deeper scars",
      "Subcision for rolling scars",
      "TCA cross chemical reconstruction for ice pick scars",
    ],
    atHomeManagement: [
      "SPF 50+ daily — sun darkens scars and slows healing",
      "Retinol (once skin is stable) to support collagen",
      "Vitamin C serum to address co-existing PIH",
      "Niacinamide to calm inflammation",
      "No at-home dermarollers deeper than 0.3mm",
    ],
    whenToSeeDoctor:
      "If acne scars are causing distress, if you want to know which scar types you have and what is realistically improvable, or if PIH around scars is not fading after 3 months — book a clinical assessment. A tailored plan depends on accurate scar-type identification, which requires in-person examination.",
    relatedTreatments: ["Microneedling", "Chemical peels", "Laser resurfacing"],
    relatedArticleSlugs: [
      "tca-cross-ice-pick-acne-scars",
      "microneedling-for-acne-scars-how-many-sessions",
      "microneedling-before-and-after-week-by-week",
      "is-microneedling-safe-for-dark-skin",
    ],
  },
  {
    slug: "enlarged-pores-excess-sebum",
    name: "Enlarged Pores & Excess Sebum",
    medicalTerm: "Seborrhoea with follicular prominence",
    letter: "E",
    category: "Acne & Texture",
    shortDescription:
      "Visibly dilated pores and persistent oiliness, driven by genetics, hormones, and sebum overproduction.",
    clinicalOverview:
      "Pore size is largely genetically determined and cannot be permanently 'shrunk' — but pores appear enlarged when they are congested with sebum and dead cells, or when surrounding skin loses elasticity with age. Excess sebum (seborrhoea) is driven by androgens and is common in the T-zones of melanin-rich skin. Effective management focuses on keeping pores clear and supporting surrounding skin firmness rather than promising pore closure.",
    keyTriggers: [
      "Genetic predisposition (family history of oily skin)",
      "Androgen-driven sebum production",
      "Congestion from comedogenic products and inadequate cleansing",
      "Sun damage reducing dermal support around pores",
    ],
    fitzpatrickConsiderations:
      "Melanin-rich skin often has prominent T-zone sebum with visible pores on the nose and inner cheeks. Harsh astringents and high-strength acids, common in products marketed for oily skin, can strip the barrier and trigger compensatory oiliness or PIH. Niacinamide is particularly well-tolerated in melanin-rich skin for regulating sebum. Microneedling around pores improves texture safely in Fitzpatrick III–VI, whereas fractional lasers carry more pigment risk.",
    inClinicTreatments: [
      "Microneedling to improve perifollicular texture",
      "Salicylic acid chemical peels",
      "Nd:YAG laser for sebum reduction (low-fluence, for melanin-rich skin)",
      "PRP for overall texture refinement",
    ],
    atHomeManagement: [
      "Niacinamide 5–10% serum (regulates sebum, well-tolerated in melanin-rich skin)",
      "Salicylic acid 2% cleanser or weekly leave-on",
      "Retinol (gradual introduction) to keep follicles clear",
      "Clay mask weekly on the T-zone",
      "Lightweight, non-comedogenic moisturiser — oily skin still needs hydration",
    ],
    whenToSeeDoctor:
      "If oiliness is accompanied by persistent acne, if pores are becoming inflamed, or if over-the-counter salicylic acid and niacinamide have not improved the concern after 12 weeks — book a consultation for a tailored medical-grade plan.",
    relatedTreatments: ["Microneedling", "Chemical peels", "Laser resurfacing"],
    relatedArticleSlugs: ["microneedling-benefits-sessions-recovery-results"],
  },
  // ───────────────────── BARRIER & SENSITIVITY ─────────────────────
  {
    slug: "impaired-skin-barrier",
    name: "Impaired Skin Barrier (TEWL)",
    medicalTerm: "Epidermal barrier dysfunction with transepidermal water loss",
    letter: "I",
    category: "Barrier & Sensitivity",
    shortDescription:
      "Compromised stratum corneum leading to dryness, tightness, stinging, and reactivity from moisture loss.",
    clinicalOverview:
      "The stratum corneum is the skin's protective outer layer. When its lipid matrix (ceramides, cholesterol, free fatty acids) is disrupted, water escapes (transepidermal water loss, TEWL) and irritants enter more easily. The result: tightness, flaking, stinging on product application, and a dull, rough surface. Barrier dysfunction is often self-inflicted through over-exfoliation and can be corrected with a simplified, lipid-rich routine.",
    keyTriggers: [
      "Over-exfoliation (AHAs, BHAs, retinoids, scrubs)",
      "Harsh cleansers and hot water",
      "Cold, dry weather and indoor heating",
      "Overuse of active ingredients without recovery periods",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, a damaged barrier increases PIH risk because irritants penetrate more easily and trigger melanocyte activity. Many brown-skin patients over-treat with layering multiple actives (retinol, vitamin C, acids, bleaching creams) and inadvertently worsen pigmentation through barrier damage. Recovery requires stopping all actives for 2–4 weeks and focusing purely on ceramide-rich barrier repair. This is often the most effective 'pigmentation treatment' for over-treated skin.",
    inClinicTreatments: [
      "Barrier infusion facials (hyaluronic acid, ceramides, peptides)",
      "Gentle, superficial hydrating peels (lactic acid, low strength)",
      "LED red light therapy to calm inflammation",
      "Skin barrier assessment and routine reset",
    ],
    atHomeManagement: [
      "Ceramide-rich moisturiser (applied to damp skin)",
      "Gentle, low-pH, fragrance-free cleanser only",
      "Hyaluronic acid serum layered under moisturiser",
      "Stop all retinoids, acids, and vitamin C for 2–4 weeks",
      "Lukewarm water only — no hot showers",
      "Humidifier in dry seasons",
    ],
    whenToSeeDoctor:
      "If stinging, burning, or redness persists beyond 2 weeks of barrier-repair skincare, if the skin is weeping or crusting, or if sensitivity is severe and unexplained — book a dermatology assessment to rule out contact dermatitis, eczema, or rosacea.",
    relatedTreatments: ["Chemical peels"],
    relatedArticleSlugs: ["microneedling-aftercare-first-7-days"],
  },
  {
    slug: "contact-dermatitis",
    name: "Contact Dermatitis",
    medicalTerm: "Allergic or irritant contact dermatitis",
    letter: "C",
    category: "Barrier & Sensitivity",
    shortDescription:
      "Red, itchy, inflamed skin triggered by an allergic reaction or irritant contact with a specific substance.",
    clinicalOverview:
      "Contact dermatitis is an inflammatory skin reaction caused by direct contact with an irritant (irritant contact dermatitis — the most common) or an allergen (allergic contact dermatitis, a type IV hypersensitivity). It presents with redness, itching, burning, and sometimes blistering in the area of contact. Common culprits include fragrances, preservatives, metals (nickel), hair dyes, and harsh cleansers. Patch testing by a dermatologist identifies the allergen in allergic cases.",
    keyTriggers: [
      "Fragrances and essential oils in skincare",
      "Preservatives (methylisothiazolinone, formaldehyde releasers)",
      "Nickel and other metals in jewellery",
      "Harsh household cleansers and detergents",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, contact dermatitis frequently leaves PIH after the inflammation resolves, sometimes causing more cosmetic distress than the original rash. This makes prompt identification and avoidance of the trigger essential. Bleaching creams should never be used during or immediately after a dermatitis episode — they worsen inflammation and pigment rebound. Gentle, fragrance-free, ceramide-based care during recovery is the priority.",
    inClinicTreatments: [
      "Patch testing to identify allergens (allergic contact dermatitis)",
      "Topical corticosteroids (short course, clinician-prescribed)",
      "Barrier-repair skincare consultation",
      "Ingredient-avoidance guidance",
    ],
    atHomeManagement: [
      "Identify and eliminate the trigger",
      "Fragrance-free, minimal-ingredient skincare only",
      "Cool compresses for itching and inflammation",
      "Colloidal oatmeal baths for widespread reactions",
      "Ceramide moisturiser frequently",
    ],
    whenToSeeDoctor:
      "If the reaction is spreading, blistering, or oozing; if it involves the face, eyes, or genitals; if it does not improve within 1–2 weeks of trigger avoidance; or if it recurs frequently without an obvious cause — book a dermatology appointment for patch testing and a tailored plan.",
    relatedTreatments: [],
    relatedArticleSlugs: [],
  },
  {
    slug: "dehydrated-vs-dry-skin",
    name: "Dehydrated Skin vs Dry Skin",
    medicalTerm: "Stratum corneum hydration deficit (dehydrated) vs xerosis (dry)",
    letter: "D",
    category: "Barrier & Sensitivity",
    shortDescription:
      "Dehydrated skin lacks water (a temporary state); dry skin lacks oil (a skin type). The difference matters for treatment.",
    clinicalOverview:
      "Dehydrated skin is a condition — a lack of water in the stratum corneum that can affect any skin type, including oily skin. It causes tightness, dullness, fine lines, and a 'crepey' texture. Dry skin (xerosis) is a skin type — a chronic underproduction of sebum resulting in roughness and flaking. The distinction matters: dehydrated skin needs humectants (water-binding ingredients); dry skin needs emollients and occlusives (lipid-rich ingredients). Many people have both.",
    keyTriggers: [
      "Inadequate water intake and low humidity",
      "Over-cleansing and harsh surfactants",
      "Excessive caffeine and alcohol",
      "Age-related decline in natural moisturising factors",
    ],
    fitzpatrickConsiderations:
      "Melanin-rich skin in arid or air-conditioned climates frequently develops dehydration that mimics fine lines and dullness. Many patients mistake this for the start of ageing and over-treat with retinoids, which worsens the dehydration. The solution is humectant layering (hyaluronic acid, glycerin) under a ceramide moisturiser — not more actives. In melanin-rich skin, dehydration also accentuates ashiness and uneven tone, which resolves rapidly once hydration is restored.",
    inClinicTreatments: [
      "Hydrating mesotherapy (hyaluronic acid infusion)",
      "Superficial lactic acid peel (also a humectant)",
      "LED light therapy for radiance",
      "Skin-type assessment and routine review",
    ],
    atHomeManagement: [
      "Hyaluronic acid serum applied to damp skin",
      "Glycerin-based toner or essence",
      "Ceramide moisturiser to seal in hydration",
      "Drink 2–2.5 litres of water daily",
      "Gentle cleanser — no foaming sulfates",
      "Humidifier in air-conditioned or heated rooms",
    ],
    whenToSeeDoctor:
      "If dryness or dehydration is severe, cracking, or painful; if it is accompanied by redness or itching suggestive of eczema; or if it does not respond to 4 weeks of hydrating skincare — seek clinical assessment to rule out underlying dermatitis or thyroid dysfunction.",
    relatedTreatments: [],
    relatedArticleSlugs: ["microneedling-aftercare-first-7-days"],
  },
  // ───────────────────── VASCULAR & REDNESS ─────────────────────
  {
    slug: "rosacea",
    name: "Rosacea (Erythematotelangiectatic & Papulopustular)",
    medicalTerm: "Rosacea — erythematotelangiectatic and papulopustular subtypes",
    letter: "R",
    category: "Vascular & Redness",
    shortDescription:
      "Chronic facial redness, flushing, visible vessels, and sometimes acne-like bumps, triggered by heat and inflammation.",
    clinicalOverview:
      "Rosacea is a chronic inflammatory facial dermatosis with four subtypes. Erythematotelangiectatic rosacea causes persistent central facial redness and visible vessels (telangiectasia). Papulopustular rosacea causes red papules and pustules mimicking acne but without comedones. Triggers include heat, spicy food, alcohol, stress, and sunlight. Rosacea is under-diagnosed in melanin-rich skin because redness is less visible against melanin, but the inflammation and discomfort are just as real.",
    keyTriggers: [
      "Heat, hot drinks, and spicy foods",
      "Alcohol (especially red wine)",
      "UV exposure and extreme weather",
      "Stress and emotional flushing",
    ],
    fitzpatrickConsiderations:
      "Rosacea is frequently missed in melanin-rich skin because erythema (redness) is masked by melanin. Instead of visible redness, patients may experience warmth, stinging, a dusky or violaceous hue, and papulopustular bumps. The misdiagnosis as 'acne' leads to inappropriate acne treatments that worsen rosacea. A clinician's assessment is important. Vascular lasers (e.g., Nd:YAG at appropriate settings) can treat visible vessels in melanin-rich skin, but settings must be adjusted to avoid PIH. Azelaic acid is safe and effective for papulopustular rosacea in Fitzpatrick III–VI.",
    inClinicTreatments: [
      "Vascular laser (Nd:YAG, adjusted for melanin-rich skin)",
      "Prescription topical metronidazole or azelaic acid",
      "Low-dose oral therapy (dermatologist-prescribed)",
      "Gentle, fragrance-free skincare review",
    ],
    atHomeManagement: [
      "Azelaic acid 10–15% (safe and effective in melanin-rich skin)",
      "Niacinamide to support barrier and reduce flushing",
      "Mineral SPF 50+ — UV is a major trigger",
      "Identify and avoid personal triggers (keep a diary)",
      "Gentle, fragrance-free, minimal-ingredient routine",
    ],
    whenToSeeDoctor:
      "If you have persistent facial flushing, warmth, visible vessels, or recurrent papules on the central face; if symptoms worsen with common triggers; or if over-the-counter products sting or worsen the concern — book a dermatology consultation. Rosacea is chronic and progressive, so early management reduces severity.",
    relatedTreatments: ["Laser resurfacing"],
    relatedArticleSlugs: [],
  },
  {
    slug: "broken-capillaries-telangiectasia",
    name: "Broken Capillaries (Telangiectasia)",
    medicalTerm: "Telangiectasia",
    letter: "B",
    category: "Vascular & Redness",
    shortDescription:
      "Permanently dilated small blood vessels visible on the nose, cheeks, and chin, often worsened by sun and heat.",
    clinicalOverview:
      "Telangiectasias are permanently dilated small blood vessels near the skin surface, appearing as fine red, purple, or blue lines — most commonly on the nose, cheeks, and chin. Once formed, they do not constrict back on their own. Contributing factors include chronic sun damage, rosacea, genetics, temperature extremes, and trauma (including aggressive squeezing). Vascular laser treatment is the most effective clinical solution.",
    keyTriggers: [
      "Chronic UV exposure damaging dermal vessels",
      "Rosacea and chronic flushing",
      "Temperature extremes (hot showers, cold wind)",
      "Trauma — aggressive squeezing, rubbing, or harsh extraction",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, telangiectasias may appear less 'red' and more violaceous or dusky due to background melanin, but they are still visible and treatable. Vascular lasers (Nd:YAG at longer wavelengths) are safer for melanin-rich skin than shorter-wavelength lasers (KTP, pulsed dye) which carry PIH risk. Multiple sessions are usually needed. Sun protection is essential to prevent recurrence and post-treatment pigmentation.",
    inClinicTreatments: [
      "Nd:YAG vascular laser (safe for Fitzpatrick III–VI)",
      "Electrocautery for fine individual vessels",
      "IPL (with caution and lower settings in melanin-rich skin)",
    ],
    atHomeManagement: [
      "Mineral SPF 50+ daily to prevent new vessel formation",
      "Avoid hot showers, saunas, and extreme temperatures",
      "Niacinamide to reduce flushing tendency",
      "Gentle cleansing — no rubbing or aggressive extraction",
      "Vitamin C to support vessel wall integrity",
    ],
    whenToSeeDoctor:
      "If capillaries are spreading, if they are accompanied by flushing or papules (suggesting rosacea), or if they cause cosmetic concern — book a consultation to discuss vascular laser treatment. Sudden onset of widespread telangiectasia should be assessed to rule out underlying conditions.",
    relatedTreatments: ["Laser resurfacing"],
    relatedArticleSlugs: [],
  },
  // ───────────────────── AGING, ELASTICITY & COLLAGEN ─────────────────────
  {
    slug: "fine-lines-dynamic-wrinkles",
    name: "Fine Lines & Dynamic Wrinkles",
    medicalTerm: "Rhytides — dynamic and static",
    letter: "F",
    category: "Aging, Elasticity & Collagen",
    shortDescription:
      "Expression lines around the eyes, forehead, and mouth that deepen over time into static wrinkles.",
    clinicalOverview:
      "Fine lines begin as dynamic wrinkles — visible only during facial expression (smiling, frowning) — caused by repeated muscle contraction. Over years, with declining collagen and elastin, they become static (visible at rest). Common areas: crow's feet, forehead lines, glabellar frown lines, and perioral lines. Prevention and early intervention — sun protection, retinoids, and botulinum toxin — are more effective than waiting until wrinkles are deeply etched.",
    keyTriggers: [
      "Repetitive facial muscle contraction",
      "UV-driven collagen and elastin degradation",
      "Declining oestrogen (perimenopause and menopause)",
      "Smoking and oxidative stress",
    ],
    fitzpatrickConsiderations:
      "Melanin-rich skin typically develops visible signs of ageing later than lighter skin due to higher melanin providing inherent UV protection, but the same preventative principles apply. Brown skin is prone to PIH from retinoids if introduced too aggressively — start with low-strength retinol twice weekly. Botulinum toxin is safe across all skin types and is the most effective treatment for dynamic wrinkles. Microneedling builds collagen without heat, making it ideal for Fitzpatrick III–VI.",
    inClinicTreatments: [
      "Botulinum toxin for dynamic wrinkles (forehead, glabella, crow's feet)",
      "Microneedling with PRP for collagen induction",
      "Superficial chemical peels (mandelic, lactic)",
      "Dermal fillers for deeper static lines",
    ],
    atHomeManagement: [
      "Retinol 0.3% (start twice weekly, build gradually)",
      "Vitamin C serum in the morning (antioxidant protection)",
      "Peptide serum to support collagen",
      "Mineral SPF 50+ daily — UV is the #1 ageing accelerator",
      "Facial massage and gua sha for lymphatic drainage",
    ],
    whenToSeeDoctor:
      "If lines are becoming static (visible at rest), if you want to discuss botulinum toxin or filler, or if retinoids are causing irritation or pigmentation in melanin-rich skin — book a consultation. A tailored plan balances efficacy with the specific needs of melanin-rich skin.",
    relatedTreatments: ["Microneedling", "Laser resurfacing"],
    relatedArticleSlugs: ["microneedling-benefits-sessions-recovery-results"],
  },
  {
    slug: "volume-loss-skin-laxity",
    name: "Volume Loss & Skin Laxity",
    medicalTerm: "Lipoatrophy and dermal elastosis",
    letter: "V",
    category: "Aging, Elasticity & Collagen",
    shortDescription:
      "Hollowing of the cheeks, temples, and under-eyes, plus loose skin, from declining collagen, fat, and bone.",
    clinicalOverview:
      "Facial ageing is not only about wrinkles — it is largely about volume loss. Subcutaneous fat pads shrink and descend, bone resorbs, and dermal collagen and elastin decline. The result: hollowed temples, flattened cheeks, tear-trough hollows, nasolabial folds, and jowling. Restoring volume (with dermal fillers) and stimulating collagen (with microneedling or biostimulators) addresses the structural foundation of ageing more effectively than surface treatments alone.",
    keyTriggers: [
      "Age-related collagen decline (1% per year after 25)",
      "Fat pad atrophy and descent",
      "Bone resorption (maxillary and mandibular)",
      "Rapid weight loss and chronic stress",
    ],
    fitzpatrickConsiderations:
      "Volume loss in melanin-rich skin may appear as a 'tired' look, shadowing under the eyes, or a loss of cheek definition before wrinkles become prominent. Dermal fillers (hyaluronic acid and biostimulatory) are safe across all Fitzpatrick types. Microneedling with PRP is an excellent collagen-stimulating option for melanin-rich skin, with minimal PIH risk. The key in melanin-rich skin is to avoid over-correction, which can look unnatural — a staged, conservative approach is ideal.",
    inClinicTreatments: [
      "Hyaluronic acid dermal fillers (cheeks, tear troughs, temples)",
      "Biostimulatory treatments (collagen-stimulating)",
      "Microneedling with PRP for collagen induction",
      "Profhilo (hyaluronic acid skin booster)",
    ],
    atHomeManagement: [
      "Retinol to support collagen production",
      "Vitamin C serum for antioxidant protection",
      "Peptide and growth factor serums",
      "Mineral SPF 50+ daily",
      "Protein-rich, antioxidant-rich nutrition",
    ],
    whenToSeeDoctor:
      "If you are noticing hollowing, flattening of the cheeks, under-eye shadows, or softening of the jawline — book a consultation to discuss volume restoration. A facial assessment by a qualified clinician can identify which areas would benefit from treatment and which approach suits your skin and anatomy.",
    relatedTreatments: ["Microneedling"],
    relatedArticleSlugs: ["microneedling-benefits-sessions-recovery-results"],
  },
  {
    slug: "photoaging-elastosis",
    name: "Photoaging (Elastosis)",
    medicalTerm: "Dermal elastosis (solar)",
    letter: "P",
    category: "Aging, Elasticity & Collagen",
    shortDescription:
      "Cumulative UV damage causing roughness, yellowing, broken vessels, and leathery texture on sun-exposed skin.",
    clinicalOverview:
      "Photoaging is the visible result of cumulative UV exposure on skin over years — distinct from chronological ageing. It manifests as rough texture, fine and deep wrinkles, mottled pigmentation, broken capillaries, and a yellowed or leathery quality. Histologically, elastotic material replaces normal collagen in the dermis (solar elastosis). The face, neck, chest, and hands are most affected. Even in melanin-rich skin, where melanin provides partial protection, photoaging is the single largest preventable contributor to premature ageing.",
    keyTriggers: [
      "Chronic cumulative UV exposure (UVA + UVB)",
      "Visible light (in melanin-rich skin)",
      "Lack of consistent daily sun protection",
      "Outdoor occupation or lifestyle",
    ],
    fitzpatrickConsiderations:
      "While Melanin-rich skin has inherent UV protection from higher melanin, visible light also drives pigmentation and photoaging in Fitzpatrick III–VI — making tinted mineral SPF with iron oxides especially important. Photoaging in melanin-rich skin presents more as mottled pigmentation (sun spots, uneven tone) than as the deep wrinkling seen in lighter skin. Treatments that are safe for melanin-rich skin include microneedling, superficial peels, and picosecond lasers. Ablative fractional lasers carry PIH risk and are generally not first-line.",
    inClinicTreatments: [
      "Microneedling with PRP (collagen stimulation, no heat)",
      "Superficial chemical peels (mandelic, lactic)",
      "Picosecond laser for pigmentation and texture",
      "Profhilo or skin boosters for hydration and quality",
    ],
    atHomeManagement: [
      "Tinted mineral SPF 50+ with iron oxides, daily",
      "Retinol (gradual introduction) for collagen and turnover",
      "Vitamin C and antioxidant serum in the morning",
      "Niacinamide for tone and barrier",
      "Antioxidant-rich, low-glycaemic nutrition",
    ],
    whenToSeeDoctor:
      "If photoaged skin is changing — new spots, changing lesions, or areas of rough, scaly texture (actinic keratoses) — book a clinical skin check. Any non-healing or changing area on chronically sun-exposed skin must be examined to rule out pre-malignant or malignant change.",
    relatedTreatments: ["Microneedling", "Chemical peels", "Laser resurfacing"],
    relatedArticleSlugs: [
      "microneedling-benefits-sessions-recovery-results",
      "microneedling-before-and-after-week-by-week",
    ],
  },
  // ───────────────────── HAIR & SCALP ─────────────────────
  {
    slug: "keratosis-pilaris",
    name: "Keratosis Pilaris (Strawberry Skin)",
    medicalTerm: "Keratosis pilaris",
    letter: "K",
    category: "Hair & Scalp",
    shortDescription:
      "Rough, tiny bumps on the upper arms, thighs, and buttocks caused by keratin plugs in hair follicles.",
    clinicalOverview:
      "Keratosis pilaris (KP) is a benign, common condition in which keratin builds up and plugs hair follicles, creating rough, skin-coloured or reddish-brown bumps — typically on the upper arms, thighs, and sometimes the cheeks. It is genetic, often begins in childhood, and is harmless but cosmetically bothersome. There is no cure, but consistent exfoliation and moisturising smooth the texture significantly. It often improves with age.",
    keyTriggers: [
      "Genetic predisposition (autosomal dominant pattern)",
      "Dry skin and low humidity",
      "Coarse body hair and follicular plugging",
      "Worsens in winter, improves in summer",
    ],
    fitzpatrickConsiderations:
      "In melanin-rich skin, KP bumps frequently leave perifollicular PIH, giving the arms a 'spotty' or darkened appearance beyond the texture itself. Aggressive scrubs and physical exfoliation worsen this pigment. The safest approach for melanin-rich skin is chemical exfoliation (lactic or glycolic acid in a body lotion) combined with a urea-based moisturiser. Do not scrub. Improvement takes 6–8 weeks of consistency.",
    inClinicTreatments: [
      "Salicylic or glycolic acid body peels",
      "Laser hair removal (reduces follicular plugging from coarse hair)",
      "Prescription urea and lactic acid formulations",
      "Skin-smoothing mesotherapy (rarely needed)",
    ],
    atHomeManagement: [
      "Lactic acid 10–12% body lotion (AmLactin-style), applied nightly",
      "Urea 10% moisturiser to soften keratin plugs",
      "Salicylic acid body wash 2–3 times weekly",
      "Gentle cleansing — no scrubs or loofahs",
      "Moisturise immediately after showering on damp skin",
    ],
    whenToSeeDoctor:
      "If the bumps are red, inflamed, or itchy (suggesting folliculitis rather than KP); if they are spreading rapidly; or if 8–12 weeks of consistent keratolytic skincare has not helped — book a consultation. KP is benign, but a clinician can confirm the diagnosis and provide prescription-strength options if needed.",
    relatedTreatments: ["Chemical peels", "Laser resurfacing"],
    relatedArticleSlugs: [],
  },
  {
    slug: "folliculitis-pseudofolliculitis-barbae",
    name: "Folliculitis / Pseudofolliculitis Barbae (Ingrown Hairs)",
    medicalTerm: "Pseudofolliculitis barbae / folliculitis",
    letter: "F",
    category: "Hair & Scalp",
    shortDescription:
      "Inflamed, ingrown hairs — especially on the beard, neck, and bikini line — extremely common with coarse, curly hair.",
    clinicalOverview:
      "Pseudofolliculitis barbae (PFB) occurs when tightly curled hair curves back into the skin after shaving, causing inflammation, papules, and sometimes pustules. It is extremely common in South Asian, African, and Middle Eastern men and women, affecting the beard area, neck, and bikini line. Chronic PFB leads to PIH and keloidal scarring. Folliculitis (bacterial or fungal infection of follicles) can resemble PFB but requires different management. Laser hair removal is the most effective long-term solution.",
    keyTriggers: [
      "Shaving too close — against the grain or with multi-blade razors",
      "Coarse, curly hair curving back into the skin",
      "Tight clothing over hair-bearing areas (bikini line, thighs)",
      "Improper hair removal technique — plucking, threading, waxing",
    ],
    fitzpatrickConsiderations:
      "PFB is one of the most common skin concerns in melanin-rich skin and the leading cause of 'beard bumps' and dark neck pigmentation. The chronic inflammation produces stubborn PIH that often bothers patients more than the bumps themselves. The most effective treatment is laser hair reduction (Nd:YAG or diode, both safe for melanin-rich skin) — by reducing hair growth, it eliminates the ingrown-hair cycle. Until then, switch to single-blade razors or clipper shaving, shave with the grain, and use salicylic acid to prevent plugging.",
    inClinicTreatments: [
      "Nd:YAG or diode laser hair removal (safe for Fitzpatrick III–VI)",
      "Topical antibiotic or antibacterial wash for active folliculitis",
      "Salicylic acid chemical peels for affected areas",
      "Prescription topical retinoid (for chronic cases)",
    ],
    atHomeManagement: [
      "Switch to a single-blade razor or electric clipper (no multi-blade)",
      "Shave in the direction of hair growth, never against",
      "Salicylic acid 2% lotion on the beard line and bikini area",
      "Glycolic acid body lotion for existing PIH",
      "Avoid tight clothing over affected areas",
      "Consider laser hair removal for a permanent solution",
    ],
    whenToSeeDoctor:
      "If bumps are painful, pus-filled, or spreading (suggesting bacterial folliculitis needing antibiotics); if keloid scars are forming; or if ingrown hairs are causing significant scarring or pigmentation — book a consultation. Laser hair removal assessment is recommended for anyone with chronic PFB.",
    relatedTreatments: ["Laser resurfacing", "Chemical peels"],
    relatedArticleSlugs: ["is-microneedling-safe-for-dark-skin"],
  },
  {
    slug: "telogen-effluvium",
    name: "Telogen Effluvium (Stress / Nutritional Hair Shedding)",
    medicalTerm: "Telogen effluvium",
    letter: "T",
    category: "Hair & Scalp",
    shortDescription:
      "Diffuse, alarming hair shedding 2–3 months after a trigger — illness, stress, weight loss, or deficiency.",
    clinicalOverview:
      "Telogen effluvium (TE) is a diffuse, non-scarring hair shedding that occurs when a stressor pushes a large number of hair follicles prematurely into the resting (telogen) phase. Shedding typically begins 2–3 months after the trigger and can last 3–6 months. Common triggers include severe illness (including COVID-19), major surgery, significant weight loss, iron or vitamin D deficiency, thyroid dysfunction, and severe emotional stress. TE is usually self-limiting once the trigger resolves, but identifying and addressing the cause speeds recovery.",
    keyTriggers: [
      "Severe illness, high fever, or surgery (2–3 months prior)",
      "Iron, ferritin, vitamin D, or B12 deficiency",
      "Significant or rapid weight loss",
      "Severe emotional or physical stress",
    ],
    fitzpatrickConsiderations:
      "Telogen effluvium is common across all skin types, but in South Asian patients it often co-exists with iron deficiency (very prevalent in South Asian women due to diet and menstruation). Blood tests for ferritin, vitamin D, B12, and thyroid are essential. Hair shedding in South Asian patients may also unmask early androgenetic alopecia — a dermatologist can distinguish the two. Do not start heavy oiling or harsh scalp treatments during active shedding — a gentle, supportive approach is best.",
    inClinicTreatments: [
      "Comprehensive blood panel (ferritin, vitamin D, B12, TSH, zinc)",
      "Medical management of identified deficiency or thyroid dysfunction",
      "Topical minoxidil (clinician-prescribed, once acute shedding settles)",
      "PRP scalp therapy (in selected cases, once the trigger is addressed)",
    ],
    atHomeManagement: [
      "Correct identified nutritional deficiencies (under medical guidance)",
      "Gentle, sulfate-free scalp care — no harsh scrubbing",
      "Protein, iron, and antioxidant-rich nutrition",
      "Stress management and adequate sleep",
      "Avoid tight hairstyles that pull on roots",
      "Be patient — hair regrowth takes 3–6 months after the trigger resolves",
    ],
    whenToSeeDoctor:
      "If hair shedding has lasted more than 3 months; if the scalp is visible through the hair; if there are bald patches (suggesting a different condition like alopecia areata); or if shedding is accompanied by scalp itching, burning, or scaling — book a dermatology consultation. Blood tests are essential to identify the cause.",
    relatedTreatments: [],
    relatedArticleSlugs: [],
  },
];

// Alphabet letters that have at least one condition (for the A–Z navigation)
export const activeLetters: string[] = Array.from(
  new Set(skinConditions.map((c) => c.letter.toUpperCase())),
).sort();
