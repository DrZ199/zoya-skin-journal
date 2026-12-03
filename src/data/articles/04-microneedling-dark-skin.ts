import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  microneedlingTopic,
  sharedReferences,
} from "@/data/article-shared";

const article: Article = {
    slug: "is-microneedling-safe-for-dark-skin",
    title: "Is Microneedling Safe for Melanin-Rich Skin? (Fitzpatrick III–VI)",
    excerpt: "Assess pigmentation risk, device selection, inflammation control and preparation for microneedling in Fitzpatrick III–VI.",
    topic: microneedlingTopic,
    image: "/images/journal/is-microneedling-safe-for-dark-skin-clinical.svg",
    imageAlt: "Illustration of skin cross-sections with varied epidermal pigmentation and a shield representing pigment-risk assessment",
    figures: [{"src":"/images/journal/matrix-fitzpatrick-safety.svg","alt":"Comparison of mechanical and thermal injury and individual pigment-risk assessment across skin phototypes.","caption":"Figure 4. Comparison of mechanical and thermal injury and individual pigment-risk assessment across skin phototypes.","placementSectionId":"clinical-2","width":1200,"height":700}],
    readMinutes: 4,
    date: publishDate,
    category: microneedlingTopic,
    author: authorName,
    authorCredentials: credentials,
    reviewedDate: "December 3, 2026",
        primaryKeyword: "is microneedling safe for dark skin",
    directAnswer: "Conventional microneedling can be considered for melanin-rich skin because it does not rely on thermal energy, but it is not free of pigment or scarring risk. Individual phototype, prior post-inflammatory hyperpigmentation, treatment intensity and healing history should guide preparation, device selection and follow-up.",
    decisionRows: [
  {
    "concern": "Prior PIH",
    "typicalPlan": "Individual risk assessment",
    "clinicalNote": "Avoid excessive inflammation"
  },
  {
    "concern": "Active dermatitis",
    "typicalPlan": "Defer",
    "clinicalNote": "Restore barrier first"
  },
  {
    "concern": "RF device",
    "typicalPlan": "Discuss separate risks",
    "clinicalNote": "Thermal injury differs"
  }
],
    clinicalWarning: "Seek prompt medical assessment for increasing pain, spreading redness or warmth, pus, blisters or fever; breathing difficulty or rapidly progressive facial swelling requires emergency care.",
    keyTakeaways: [
  "Prior PIH: Individual risk assessment. Avoid excessive inflammation.",
  "Active dermatitis: Defer. Restore barrier first.",
  "RF device: Discuss separate risks. Thermal injury differs."
],
    faqs: [
  {
    "question": "Can microneedling leave PIH marks?",
    "answer": "Yes. Inflammation can trigger hyperpigmentation, particularly in susceptible skin; conservative technique and follow-up reduce avoidable risk."
  },
  {
    "question": "Is numbing cream safe on darker skin?",
    "answer": "Phototype alone does not determine safety; allergy, dose, area and formulation matter."
  },
  {
    "question": "Should I prime with a tyrosinase inhibitor?",
    "answer": "Only when clinically indicated and tolerated. Hydroquinone or other agents should be selected by a clinician, not started automatically."
  },
  {
    "question": "Is RF microneedling equally safe for phototype VI?",
    "answer": "RF adds thermal injury; settings, device and clinician experience matter, and safety cannot be inferred from conventional needling."
  }
],
    sections: [
  {
    "id": "clinical-1",
    "title": "Mechanical versus thermal injury",
    "paragraphs": [
      "Conventional needling creates mechanical injury; radiofrequency needling also delivers heat and has a different risk profile. Neither is universally safe for every phototype."
    ]
  },
  {
    "id": "clinical-2",
    "title": "Preventing PIH",
    "paragraphs": [
      "Discuss prior pigment changes, recent tanning, melasma and inflammatory acne. A clinician may consider pigment-directed priming if appropriate; irritating products can worsen risk. See [contraindications](/articles/who-should-not-have-microneedling)."
    ]
  },
  {
    "id": "clinical-3",
    "title": "Needle depth and numbing",
    "paragraphs": [
      "There is no universal safe needle depth by skin colour. Site, indication, device and tissue thickness determine settings. Topical anaesthetic must be selected and dosed by a qualified clinician; avoid excessive application or occlusion."
    ]
  },
  {
    "id": "clinical-4",
    "title": "Healing and follow-up",
    "paragraphs": [
      "Use the [aftercare protocol](/articles/microneedling-aftercare-first-7-days). New or persistent dark marks require assessment rather than aggressive exfoliation."
    ]
  },
  {
    "id": "clinical-next-steps",
    "title": "Clinical next steps",
    "paragraphs": [
      "For an overview of indications and limitations, read the [complete microneedling guide](/articles/microneedling-benefits-sessions-recovery-results). Read [about Dr. Zoya and her credentials](/about) or arrange a [clinical consultation](/consultation) to discuss individual suitability."
    ]
  }
],
    references: sharedReferences,
};

export default article;
