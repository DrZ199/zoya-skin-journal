import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  microneedlingTopic,
  sharedReferences,
} from "@/data/article-shared";

const article: Article = {
    slug: "who-should-not-have-microneedling",
    title: "Who Should Not Get Microneedling? (Medical Contraindications)",
    excerpt: "Learn when to defer microneedling and when medical assessment is required for medications, infection, scarring and healing risks.",
    topic: microneedlingTopic,
    image: "/images/journal/who-should-not-have-microneedling-clinical.svg",
    imageAlt: "Illustration of a clinical assessment checklist with active inflammation, infection and scarring risk symbols",
    readMinutes: 4,
    date: publishDate,
    category: microneedlingTopic,
    author: authorName,
    authorCredentials: credentials,
    reviewedDate: "December 3, 2026",
        primaryKeyword: "who should not get microneedling contraindications",
    directAnswer: "Microneedling should be deferred over active infection, inflamed acne, open wounds or uncontrolled inflammatory skin disease. A history of keloids, impaired healing, immunosuppression, anticoagulant use or recent isotretinoin requires individual medical assessment. Do not stop prescribed medication or proceed with treatment without appropriate clinical clearance.",
    decisionRows: [
  {
    "concern": "Active infection",
    "typicalPlan": "Defer",
    "clinicalNote": "Treat infection first"
  },
  {
    "concern": "Recent isotretinoin",
    "typicalPlan": "Medical review",
    "clinicalNote": "Check device labelling"
  },
  {
    "concern": "Keloid or bleeding risk",
    "typicalPlan": "Specialist assessment",
    "clinicalNote": "Do not self-adjust medication"
  }
],
    clinicalWarning: "Seek urgent care for severe allergic symptoms, breathing difficulty, rapidly spreading redness, fever or severe pain after a procedure.",
    keyTakeaways: [
  "Active infection: Defer. Treat infection first.",
  "Recent isotretinoin: Medical review. Check device labelling.",
  "Keloid or bleeding risk: Specialist assessment. Do not self-adjust medication."
],
    faqs: [
  {
    "question": "Should I wait six months or a year after Accutane?",
    "answer": "There is no universal one-year rule. Follow device labelling and individual advice from the prescriber and procedural clinician."
  },
  {
    "question": "Can I have microneedling with a cold sore?",
    "answer": "No, defer active herpes; a history of recurrent herpes may warrant clinician-directed preventive treatment."
  },
  {
    "question": "Can I stop blood thinners before my appointment?",
    "answer": "Do not stop prescribed anticoagulants independently. The prescriber must assess whether any change is safe."
  },
  {
    "question": "Can microneedling be performed over active cystic acne?",
    "answer": "Generally defer treatment over inflamed lesions and manage active acne first."
  }
],
    sections: [
  {
    "id": "clinical-1",
    "title": "Active skin disease",
    "paragraphs": [
      "Avoid needling over cystic or pustular acne, herpes lesions, infected skin, open wounds or active eczema and psoriasis. Treat the underlying condition first."
    ]
  },
  {
    "id": "clinical-2",
    "title": "Medication and isotretinoin",
    "paragraphs": [
      "Device labelling and procedure type matter. Some devices advise a six-month interval after isotretinoin; newer evidence challenges blanket delays for some procedures. Neither six months nor one year is universally applicable. Discuss with the prescriber and treating physician."
    ]
  },
  {
    "id": "clinical-3",
    "title": "Scarring and systemic risks",
    "paragraphs": [
      "Keloid tendency, impaired wound healing, poorly controlled diabetes, immunosuppression and bleeding disorders require assessment. Never discontinue anticoagulants without the prescribing clinician. Elective procedures during pregnancy are generally deferred."
    ]
  },
  {
    "id": "clinical-4",
    "title": "Before booking",
    "paragraphs": [
      "Disclose prior cold sores, recent procedures, allergies and medications. Review [pigmentation safety](/articles/is-microneedling-safe-for-dark-skin) and [aftercare](/articles/microneedling-aftercare-first-7-days)."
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
