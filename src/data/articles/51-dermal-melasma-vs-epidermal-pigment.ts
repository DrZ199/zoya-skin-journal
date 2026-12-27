import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "dermal-melasma-vs-epidermal-pigment-woods-lamp-dermoscopy",
  title: "Dermal Melasma vs Epidermal Pigment (2026) — Wood's Lamp & Dermoscopic Triage",
  seoTitle: "Dermal vs Epidermal Melasma: Wood's Lamp & Dermoscopy (2026)",
  excerpt: "A clinical guide to diagnosing the anatomical depth of facial hyperpigmentation. Master Wood's lamp examination, polarized dermoscopy, and depth-targeted…",
  topic: "Pigmentation",
  category: "Prescription Actives & Barrier",
  image: "/images/journal/Code_Generated_Image (6).webp",
  imageAlt: "Wood’s lamp and dermoscopy instrument illustrating pigment assessment in melasma",
  imageWidth: 1344,
  imageHeight: 756,
  readMinutes: 11,
  date: "December 9, 2026",
  reviewedDate: "December 9, 2026",
  primaryKeyword: "dermal melasma",
  directAnswer: "Epidermal melasma consists of melanin concentrated within basal and suprabasal keratinocytes, presenting with crisp borders that accentuate under Wood's lamp. Dermal melasma involves pigment engulfed by deep perivascular melanophages, exhibiting ill-defined grey-blue hues that do not accentuate under ultraviolet light and require gentle oral or picosecond protocols.",
  decisionRows: [
    {
      concern: "Pigment appears light brown to dark tan with crisp margins; markedly darkens under Wood's lamp",
      typicalPlan: "Epidermal protocol: superficial chemical peels (mandelic/salicylic) paired with topical tyrosinase inhibitors",
      clinicalNote: "Pigment resides in the stratum spinosum and basal layer; easily sheds via normal epidermal turnover over 4 to 8 weeks."
    },
    {
      concern: "Pigment appears slate-grey, ash-brown, or hazy blue; shows zero accentuation under Wood's lamp",
      typicalPlan: "Dermal protocol: low-dose oral tranexamic acid, cysteamine 5%, or low-fluence 1064 nm picosecond Nd:YAG",
      clinicalNote: "Pigment is trapped inside dermal melanophages; chemical peels are completely ineffective and risk severe rebound PIH."
    },
    {
      concern: "Patchy facial pigmentation showing both brown reticular networks and grey-blue perivascular clods",
      typicalPlan: "Mixed melasma protocol: dual-phase therapy (topical azelaic/TXA for epidermis + systemic/pico for dermis)",
      clinicalNote: "Represents the most common clinical presentation (>60% of cases); requires cautious staging to avoid thermal irritation."
    },
    {
      concern: "Dermoscopy reveals delicate, regular brown pseudonetworks with follicular sparing and zero telangiectasia",
      typicalPlan: "Conservative topical suppression: 15% azelaic acid, broad-spectrum tinted mineral SPF, and gentle antioxidants",
      clinicalNote: "Classic non-vascular epidermal melasma with an intact basement membrane and stable melanocyte activity."
    }
  ],
  clinicalWarning: "Never apply medium or deep chemical peels (such as high-concentration glycolic acid or TCA) to dermal or mixed melasma. Because dermal pigment is trapped inside macrophages beneath the basement membrane, chemical peeling cannot physically reach the pigment without inducing deep necrosis. The resulting thermal and chemical trauma invariably ruptures further basal keratinocytes, dropping even more melanin into the dermis and worsening the condition.",
  keyTakeaways: [
    "Melasma is histologically classified into epidermal, dermal, and mixed patterns based on the vertical distribution of melanin.",
    "Under a 365 nm Wood's lamp, epidermal melasma sharply accentuates (darkens), whereas dermal melasma shows no change in contrast.",
    "Wood's lamp evaluation is less reliable in skin phototypes V and VI; polarized dermoscopy is required for definitive diagnostic triage.",
    "Under dermoscopy, dermal melasma presents with characteristic grey-blue to ashen-brown dots, clods, and prominent capillary telangiectasias.",
    "Epidermal pigment responds rapidly to chemical exfoliation, while dermal melasma requires systemic vascular downregulation, non-toxic topical suppression, or photoacoustic lasers."
  ],
  sections: [
    {
      id: "histological-classification-pigment-depth",
      title: "Histological Classification: Epidermal, Dermal, and Mixed Melasma",
      paragraphs: [
        "In clinical dermatology, treatment failure in melasma is almost always the result of a single diagnostic error: **failing to determine the vertical depth of the pigment**.",
        "Based on biopsy and histology, melasma is categorized into three anatomical patterns:\n\n1. **Epidermal Melasma**: Melanin granules are densely deposited within basal, suprabasal, and stratum spinosum keratinocytes. The basement membrane (dermo-epidermal junction) remains intact, and dermal melanophages are absent. Clinically, this manifests as warm brown, tan, or coffee-coloured patches with sharply demarcated borders.\n2. **Dermal Melasma**: Dermal melasma is defined by **pigmentary incontinence**. Chronic ultraviolet radiation and mast cell tryptase degrade the type IV collagen scaffolding of the basement membrane. Basal melanocytes or melanin granules 'drop' into the papillary and upper reticular dermis, where they are engulfed by scavenger macrophages, becoming **melanophages**. Clinically, this presents with a distinctive **ashen-grey, slate-grey, or muddy bluish-brown hue** with ill-defined, feathered borders.\n3. **Mixed Melasma**: Melanin is simultaneously elevated in both the epidermal keratinocytes and dermal melanophages. This represents the most prevalent clinical presentation, accounting for approximately 60% to 70% of all melasma cases."
      ]
    },
    {
      id: "woods-lamp-examination-mechanics",
      title: "The Wood's Lamp Examination: Principles and Phototype Limitations",
      paragraphs: [
        "First developed by Robert Wood, the **Wood's lamp** emits long-wave ultraviolet light (UVA-1, peak wavelength approximately **365 nm**) filtered through a nickel oxide barium silicate filter.",
        "**Diagnostic Physics**:\n- **Epidermal Accentuation**: When 365 nm UV light strikes the skin, it is absorbed heavily by excess melanin located in the superficial epidermis. As a result, epidermal melasma patches appear significantly darker, sharper, and more contrasted against surrounding normal skin under Wood's light.\n- **Dermal Non-Accentuation**: When melanin is buried deep within the dermis, the overlying collagen fibers and interstitial fluids scatter and reflect the UV light before it reaches the dermal melanophages. Consequently, dermal melasma exhibits **no increase in contrast or accentuation** under Wood's lamp.\n- **Mixed Pattern**: Some areas show striking dark accentuation, while adjacent hazy patches show zero contrast change.",
        "**The Clinical Limitation in Skin Phototypes IV–VI**:\nIn darker, melanin-rich skin, the normal baseline epidermal melanin absorbs virtually all incoming Wood's light, making contrast differences difficult to perceive. In these phototypes, polarized dermoscopy is the gold standard diagnostic instrument."
      ]
    },
    {
      id: "dermoscopic-triage-and-vessel-mapping",
      title: "Polarized Dermoscopy: Reading Pseudonetworks, Clods, and Telangiectasia",
      paragraphs: [
        "Handheld polarized dermoscopy allows aesthetic physicians to evaluate pigment distribution, cellular patterns, and underlying vascular pathology at 10x to 20x magnification without cutaneous biopsy.",
        "**Dermoscopic Hallmarks of Pigment Depth**:\n- **Epidermal Pattern**: Presents as a regular, delicate **brown-to-dark-brown pseudonetwork** (a reticular grid of pigment surrounding follicular openings) with sharp borders and crisp follicular sparing.\n- **Dermal Pattern**: Characterized by an obliteration of the brown pseudonetwork, replaced by **grey, bluish-grey, or slate-coloured granules, clods, and annular structures** clustered around the hair follicles. These granules represent dermal melanophages.\n- **Vascular Component**: Polarized dermoscopy frequently reveals prominent **arborizing, linear, or tortuous capillary telangiectasias** woven between the pigment patches. In skin phototypes III–VI, this vascular bed continually secretes inflammatory cytokines (VEGF, endothelin-1) that trigger nearby melanocytes.",
        "**Differential Diagnosis**:\nDermoscopy is essential to rule out lookalike conditions: **Lichen Planus Pigmentosus (LPP)** displays pinpoint blue-grey dots along skin furrows; **Riehl's Melanosis** exhibits prominent perifollicular grey-brown halos and pseudostrophic changes; and **Exogenous Ochronosis** reveals pathognomonic dark-blue caviar-like rounded globules."
      ]
    },
    {
      id: "depth-targeted-treatment-pathways",
      title: "Therapeutic Implications: Depth-Targeted Clinical Protocols",
      paragraphs: [
        "Matching the treatment modality to the anatomical depth of the pigment determines clinical success:",
        "**Protocol for Epidermal Melasma**:\nBecause epidermal melanin is carried upward by keratinocyte differentiation and sloughs every 28 to 40 days, epidermal pigment responds rapidly to topicals:\n- **Chemical Peeling**: Superficial [chemical peels for melasma](/articles/chemical-peels-for-melasma-pigment-protocol) (20% mandelic acid, 30% salicylic acid, or modified Jessner's) accelerate the turnover of pigmented keratinocytes.\n- **Topical Regimens**: Prescription 15%–20% azelaic acid, alpha arbutin, and topical tranexamic acid prevent new melanin synthesis.",
        "**Protocol for Dermal Melasma**:\nBecause dermal melanophages are trapped beneath the basement membrane, **chemical peels and surface exfoliants are completely ineffective and strictly contraindicated**.\n- **Oral Tranexamic Acid**: As detailed in our [tranexamic acid protocol](/articles/tranexamic-acid-melasma-dark-spots-protocol), low-dose oral TXA (250 mg twice daily) penetrates systemically to suppress both the dermal microvasculature and mast cell inflammation.\n- **Cysteamine Short-Contact Therapy**: [Cysteamine 5% cream](/articles/cysteamine-cream-vs-hydroquinone-melasma-guide) downregulates tyrosinase and peroxidase without cellular cytotoxicity.\n- **Photoacoustic Picosecond Lasers**: Low-fluence 1064 nm picosecond Nd:YAG lasers mechanically shatter dermal melanophages via acoustic shockwaves without generating bulk thermal heat.",
        "For a clinical diagnostic assessment or customized depth-targeted plan, schedule an [Online Consultation with Dr. Zoya Arshad](/consultation) or learn more [about Dr. Zoya's qualifications](/about)."
      ]
    },
    {
      id: "related-clinical-guides",
      title: "Related clinical guides",
      paragraphs: [
        "[Tranexamic acid for melasma](/articles/tranexamic-acid-melasma-dark-spots-protocol) · [Cysteamine vs hydroquinone](/articles/cysteamine-cream-vs-hydroquinone-melasma-guide) · [Hydroquinone rebound and ochronosis](/articles/hydroquinone-rebound-exogenous-ochronosis-tapering-guide) · [Chemical peels for melasma](/articles/chemical-peels-for-melasma-pigment-protocol)"
      ]
    },
    {"id":"cluster-reading","title":"Related guides and consultation","paragraphs":["Related guides cover [tranexamic acid for melasma](/articles/tranexamic-acid-melasma-dark-spots-protocol), [hydroquinone rebound and ochronosis](/articles/hydroquinone-rebound-exogenous-ochronosis-tapering-guide). Browse the [melasma condition guide](/conditions/melasma) for an overview.","Learn about [Dr. Zoya Arshad](/about), her [qualifications](/about/qualifications) and the journal’s [medical review policy](/about/medical-review). For individual guidance, read [how consultations work](/consultation/process) or [request a consultation](/consultation)."]},
  ],
  faqs: [
    {
      question: "Can chemical peels remove dermal melasma?",
      answer: "No. Chemical peels only exfoliate the superficial epidermis. Because dermal melasma is trapped inside scavenger cells (melanophages) deep in the dermis beneath the basement membrane, chemical peeling cannot reach it. In fact, peeling dermal melasma causes inflammation that drops even more pigment into the dermis."
    },
    {
      question: "Why is Wood's lamp examination less reliable on darker skin?",
      answer: "In darker skin phototypes (Fitzpatrick IV to VI), the higher baseline level of epidermal melanin naturally absorbs ultraviolet light. This uniform absorption makes it difficult to detect contrast differences between epidermal and dermal pigment under Wood's lamp. Polarized dermoscopy is far more accurate for these phototypes."
    },
    {
      question: "How long does dermal melasma take to clear compared to epidermal melasma?",
      answer: "Epidermal melasma often shows noticeable improvement within 6 to 12 weeks of compliant topical therapy. In contrast, dermal melasma requires 6 to 12 months of sustained treatment (such as low-dose oral tranexamic acid, cysteamine, and photoacoustic picosecond lasers) because dermal macrophages clear engulfed pigment very slowly."
    },
    {
      question: "What does it mean if my melasma has a vascular component?",
      answer: "A vascular component means your pigment patches are underpinned by dilated micro-capillaries and elevated blood flow. These abnormal blood vessels release inflammatory factors (such as VEGF) that constantly stimulate overlying melanocytes. Treating vascular melasma requires therapies like oral tranexamic acid that simultaneously target both blood vessels and pigment."
    }
  ],
  references: [
    "1. Kang, H. Y., & Ortonne, J. P. (2010). 'What should be considered in treatment of melasma.' Annals of Dermatology, 22(4), 373-378 — https://pubmed.ncbi.nlm.nih.gov/?term=1.%20Kang%2C%20H.%20Y.%2C%20%26%20Ortonne%2C%20J.%20P.%20(2010).%20What%20should%20be%20considered%20in%20treatment%20of%20melasma.%20Annals%20of%20Dermatology%2C%2022(4)%2C%20373-378.",
    "2. Sonthalia, S., Jha, A. K., & Langar, S. (2017). 'Dermoscopy of Melasma.' Indian Dermatology Online Journal, 8(6), 525-526 — https://pubmed.ncbi.nlm.nih.gov/?term=2.%20Sonthalia%2C%20S.%2C%20Jha%2C%20A.%20K.%2C%20%26%20Langar%2C%20S.%20(2017).%20Dermoscopy%20of%20Melasma.%20Indian%20Dermatology%20Online%20Journal%2C%208(6)%2C%20525-526.",
    "3. Gilchrest, B. A., Fitzpatrick, T. B., Anderson, R. R., & Parrish, J. A. (1977). 'Localization of melanin pigmentation in the skin with Wood's lamp.' British Journal of Dermatology, 96(3), 245-248 — https://pubmed.ncbi.nlm.nih.gov/?term=3.%20Gilchrest%2C%20B.%20A.%2C%20Fitzpatrick%2C%20T.%20B.%2C%20Anderson%2C%20R.%20R.%2C%20%26%20Parrish%2C%20J.%20A.%20(1977).%20Localization%20of%20melanin%20pigmentation%20in%20the%20skin%20with%20Woods%20lamp.%20British%20Journal%20of%20Dermatology%2C%2096(3)%2C%20245-248.",
    "4. Kim, E. H., Kim, Y. C., Lee, E. S., & Kang, H. Y. (2007). 'The vascular characteristics of melasma in a Korean population: cutaneous characteristics with emphasis on the vascular component.' Journal of the American Academy of Dermatology, 56(5), 785-790 — https://pubmed.ncbi.nlm.nih.gov/?term=4.%20Kim%2C%20E.%20H.%2C%20Kim%2C%20Y.%20C.%2C%20Lee%2C%20E.%20S.%2C%20%26%20Kang%2C%20H.%20Y.%20(2007).%20The%20vascular%20characteristics%20of%20melasma%20in%20a%20Korean%20population%3A%20cutaneous%20characteristics%20with%20emphasis%20on%20the%20vascular%20component.%20Journal%20"
  ]
};

export default article;
