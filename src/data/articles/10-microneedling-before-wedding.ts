import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
} from "@/data/article-shared";

const weddingReferences = [
  "American Academy of Dermatology · Microneedling — https://www.aad.org/public/cosmetic/scars-stretch-marks/microneedling-fade-scars",
  "FDA · Microneedling devices and safety — https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/microneedling-devices",
  "Safety profile for microneedling · Systematic review — https://pubmed.ncbi.nlm.nih.gov/34448760/",
  "American Academy of Dermatology · Acne clinical guideline — https://www.aad.org/member/clinical-quality/guidelines/acne",
];

const article: Article = {
  slug: "microneedling-before-wedding",
  title: "Bridal Skin Timeline: When to Book Microneedling Before Your Event",
  excerpt: "Plan an event-ready treatment calendar with six-month, three-month and final four-week milestones.",
  topic: "Bridal Skincare",
  image: "/images/journal/microneedling-before-wedding-clinical.svg",
  imageAlt: "Wedding calendar showing a consultation, recovery buffer and event date with wedding rings",
  figures: [{"src":"/images/journal/timeline-wedding-countdown.svg","alt":"Illustrative event preparation schedule with reassessment and recovery buffer, not a fixed treatment plan.","caption":"Figure 10. Illustrative event preparation schedule with reassessment and recovery buffer, not a fixed treatment plan.","placementSectionId":"clinical-1","width":1200,"height":700}],
  readMinutes: 4,
  date: publishDate,
  category: "Bridal Skincare",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: "December 3, 2026",
      primaryKeyword: "microneedling before wedding timeline",
    directAnswer: "Plan microneedling several months before a wedding or major event if scar or texture improvement is the goal. Allow time for assessment, a possible treatment series and unpredictable recovery. In the final four weeks, avoid initiating unfamiliar procedures when prolonged redness, flaking or pigment changes could compromise event-day comfort.",
    decisionRows: [
  {
    "concern": "Six months",
    "typicalPlan": "Assessment and staged plan",
    "clinicalNote": "Allow remodelling"
  },
  {
    "concern": "Three months",
    "typicalPlan": "Review response",
    "clinicalNote": "Avoid rushed combinations"
  },
  {
    "concern": "Final four weeks",
    "typicalPlan": "Conservative routine",
    "clinicalNote": "Defer unfamiliar procedures"
  }
],
    clinicalWarning: "Seek prompt medical assessment for increasing pain, spreading redness or warmth, pus, blisters or fever; breathing difficulty or rapidly progressive facial swelling requires emergency care.",
    keyTakeaways: [
  "Six months: Assessment and staged plan. Allow remodelling.",
  "Three months: Review response. Avoid rushed combinations.",
  "Final four weeks: Conservative routine. Defer unfamiliar procedures."
],
    faqs: [
  {
    "question": "What is the minimum buffer before wedding makeup?",
    "answer": "There is no guaranteed minimum for an event. Makeup should wait at least 24 hours after treatment and longer if skin is irritated; plan a substantially longer event buffer."
  },
  {
    "question": "What if I develop unexpected breakouts before the wedding?",
    "answer": "Do not assume purging is normal. Contact the clinician, especially for painful or spreading lesions, and avoid another procedure."
  },
  {
    "question": "Can I book my first session in the final week?",
    "answer": "It is prudent to defer an unfamiliar elective procedure when recovery could overlap the event."
  },
  {
    "question": "Should I schedule around the makeup trial or ceremony?",
    "answer": "Use the earliest important event, including trials, photos and travel, when planning the buffer."
  }
],
    sections: [
  {
    "id": "clinical-1",
    "title": "Six months before",
    "paragraphs": [
      "Arrange assessment and discuss whether a staged course fits the calendar. Include makeup trials, photography, travel and outdoor events. See [scar session planning](/articles/microneedling-for-acne-scars-how-many-sessions)."
    ]
  },
  {
    "id": "clinical-2",
    "title": "Three months before",
    "paragraphs": [
      "Review response and healing before further sessions. Avoid stacking procedures to meet a deadline. Consider whether active acne or pigment concerns need a different approach."
    ]
  },
  {
    "id": "clinical-3",
    "title": "Final four weeks",
    "paragraphs": [
      "A conservative buffer is prudent, particularly for first treatments or pigment-prone skin. There is no guaranteed safe interval; defer unfamiliar procedures when recovery would overlap important events."
    ]
  },
  {
    "id": "clinical-4",
    "title": "Event-week contingency",
    "paragraphs": [
      "Use familiar products and avoid last-minute exfoliation. Makeup should wait at least 24 hours and until the clinician confirms the skin is ready. See [aftercare](/articles/microneedling-aftercare-first-7-days) and [recovery stages](/articles/microneedling-recovery-day-by-day)."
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
    references: weddingReferences,
};

export default article;
