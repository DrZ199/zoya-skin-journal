import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  microneedlingTopic,
  sharedReferences,
} from "@/data/article-shared";

const article: Article = {
    slug: "microneedling-aftercare-first-7-days",
    title: "Microneedling Aftercare Protocol: What to Do (and Avoid) Days 1–7",
    excerpt: "A first-week barrier-care protocol covering hygiene, cleansing, sun protection and when to restart active ingredients.",
    topic: microneedlingTopic,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1600&q=82",
    imageAlt: "Gentle skincare products for the first week of microneedling aftercare",
    readMinutes: 4,
    date: publishDate,
    category: microneedlingTopic,
    author: authorName,
    authorCredentials: credentials,
        primaryKeyword: "microneedling aftercare instructions",
    directAnswer: "After microneedling, protect the disrupted skin barrier with clinician-approved gentle care, clean hands and avoidance of irritating products. Resume sunscreen, makeup and active ingredients according to healing and the treating clinician’s instructions. Avoid retinoids, exfoliating acids and acidic vitamin C while skin remains irritated or compromised.",
    decisionRows: [
  {
    "concern": "Raw or irritated skin",
    "typicalPlan": "Clinician-approved bland care",
    "clinicalNote": "Avoid active ingredients"
  },
  {
    "concern": "Sun exposure",
    "typicalPlan": "Shade and approved SPF",
    "clinicalNote": "Restart when appropriate"
  },
  {
    "concern": "Settled barrier",
    "typicalPlan": "Gradual reintroduction",
    "clinicalNote": "Stop if irritation recurs"
  }
],
    clinicalWarning: "Seek prompt medical assessment for increasing pain, spreading redness or warmth, pus, blisters or fever; breathing difficulty or rapidly progressive facial swelling requires emergency care.",
    keyTakeaways: [
  "Raw or irritated skin: Clinician-approved bland care. Avoid active ingredients.",
  "Sun exposure: Shade and approved SPF. Restart when appropriate.",
  "Settled barrier: Gradual reintroduction. Stop if irritation recurs."
],
    faqs: [
  {
    "question": "When can I apply vitamin C again?",
    "answer": "Wait until the barrier has recovered and your clinician approves; acidic formulations may sting even after several days."
  },
  {
    "question": "Is hyaluronic acid safe immediately after needling?",
    "answer": "Only a product specifically approved for that stage by the clinician; ordinary cosmetic serums are not necessarily sterile or suitable for disrupted skin."
  },
  {
    "question": "How should I sleep after treatment?",
    "answer": "Use a clean pillowcase and minimise friction or pressure on treated skin; elevate your head if swelling makes that comfortable."
  },
  {
    "question": "Can I use an exfoliating cleanser on day seven?",
    "answer": "Only if the skin is fully settled and your clinician agrees; a calendar date alone does not establish recovery."
  }
],
    sections: [
  {
    "id": "clinical-1",
    "title": "Treatment day and hygiene",
    "paragraphs": [
      "Follow the clinic’s instructions on when to cleanse. Avoid touching the area, unapproved serums, shared towels and makeup. Use only products explicitly approved for recently treated skin."
    ]
  },
  {
    "id": "clinical-2",
    "title": "Days one to three",
    "paragraphs": [
      "When permitted, cleanse gently and use a bland fragrance-free moisturiser. Avoid scrubs, retinoids, AHA/BHA, acidic vitamin C and fragranced products. Use shade and a hat until sunscreen is appropriate."
    ]
  },
  {
    "id": "clinical-3",
    "title": "Days four to seven",
    "paragraphs": [
      "Restart products individually only when skin has recovered and the clinician agrees. Avoid picking flakes. See [daily recovery symptoms](/articles/microneedling-recovery-day-by-day) and [pigment risk](/articles/is-microneedling-safe-for-dark-skin)."
    ]
  },
  {
    "id": "clinical-4",
    "title": "When to change the plan",
    "paragraphs": [
      "Persistent burning, worsening swelling or discharge are not reasons to add more skincare. Contact the clinic and review [medical contraindications](/articles/who-should-not-have-microneedling)."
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
