import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "glycolic-acid-dark-underarms-deodorant-guide",
  title: "Glycolic Acid for Dark Underarms (2026) — The TikTok Deodorant Hack vs Clinical Reality",
  seoTitle: "Glycolic Acid for Dark Underarms: Doctor's Review (2026)",
  excerpt: "A clinical review of using 7% glycolic acid on axillary skin. Understand pH-mediated odour control, keratinocyte exfoliation, shaving burns, and how to…",
  topic: "Pigmentation",
  category: "Prescription Actives & Barrier",
  image: "/images/journal/54-glycolic-acid-dark-underarms.jpeg",
  imageAlt: "Glass pipette releasing a clear drop above ivory travertine beside a frosted bottle.",
  imageWidth: 1376,
  imageHeight: 768,
  readMinutes: 9,
  date: "December 9, 2026",
  reviewedDate: "December 9, 2026",
  primaryKeyword: "glycolic acid for dark underarms",
  directAnswer: "Applying 7% glycolic acid to underarms temporarily lowers axillary pH, neutralising odour-producing Corynebacterium and gently exfoliating epidermal keratotic staining. However, using acidic exfoliants immediately after shaving or on inflamed skin causes acute contact dermatitis and rebound post-inflammatory hyperpigmentation, especially in melanin-rich Fitzpatrick phototypes IV through VI.",
  decisionRows: [
    {
      concern: "Superficial axillary dead-skin build-up and body odour (no active irritation)",
      typicalPlan: "Apply 5%–7% glycolic acid toner to clean, dry underarms 1 to 2 evenings weekly using a soft cotton round; strictly avoid freshly shaved skin.",
      recoveryEstimate: "Odour suppression immediate; surface brightening over 4 to 8 weeks",
      suitablePhototypes: "Fitzpatrick phototypes I–III comfortably; phototypes IV–VI with patch testing"
    },
    {
      concern: "Sensitive axillary vault or melanin-rich skin (Fitzpatrick IV–VI) prone to PIH",
      typicalPlan: "Substitute glycolic acid with 5%–10% lactic acid or 10% mandelic acid; pair with 4% niacinamide and lipid-restoring barrier cream.",
      recoveryEstimate: "Gradual pigment fading in 8 to 12 weeks without inflammatory irritation",
      suitablePhototypes: "Fitzpatrick phototypes III–VI"
    },
    {
      concern: "Axillary acanthosis nigricans (velvety texture, prominent skin tags)",
      typicalPlan: "Discontinue daily acids; check metabolic markers (fasting insulin, HOMA-IR); apply 10% urea cream or low-dose prescription adapalene 2 nights weekly.",
      recoveryEstimate: "Plaque thinning in 6 to 8 weeks; systemic metabolic management required",
      suitablePhototypes: "All phototypes"
    },
    {
      concern: "Severe shaving irritation, razor burn, or chronic folliculitis",
      typicalPlan: "Cease all chemical exfoliants immediately; transition to long-pulsed Nd:YAG laser hair reduction; apply 1% hydrocortisone short-term (under 5 days) followed by zinc oxide.",
      recoveryEstimate: "Barrier calm within 7 to 10 days; pigmentation fades over 12 weeks",
      suitablePhototypes: "All phototypes"
    }
  ],
  sections: [
    {
      id: "the-viral-tiktok-trend",
      title: "The Science Behind the Viral Hack: pH, Odour & Keratolysis",
      paragraphs: [
        "In recent months, social media platforms have popularised using 7% glycolic acid exfoliating toners as a multi-purpose underarm treatment, claiming it eliminates body odour while instantly erasing dark armpit pigmentation. As aesthetic physicians, we observe both valid biochemical rationale and substantial dermatological risk in this practice.",
        "The mechanism responsible for odour reduction is scientifically sound. Human axillary perspiration is naturally sterile and largely odourless when secreted by apocrine and eccrine glands. Pungent underarm odour (thioalcohols) is generated when resident axillary bacteria—primarily *Corynebacterium* species—metabolise sweat proteins using bacterial enzymes. Because *Corynebacterium* thrives in a neutral to slightly alkaline pH (6.0 to 6.5), applying a low-pH alpha hydroxy acid like glycolic acid (pH 3.5 to 3.8) acidifies the cutaneous mantle, rendering the environment inhospitable to bacterial proliferation.",
        "Furthermore, glycolic acid's small molecular weight allows it to penetrate superficial corneocyte layers, loosening desmosomes and shedding compacted, hyperkeratotic dead skin cells that trap deodorant residue and melanin. However, this high penetration rate is precisely what makes glycolic acid hazardous in sensitive flexural zones."
      ]
    },
    {
      id: "the-dermatological-pitfall",
      title: "Why Glycolic Acid Backfires: Intertriginous Penetration & Rebound PIH",
      paragraphs: [
        "The axilla is not facial skin; it is an intertriginous fold characterized by high humidity, constant mechanical shearing, thin epidermis, and occlusive microenvironments. Applying leave-on glycolic acid here leads to dramatically accelerated absorption.",
        "When patients apply 7% glycolic acid immediately after wet shaving with a razor, the acid enters microscopic epidermal lacerations. This triggers acute chemical irritant contact dermatitis, presenting as burning, erythema, and barrier collapse. In melanin-rich skin (Fitzpatrick phototypes IV–VI), cutaneous inflammation activates dermal melanocytes, resulting in severe post-inflammatory hyperpigmentation (PIH). The very treatment used to 'lighten' the armpits ends up turning them significantly darker.",
        "For patients with darker skin tones, large-molecule alpha hydroxy acids like lactic acid (derived from fermented milk) or mandelic acid (derived from bitter almonds) are far superior. Their larger molecular dimensions prevent rapid intradermal dumping, providing gentle keratolysis without tripping inflammatory alarms."
      ]
    },
    {
      id: "clinical-application-protocol",
      title: "Physician-Approved Protocol: How to Safely Brighten Axillary Skin",
      paragraphs: [
        "If you choose to use alpha hydroxy acids in your underarm routine, follow this strict dermatological protocol to prevent complications:",
        "1. Never Apply Post-Shave: Wait a minimum of 24 to 48 hours after shaving or waxing before applying any acid toner. If you shave in the morning, do not apply acids that evening.",
        "2. Limit Frequency to Once or Twice Weekly: Daily application of 7% glycolic acid inevitably compromises the axillary moisture barrier. Two applications per week are more than sufficient for keratolysis and odour regulation.",
        "3. Apply to Completely Dry Skin: Water increases the ionisation and penetration depth of free acid molecules. Pat the underarms thoroughly dry before patting on a minimal amount of product with a reusable cotton round.",
        "4. Neutralise with Barrier Hydration: On off-nights, support the axillary skin with a calming, fragrance-free lotion containing 2% to 4% niacinamide, ceramides, or colloidal oatmeal to maintain epidermal resilience."
      ]
    },
    {
      id: "aluminium-deodorant-myths",
      title: "Do Traditional Antiperspirants Actually Cause Dark Armpits?",
      paragraphs: [
        "A widespread consumer myth claims that aluminium salts in commercial antiperspirants 'clog pores and darken skin.' From an evidence-based clinical perspective, aluminium chlorohydrate does not stimulate melanogenesis.",
        "What does cause darkening is allergic contact dermatitis to masking fragrances, essential oils, drying alcohol, or synthetic preservatives found in both conventional antiperspirants and 'natural' baking soda deodorants. Baking soda (sodium bicarbonate) has an alkaline pH of approximately 8.0 to 9.0; applying it daily strips the acidic mantle, causing severe chafing burns that heal with heavy post-inflammatory staining. Switching to a fragrance-free, hypoallergenic antiperspirant or a gentle mineral roll-on often resolves chronic axillary darkness without requiring harsh depigmenting agents."
      ]
    }
  ,
    {
      id: "further-clinical-reading",
      title: "Further clinical reading",
      paragraphs: [
        "- [Glycolic Acid for Strawberry Legs (2026): Keratosis Pilaris & Follicular Plugging Protocol](/articles/glycolic-acid-strawberry-legs-keratosis-pilaris)\n- [Glycolic Acid vs Lactic Acid: Molecular Size, Penetration & Dark Skin Pigment Safety (2026)](/articles/glycolic-acid-vs-lactic-acid-molecular-size-pigment-safety)\n- [Salicylic vs Glycolic Acid Peels: Clinical Comparison (2026)](/articles/salicylic-acid-vs-glycolic-acid-peels-comparison)",
      ],
    },
  ],
  clinicalWarning: "Never apply glycolic acid, salicylic acid, or chemical exfoliants to broken, shaved, or waxing-irritated underarms. If you experience stinging, redness, or peeling, rinse the area immediately with cool water and apply pure petrolatum or zinc oxide. Continued acid use on inflamed skin will induce persistent, deep dermal hyperpigmentation.",
  keyTakeaways: [
    "Glycolic acid reduces axillary odour by acidifying skin pH and suppressing *Corynebacterium*, while shedding dull surface corneocytes.",
    "Because the axilla is an occlusive intertriginous fold, 7% glycolic acid can easily cause chemical burns and rebound post-inflammatory hyperpigmentation (PIH).",
    "Melanin-rich skin (Fitzpatrick IV–VI) responds far more safely to larger-molecule acids such as lactic acid (5%–10%) or mandelic acid.",
    "Never apply chemical exfoliants within 24 to 48 hours of shaving or waxing."
  ],
  faqs: [
    {
      question: "Can glycolic acid replace my daily deodorant permanently?",
      answer: "While glycolic acid controls bacterial odour for 12 to 24 hours by lowering skin pH, it is an exfoliant, not an antiperspirant, and does not stop sweat production. Using it every single day will eventually over-exfoliate thin axillary skin; limit application to 1 to 2 times weekly and use a fragrance-free deodorant on remaining days."
    },
    {
      question: "Why did my armpits turn darker after using glycolic acid?",
      answer: "Darkening after glycolic acid indicates chemical irritant contact dermatitis. The acid over-penetrated or was applied over microscopic razor lacerations, triggering an inflammatory reaction. In response, melanocytes deposited excess pigment as a healing mechanism (post-inflammatory hyperpigmentation)."
    },
    {
      question: "Is glycolic acid or lactic acid better for dark underarms?",
      answer: "Lactic acid is clinically safer for underarms, particularly for Fitzpatrick skin types III through VI. Lactic acid has a larger molecular size, penetrates the epidermis more slowly, and possesses inherent humectant properties, minimising irritation and PIH risk."
    },
    {
      question: "How long does it take for dark underarms to lighten with acids?",
      answer: "With consistent, twice-weekly application and the elimination of shaving irritation, superficial epidermal dead-skin staining begins brightening within 4 to 6 weeks. Deeper post-inflammatory pigment requires 8 to 12 weeks of gentle tyrosinase inhibition (e.g., azelaic acid or niacinamide)."
    }
  ],
  references: [
    "1. Sharad, J. (2013). 'Glycolic acid peel therapy – a current review.' Clinical, Cosmetic and Investigational Dermatology, 6, 281-288 — https://pubmed.ncbi.nlm.nih.gov/?term=1.%20Sharad%2C%20J.%20(2013).%20Glycolic%20acid%20peel%20therapy%20%E2%80%93%20a%20current%20review.%20Clinical%2C%20Cosmetic%20and%20Investigational%20Dermatology%2C%206%2C%20281-288.",
    "2. Leyden, J. J., McGinley, K. J., Hölzle, E., et al. (1981). 'The microbiology of the human axilla and its relationship to axillary odor.' Journal of Investigative Dermatology, 77(5), 413-416 — https://pubmed.ncbi.nlm.nih.gov/?term=2.%20Leyden%2C%20J.%20J.%2C%20McGinley%2C%20K.%20J.%2C%20H%C3%B6lzle%2C%20E.%2C%20et%20al.%20(1981).%20The%20microbiology%20of%20the%20human%20axilla%20and%20its%20relationship%20to%20axillary%20odor.%20Journal%20of%20Investigative%20Dermatology%2C%2077(5)%2C%20413-416.",
    "3. Davis, E. C., & Callender, V. D. (2010). 'Postinflammatory hyperpigmentation: a review of the epidemiology, clinical features, and treatment options in skin of color.' The Journal of Clinical and Aesthetic Dermatology, 3(7), 20-31 — https://pubmed.ncbi.nlm.nih.gov/?term=3.%20Davis%2C%20E.%20C.%2C%20%26%20Callender%2C%20V.%20D.%20(2010).%20Postinflammatory%20hyperpigmentation%3A%20a%20review%20of%20the%20epidemiology%2C%20clinical%20features%2C%20and%20treatment%20options%20in%20skin%20of%20color.%20The%20Journal%20of%20Clinical%20and%20Aes",
    "4. Babilas, P., Knie, U., & Sporbeck, B. (2012). 'Cosmetic and dermatologic use of alpha hydroxy acids.' JDDG: Journal der Deutschen Dermatologischen Gesellschaft, 10(7), 488-491 — https://pubmed.ncbi.nlm.nih.gov/?term=4.%20Babilas%2C%20P.%2C%20Knie%2C%20U.%2C%20%26%20Sporbeck%2C%20B.%20(2012).%20Cosmetic%20and%20dermatologic%20use%20of%20alpha%20hydroxy%20acids.%20JDDG%3A%20Journal%20der%20Deutschen%20Dermatologischen%20Gesellschaft%2C%2010(7)%2C%20488-491."
  ]
};

export default article;
