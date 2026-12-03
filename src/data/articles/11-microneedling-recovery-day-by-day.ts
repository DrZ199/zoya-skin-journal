import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  sharedReferences,
} from "@/data/article-shared";

const article: Article = {
  slug: "microneedling-recovery-day-by-day",
  title: "Microneedling Healing Stages: Day-by-Day Visual Recovery Guide",
  excerpt: "Recognise expected redness, swelling and flaking after needling, and distinguish normal recovery from symptoms requiring assessment.",
  topic: "Microneedling",
  image: "/images/journal/microneedling-recovery-day-by-day-clinical.svg",
  imageAlt: "Illustrative skin surface stages from early redness and swelling to flaking and settling, not actual patient photographs",
  figures: [{"src":"/images/journal/visual-day-by-day-skin-sensations.svg","alt":"Illustrative first-week symptom progression and warning signs requiring medical assessment.","caption":"Figure 11. Illustrative first-week symptom progression and warning signs requiring medical assessment.","placementSectionId":"clinical-3","width":1200,"height":700}],
  readMinutes: 4,
  date: publishDate,
  category: "Microneedling",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: "December 3, 2026",
      primaryKeyword: "microneedling recovery stages day by day",
    directAnswer: "After microneedling, temporary redness, warmth, swelling and tightness may occur during the first few days, followed by mild dryness or flaking. Symptoms should generally improve rather than intensify. Recovery varies with treatment intensity and phototype; spreading redness, increasing pain, discharge or fever requires prompt medical assessment.",
    decisionRows: [
  {
    "concern": "Day one",
    "typicalPlan": "Observe warmth and swelling",
    "clinicalNote": "Should trend toward improvement"
  },
  {
    "concern": "Days two to three",
    "typicalPlan": "Monitor dryness or flakes",
    "clinicalNote": "Do not pick"
  },
  {
    "concern": "Worsening symptoms",
    "typicalPlan": "Contact clinician promptly",
    "clinicalNote": "Fever or spreading infection needs urgent care"
  }
],
    clinicalWarning: "Seek prompt medical assessment for increasing pain, spreading redness or warmth, pus, blisters or fever; breathing difficulty or rapidly progressive facial swelling requires emergency care.",
    keyTakeaways: [
  "Day one: Observe warmth and swelling. Should trend toward improvement.",
  "Days two to three: Monitor dryness or flakes. Do not pick.",
  "Worsening symptoms: Contact clinician promptly. Fever or spreading infection needs urgent care."
],
    faqs: [
  {
    "question": "Should I remove flaking skin?",
    "answer": "No. Let flakes detach naturally and use approved gentle care to minimise irritation."
  },
  {
    "question": "When can I restart mineral sunscreen?",
    "answer": "When your clinician permits application to the treated skin; use shade and physical protection until then."
  },
  {
    "question": "When can I return to the gym?",
    "answer": "Wait until the clinic approves and heat, sweat and friction no longer aggravate healing; intensity and recovery determine timing."
  },
  {
    "question": "How do I distinguish infection from normal redness?",
    "answer": "Increasing pain, spreading warmth, pus or fever suggest a complication and require prompt assessment."
  }
],
    sections: [
  {
    "id": "clinical-1",
    "title": "Day one",
    "paragraphs": [
      "Warmth, redness or darker discoloration and mild swelling may occur. Redness can be less visible in deeper phototypes; assess tenderness and heat as well."
    ]
  },
  {
    "id": "clinical-2",
    "title": "Days two and three",
    "paragraphs": [
      "Tightness, dryness and mild flaking can develop. Do not pull flakes. Worsening pain, spreading warmth, pus or fever are not expected recovery."
    ]
  },
  {
    "id": "clinical-3",
    "title": "Days four to seven",
    "paragraphs": [
      "Many people notice gradual settling; some recover more slowly. Makeup should wait at least 24 hours and until skin is suitable. Follow the [aftercare protocol](/articles/microneedling-aftercare-first-7-days)."
    ]
  },
  {
    "id": "clinical-4",
    "title": "Monitoring and escalation",
    "paragraphs": [
      "Track daily changes under consistent lighting; illustrative stock imagery is not a patient healing sequence. Review [longer-term results](/articles/microneedling-before-and-after-week-by-week) and [pigment safety](/articles/is-microneedling-safe-for-dark-skin)."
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
