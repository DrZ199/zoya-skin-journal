import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "chemical-peels-depths-acids-guide",
  title: "Chemical Peels: Depths, Acids, and Phototype Safety (2026)",
  seoTitle: "Chemical Peels Guide: Depths & Safety (2026) | Dr. Zoya",
  excerpt: "A physician's guide to chemical peels across Fitzpatrick phototypes I–VI. Understand acid biochemistry, peel depths, keratolysis, and how to avoid post-inflammatory hyperpigmentation.",
  topic: "Chemical Peels",
  category: "Chemical Peels",
  image: "/images/journal/chemical-peels-depths-acids-guide-hero.webp",
  imageAlt: "AI-generated editorial illustration: Amber peel solution bottles beside a brush and ceramic bowl",
  imageWidth: 1200,
  imageHeight: 630,
  readMinutes: 8,
  date: "December 6, 2026",
  reviewedDate: "December 6, 2026",
  primaryKeyword: "chemical peels depths acids fitzpatrick",
  directAnswer: "Chemical peels are categorized by depth: very superficial (stratum corneum), superficial (epidermis), medium (papillary dermis), and deep (reticular dermis). For Fitzpatrick phototypes IV–VI, superficial peels using mandelic, lactic, or low-dose salicylic acid primed with tyrosinase inhibitors are safest, avoiding the high risk of post-inflammatory hyperpigmentation associated with deep aggressive peeling.",
  decisionRows: [
    {
      concern: "Acne, seborrhoea, and active follicular congestion",
      typicalPlan: "Lipophilic BHA (Salicylic Acid 20%–30%)",
      clinicalNote: "Penetrates sebum inside the follicle; anti-inflammatory; self-neutralising with pseudo-frosting"
    },
    {
      concern: "Epidermal melasma and post-inflammatory erythema",
      typicalPlan: "High molecular weight AHA (Mandelic Acid 30%–40%) or Lactic Acid",
      clinicalNote: "Gradual, predictable epidermal turnover with minimal melanocyte irritation across diverse phototypes"
    },
    {
      concern: "Superficial photoageing, fine lines, and dull texture",
      typicalPlan: "Glycolic Acid (20%–50%) or Modified Jessner's Solution",
      clinicalNote: "Requires strict clinical timing and sodium bicarbonate neutralisation to prevent focal hot spots"
    },
    {
      concern: "Severe photodamage and deep rhytids in Fitzpatrick I–II",
      typicalPlan: "Trichloroacetic Acid (TCA 30%–35%) or Phenol combinations",
      clinicalNote: "Causes coagulative necrosis down to the papillary or reticular dermis; strictly contraindicated in skin types IV–VI"
    }
  ],
  clinicalWarning: "Never undergo an unbuffered medium or deep chemical peel without a documented 2- to 6-week pre-peel priming protocol with topical tyrosinase inhibitors, particularly in Fitzpatrick phototypes III to VI. Immediate emergency assessment is required if you experience blistering, focal ulceration, grey-white sheet sloughing, or acute severe pain lasting beyond 48 hours post-treatment.",
  keyTakeaways: [
    "Peel efficacy is determined by acid molecular weight, pKa, free acid concentration, and clinical contact time.",
    "Superficial peels (mandelic, lactic, salicylic) remain the gold standard for safe pigment clearance in melanin-rich skin.",
    "True frosting represents coagulative protein denaturation and marks dermal penetration, whereas pseudo-frosting is benign salicylic salt precipitation.",
    "Post-peel success depends 70% on diligent barrier repair and strict broad-spectrum mineral photoprotection."
  ],
  faqs: [
    {
      question: "What is the fundamental difference between superficial and medium chemical peels?",
      answer: "Superficial peels only penetrate the stratum corneum and viable epidermis, causing cell-to-cell detachment without dermal wounding. Medium peels penetrate through the basal layer into the papillary dermis via coagulative protein necrosis (true frosting), carrying significantly longer downtime (7–14 days) and higher pigmentary risk."
    },
    {
      question: "Why are deep phenol-croton oil peels contraindicated in higher Fitzpatrick phototypes?",
      answer: "Phenol and deep TCA concentrations permanently destroy melanocyte architecture and the basement membrane. In Fitzpatrick types IV–VI, this reliably triggers severe, irreversible post-inflammatory hyperpigmentation, permanent patchy hypopigmentation, and hypertrophic scarring."
    },
    {
      question: "How does the skin's barrier status determine acid penetration depth?",
      answer: "A compromised lipid barrier, recent micro-dermabrasion, or concurrent retinoid dermatitis allows rapid, uncontrolled trans-epidermal acid absorption. This can turn an intended superficial peel into an unintended deep focal burn with patchy necrosis."
    },
    {
      question: "How many clinical peel sessions are typically needed to see structural epidermal renewal?",
      answer: "Superficial peels work cumulatively: a course of 4 to 6 sessions spaced 2 to 4 weeks apart is standard for epidermal renewal, post-inflammatory hyperpigmentation, and texture refinement, accompanied by daily home active maintenance."
    }
  ],
  sections: [
    {"id":"chemical-peels-cluster","title":"Explore the chemical peels and melasma guides","paragraphs":["- [TCA CROSS for ice-pick scars](/articles/tca-cross-ice-pick-acne-scars)\n- [Chemical peels for melasma](/articles/chemical-peels-for-melasma-pigment-protocol)\n- [Salicylic vs glycolic acid](/articles/salicylic-acid-vs-glycolic-acid-peels-comparison)\n- [Pre-peel priming](/articles/pre-peel-priming-tyrosinase-inhibitors-protocol)\n- [Chemical peel burns and pigment changes](/articles/chemical-peel-burns-pih-complications-triage)\n- [Peels, microneedling and laser compared](/articles/chemical-peels-vs-microneedling-vs-laser-comparison)"]},
    {
      id: "clinical-depths",
      "title": "Classification of Chemical Peel Depths and Tissue Levels",
      paragraphs: [
        "In clinical dermatology, chemical peeling is not a single modality but a spectrum of chemical ablative therapies classified strictly by the anatomic depth of histologic necrosis they induce. Selecting the appropriate agent requires assessing epidermal thickness, sebaceous gland density, and the patient's baseline Fitzpatrick phototype.",
        "**Very Superficial Peels** affect solely the stratum corneum (e.g., low-concentration AHAs, 10%–20% Salicylic Acid, or enzyme peels). They diminish corneocyte cohesion and stimulate mild epidermal turnover without causing visible desquamation.",
        "**Superficial Peels** extend through the entire epidermis down to the dermo-epidermal junction (e.g., 20%–35% Glycolic Acid, 30% Salicylic Acid, Jessner's solution, or 10%–15% TCA). These are the clinical workhorses for treating active acne, post-inflammatory dyschromia, and fine textural irregularities, producing flaking that typically resolves within 3 to 7 days.",
        "**Medium Peels** reach through the papillary dermis into the upper reticular dermis (e.g., 35% TCA combined with Jessner's or glycolic acid). They precipitate coagulative protein necrosis, leading to true frosting, significant dermal oedema, and complete epidermal sloughing over 7 to 14 days.",
        "**Deep Peels** penetrate into the mid-reticular dermis (e.g., Baker-Gordon phenol formulations). While capable of dramatic architectural remodelling for severe elastosis, their extreme systemic toxicity (cardiac arrhythmias) and universal induction of hypopigmentation strictly limit their clinical utility in modern aesthetic practice."
      ]
    },
    {
      id: "acid-biochemistry",
      "title": "Acid Biochemistry: AHAs, BHAs, PHAs, and TCA",
      paragraphs: [
        "The biological activity of a chemical peel is governed primarily by its pH, its pKa (the acid dissociation constant), and the size of the acid molecule. Formulations with a pH significantly lower than the acid's pKa deliver high percentages of 'free acid', accelerating tissue penetration.",
        "**Alpha-Hydroxy Acids (AHAs)** are water-soluble carboxylic acids. Glycolic acid has the smallest molecular weight (76 Da), facilitating rapid penetration that can produce uneven 'hot spots' if applied carelessly. In contrast, Mandelic acid possesses a substantial 8-carbon ring structure (152 Da), penetrating slowly and evenly, making it the premier AHA for sensitive and melanin-rich skin phototypes. Lactic acid (90 Da) offers mild exfoliation paired with natural humectant properties.",
        "**Beta-Hydroxy Acids (BHAs)**: Salicylic acid is a lipophilic phenolic acid capable of penetrating through sebum-filled pilosebaceous follicles. Beyond ungluing follicular keratinocytes, it exerts intrinsic anti-inflammatory and mild local anaesthetic effects. It is unique in self-neutralising as the volatile solvent evaporates, leaving a white precipitate commonly termed 'pseudo-frost'.",
        "**Poly-Hydroxy Acids (PHAs)**: Gluconolactone and lactobionic acid feature multiple hydroxyl groups and massive molecular dimensions. They provide gentle stratum corneum smoothing without triggering neurosensory stinging or micro-vascular erythema.",
        "**Trichloroacetic Acid (TCA)**: A chemical derivative of acetic acid that denatures structural proteins rather than ungluing desmosomes. Because it is self-neutralising via binding to dermal albumin and keratin, depth of injury is strictly controlled by concentration, coat volume, and mechanical application pressure."
      ]
    },
    {
      id: "phototype-safety",
      "title": "Fitzpatrick Phototype Safety and Melanocyte Reactivity",
      paragraphs: [
        "In Fitzpatrick phototypes I and II, the primary clinical consideration is depth of rhytid correction versus erythema recovery. In phototypes III through VI, the overriding clinical imperative is melanocyte preservation.",
        "Melanocytes in darker skin phototypes do not necessarily exist in higher numbers, but they are larger, possess more extensive dendritic arborisations, and synthesize denser eumelanin melanosomes. Wounding that breaches the dermo-epidermal junction stimulates massive cytokine cascades (IL-1-alpha, TNF-alpha, leukotrienes), prompting hyperactive melanocytes to flood surrounding keratinocytes and papillary macrophages with melanin.",
        "To perform chemical peels safely in phototypes IV–VI, clinicians adhere to three strict principles: (1) mandatory 4-week pre-treatment tyrosinase priming, (2) exclusive utilization of superficial peeling agents (Mandelic, Lactic, Salicylic, or low-strength modified Jessner's), and (3) absolute avoidance of mechanical friction, scrubbing, or premature peeling of desquamating sheets."
      ]
    },
    {
      id: "neutralisation-frosting",
      "title": "Neutralisation Dynamics and Understanding Frosting",
      paragraphs: [
        "Distinguishing between chemical neutralisation requirements and clinical end-points is essential to avoid catastrophic chemical burns.",
        "AHA peels (Glycolic, Lactic) do not stop penetrating spontaneously. As long as they remain on the skin, they continue acid hydrolysis until rinsed with an alkaline neutraliser (typically sodium bicarbonate solution). Failure to neutralise promptly leads to uncontrolled epidermal necrosis.",
        "Conversely, Salicylic Acid and TCA self-neutralise upon binding biological substrates or evaporating. Salicylic acid forms a powdery white crystallization (pseudo-frost) that easily wipes away with water. TCA, however, forms **True Frosting**: a dense, non-wipeable porcelain-white coagulation of epidermal and dermal proteins. A level I frost (light cloudy sheen) indicates superficial epidermal necrosis, whereas a level III frost (dense opaque white) reflects deep papillary dermal coagulative necrosis."
      ]
    },
    {
      id: "pre-post-protocol",
      "title": "Physician Protocol: Priming, Application, and Barrier Restoration",
      paragraphs: [
        "**Phase 1: Pre-Peel Priming (Weeks -4 to 0)**: Patients are established on topical tyrosinase inhibitors (Azelaic Acid 15%–20%, Alpha Arbutin, Kojic Acid, or Tranexamic Acid) alongside strict broad-spectrum SPF 50+. Topical retinoids are paused 5 days prior to peeling to ensure the stratum corneum barrier is stable and uniform.",
        "**Phase 2: The In-Clinic Procedure**: Degreasing with acetone or alcohol is performed meticulously to eliminate sebum barriers. Acid application proceeds systematically from thicker-skinned regions (forehead, cheeks) to thinner, more sensitive zones (perioral, periorbital).",
        "**Phase 3: Barrier Restoration (Days 1 to 14)**: Following desquamation, patients apply sterile physiological lipid balms rich in ceramides (1, 3, 6-II), physiological cholesterol, and free fatty acids. Exfoliating acids, vitamin C, and physical brushes are strictly banned until full re-epithelialisation is achieved."
      ]
    },
    {
      id: "when-to-consult",
      "title": "When to Consult Your Physician",
      paragraphs: [
        "While mild redness, warmth, and light flaking are expected post-peel sequelae, true complications require immediate clinical triage.",
        "Contact your doctor immediately if you notice: (1) localized honey-coloured crusting or pustules suggestive of secondary impetigo, (2) painful, clustered micro-vesicles indicating herpes simplex virus reactivation, (3) sharply bordered greyish-white skin with complete loss of sensation, or (4) persistent erythema exceeding 5 days that turns deeply hyperpigmented.",
        "Explore our targeted clinical guides on [TCA Cross for ice pick scars](/articles/tca-cross-ice-pick-acne-scars), [medical peels for melasma](/articles/chemical-peels-for-melasma-pigment-protocol), and [pre-peel tyrosinase inhibitor priming](/articles/pre-peel-priming-tyrosinase-inhibitors-protocol). For advice on uneven tone and recovery, read our [guide to chemical peels and pigmentation in melanin-rich skin](/articles/chemical-peels-pigmentation-brown-skin). For bespoke clinical assessment, schedule an [Online Consultation with Dr. Zoya Arshad](/consultation)."
      ]
    }
  ],
  references: [
    "O'Connor AA, Lowe PM, Shumack S, Lim AC. Chemical peels: a review of current practice. Australas J Dermatol. 2018;59(3):171-181. https://doi.org/10.1111/ajd.12715",
    "Soleymani T, Lanoue J, Rahman Z. A Practical Approach to Chemical Peels: A Review of Fundamentals and Step-by-step Algorithmic Protocol for Treatment. J Clin Aesthet Dermatol. 2018;11(8):21-28. https://pubmed.ncbi.nlm.nih.gov/30214663/",
    "Castillo DE, Keri JE. Chemical peels in the treatment of acne: patient selection and perspectives. Clin Cosmet Investig Dermatol. 2018;11:365-372. https://doi.org/10.2147/CCID.S137788",
    "Venkataram J, Eswari L. Chemical Peels in Melasma: A Review. J Cutan Aesthet Surg. 2012;5(4):247-253. https://doi.org/10.4103/0974-2077.104912"
  ]
};

export default article;
