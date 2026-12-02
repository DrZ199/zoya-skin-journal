import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  sharedReferences,
} from "@/data/article-shared";

const scarReferences = [
  "American Academy of Dermatology · Microneedling for scars — https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars",
  "FDA · Microneedling devices and safety — https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices",
  "Cosmetic procedures in patients with skin of color · Clinical review — https://pmc.ncbi.nlm.nih.gov/articles/PMC10027327/",
  "American Academy of Dermatology · Acne clinical guideline — https://www.aad.org/member/clinical-quality/guidelines/acne",
];

const article: Article = {
  slug: "microneedling-sessions-acne-scars",
  title: "Atrophic Acne Scar Treatment: Icepick vs Boxcar vs Rolling Scars",
  excerpt: "Understand acne scar morphology and why focal procedures, subcision or resurfacing may be selected instead of needling alone.",
  topic: "Microneedling",
  image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1600&q=82",
  imageAlt: "Close-up healthy facial skin representing an individual acne-scar treatment plan",
  readMinutes: 4,
  date: publishDate,
  category: "Microneedling",
  author: authorName,
  authorCredentials: credentials,
      primaryKeyword: "microneedling for ice pick boxcar rolling scars",
    directAnswer: "Atrophic acne scars differ in architecture: icepick scars are narrow and deep, boxcar scars have defined edges, and rolling scars may be tethered beneath the skin. Microneedling may improve selected scars, but focal techniques, subcision or other resurfacing modalities can be more appropriate depending on morphology and pigment risk.",
    decisionRows: [
  {
    "concern": "Icepick",
    "typicalPlan": "Assess focal techniques",
    "clinicalNote": "Needling alone may be limited"
  },
  {
    "concern": "Boxcar",
    "typicalPlan": "Assess depth and resurfacing",
    "clinicalNote": "Deep scars may need targeted treatment"
  },
  {
    "concern": "Rolling",
    "typicalPlan": "Assess tethering",
    "clinicalNote": "Consider subcision if indicated"
  }
],
    clinicalWarning: "Seek prompt medical assessment for increasing pain, spreading redness or warmth, pus, blisters or fever; breathing difficulty or rapidly progressive facial swelling requires emergency care.",
    keyTakeaways: [
  "Icepick: Assess focal techniques. Needling alone may be limited.",
  "Boxcar: Assess depth and resurfacing. Deep scars may need targeted treatment.",
  "Rolling: Assess tethering. Consider subcision if indicated."
],
    faqs: [
  {
    "question": "Does every rolling scar require subcision?",
    "answer": "No. Subcision is considered when clinically significant tethering is present."
  },
  {
    "question": "Is RF microneedling better than conventional needling for boxcar scars?",
    "answer": "Evidence and device settings vary; scar depth, pigment risk and treatment goals guide selection."
  },
  {
    "question": "Can deep atrophic scars be removed with needling alone?",
    "answer": "Complete removal is unlikely; deep scars often require targeted or combined treatment."
  },
  {
    "question": "How can I distinguish an icepick scar from an enlarged pore?",
    "answer": "Clinical examination assesses depth, shape and distribution; photographs alone may not establish the diagnosis."
  }
],
    sections: [
  {
    "id": "clinical-1",
    "title": "Identify scar morphology",
    "paragraphs": [
      "Icepick scars are narrow and deep; boxcar scars have sharply defined edges and variable depth; rolling scars create broader undulations. Mixed patterns are common. Flat pigment marks are not atrophic scars."
    ]
  },
  {
    "id": "clinical-2",
    "title": "Select the modality",
    "paragraphs": [
      "Deep icepick scars may require focal approaches such as clinician-performed TCA CROSS or punch techniques. Tethered rolling scars may benefit from subcision; shallow boxcar scars may respond to resurfacing or needling."
    ]
  },
  {
    "id": "clinical-3",
    "title": "Conventional versus RF needling",
    "paragraphs": [
      "RF adds thermal energy and may be considered for selected scars, but introduces distinct risks. Neither method is automatically superior. Review [melanin-rich skin safety](/articles/is-microneedling-safe-for-dark-skin)."
    ]
  },
  {
    "id": "clinical-4",
    "title": "Sequencing and reassessment",
    "paragraphs": [
      "Treat active acne before scar procedures. Assess morphology and pigment risk before planning combinations; see [session planning](/articles/microneedling-for-acne-scars-how-many-sessions) and [medical contraindications](/articles/who-should-not-have-microneedling)."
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
    references: scarReferences,
};

export default article;
