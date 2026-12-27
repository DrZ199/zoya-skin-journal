import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  sharedReferences,
} from "@/data/article-shared";

const peelsReferences = [
  "American Academy of Dermatology · Melasma treatment — https://www.aad.org/public/diseases/a-z/melasma-treatment",
  "American Academy of Dermatology · Chemical peels overview — https://www.aad.org/public/cosmetic/younger-looking/chemical-peels-overview",
  "Management of facial hyperpigmentation in skin of color — https://pmc.ncbi.nlm.nih.gov/articles/PMC9165630/",
  "FDA · Safety warning on unsupervised chemical peels — https://www.fda.gov/drugs/drug-safety-and-availability/fda-warns-against-purchasing-or-using-chemical-peel-skin-products-without-professional-supervision",
];

const article: Article = {
  slug: "chemical-peels-pigmentation-brown-skin",
  title: "Chemical Peels for Melanin-Rich Skin (Fitzpatrick III–VI)",
  excerpt:
    "Salicylic vs. glycolic vs. TCA safety on melanin-rich skin, pre-priming protocols to prevent PIH, and what to ask during a clinical peel consultation.",
  topic: "Chemical Peels",
    image: "/images/journal/chemical-peels-pigmentation-brown-skin.webp",
    imageAlt: "Clinical editorial image accompanying chemical peel guidance for pigmentation",
  figures: [{"src":"/images/journal/diagram-peel-depths.svg","alt":"Schematic peel-depth categories and increasing potential for complications; not a concentration or treatment prescription.","caption":"Figure 8. Schematic peel-depth categories and increasing potential for complications; not a concentration or treatment prescription.","placementSectionId":"peel-depth-and-acid-choice","width":1200,"height":700}],
  readMinutes: 8,
  date: publishDate,
  category: "Chemical Peels",
  author: authorName,
  seoTitle: "Chemical Peels for Melanin-Rich Skin (III–VI)",
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  reviewedDate: "December 3, 2026",
  primaryKeyword: "chemical peels for dark skin pigmentation",
  directAnswer: "Professionally selected superficial AHA or BHA peels may improve selected pigmentation concerns in Fitzpatrick III–VI skin. Medium and deep peels carry greater risks of burns, scarring and post-inflammatory hyperpigmentation. Diagnosis, acid concentration, exposure time, barrier health and sun protection determine suitability; no peel is universally safe.",
  decisionRows: [
  {
    "concern": "Superficial AHA/BHA",
    "typicalPlan": "Conservative clinician-selected course",
    "clinicalNote": "Acid, strength and exposure matter"
  },
  {
    "concern": "Medium-depth TCA",
    "typicalPlan": "Specialist assessment; generally not first-line in deeper phototypes",
    "clinicalNote": "Higher PIH and scarring risk"
  },
  {
    "concern": "Melasma-specific peel",
    "typicalPlan": "Adjunct to a broader pigment plan",
    "clinicalNote": "Recurrence and irritation remain possible"
  }
],
  clinicalWarning: "Seek prompt medical assessment for blistering, extensive crusting, worsening pain, discharge or unexpected darkening. Fever or rapidly spreading redness requires urgent care.",
  keyTakeaways: [
  "Diagnose pigment before choosing a peel.",
  "Superficial approaches generally carry less risk than deeper injury.",
  "Priming and aftercare should be tailored to tolerance."
],
  faqs: [
  {
    "question": "Is glycolic or salicylic acid better for pigmentation?",
    "answer": "Neither is universally better. Salicylic may suit acne-prone skin; glycolic can be useful for selected pigment concerns with careful depth control."
  },
  {
    "question": "Do I need a tyrosinase inhibitor before a peel?",
    "answer": "A clinician may recommend one for pigment-prone skin, but priming is individual and irritating products may need to be avoided."
  },
  {
    "question": "How long is superficial peel downtime?",
    "answer": "Mild dryness or flaking may last several days; depth and individual response determine recovery."
  },
  {
    "question": "Can a peel make dark marks worse?",
    "answer": "Yes. Excessive inflammation may cause PIH; seek assessment before adding more exfoliants."
  }
],
  sections: [
    { id: "clinical-consultation", title: "Clinical assessment", paragraphs: ["Explore the [treatment guide](/treatments/chemical-peels), read [physician credentials](/about), or arrange a [clinical consultation](/consultation)."] },
    {
      id: "what-caused-the-color",
      title: "Find out what is causing the color change",
      paragraphs: [
        "Pigment after acne and pigment from melasma can look similar, but the treatment plan depends on the diagnosis. Flat brown marks where pimples healed suggest post-acne PIH. Patches across both cheeks, forehead, or upper lip suggest melasma. Burning or darkening after a new product suggests contact irritation. A single new or changing spot needs clinical diagnosis before any cosmetic treatment.",
        "Continued inflammation can leave new marks even when older ones are fading. Melasma can also recur, so prevention and maintenance matter as much as the peel itself.",
      ],
    },
    {
      id: "peel-depth-and-acid-choice",
      title: "Why peel depth and acid choice matter for melanin-rich skin",
      paragraphs: [
        "A peel uses a chemical solution to remove skin cells at a controlled depth. Superficial peels act closer to the surface, while deeper peels carry greater risk of longer recovery and complications — especially PIH in Fitzpatrick III–VI skin. The acid name is only one detail; strength, time on the skin, and application technique all change the effect.",
        "For melanin-rich skin, mandelic acid and lactic acid are potential superficial peel options because they are larger molecules that penetrate slowly and evenly, reducing the risk of hotspot irritation. Salicylic acid is useful for acne-prone skin. Glycolic acid requires caution and lower strengths in melanin-rich skin. TCA (trichloroacetic acid) at medium depth carries significant PIH risk and is generally not first-line for Fitzpatrick IV–VI. Strong take-home acids can cause burns, infection, color change, and scarring — the FDA advises against using high-strength chemical peel products without professional supervision.",
      ],
    },
    {
      id: "pre-priming-protocol",
      title: "Pre-treatment preparation to reduce PIH risk",
      paragraphs: [
        "A clinician may recommend several weeks of preparation, including a tolerated pigment-directed agent when indicated, broad-spectrum sun protection and gentle barrier care. Priming is not mandatory for every patient and does not eliminate PIH risk.",
        "Stop retinoids, exfoliating acids (AHAs, BHAs), and any bleaching or irritating active ingredients five to seven days before the peel. Do not wax, thread, or use scrubs on the treatment area for at least one week before. Share any use of retinoids, exfoliants, or acne medicines with the clinician, and mention if you are pregnant or breastfeeding so they can adjust the whole plan.",
      ],
    },
    {
      id: "during-recovery",
      title: "What to expect during recovery",
      paragraphs: [
        "Depending on the peel depth, you may experience dryness, redness, or flaking for two to seven days. Avoid picking peeling skin — this is a leading cause of PIH and scarring in melanin-rich skin. Follow the clinic's written guidance about washing, moisturizing, and restarting active products.",
        "Ask whether a tinted sunscreen with iron oxides may be useful if you have melasma — visible light, not just UV, triggers melanocytes in melanin-rich skin. Call the treating clinic promptly if you develop increasing pain, blisters, spreading redness, discharge, or unexpected darkening.",
      ],
    },
    {
      id: "what-to-expect-over-time",
      title: "What you can expect over time",
      paragraphs: [
        "A peel may lighten some marks gradually, but results depend on the type and depth of the pigment and whether the trigger is controlled. For melasma, the AAD includes peels among procedures a dermatologist may add to a treatment plan, but they are not a standalone cure. Book a review appointment to assess the response before paying for more sessions.",
        "If you have a wedding or photos planned, leave time to recover and avoid squeezing in an unfamiliar peel close to the event. A minimum of four to six weeks between a peel and a major event is prudent.",
      ],
    },
    {
      id: "when-to-call-your-doctor",
      title: "When to call your doctor",
      paragraphs: [
        "Contact the treating clinic immediately if you experience: increasing pain rather than gradual improvement; spreading redness beyond the treated area; blisters, open skin, or discharge; unexpected darkening that appears within days of the peel; signs of infection including pus or fever; or a cold sore outbreak in the treatment area. If you have a history of cold sores, ask the clinician about preventive antiviral medication before the peel.",
        "If pigmentation gets darker after a peel, contact the clinician and explain when the change appeared. Take a photograph in natural light. Do not add exfoliants or lightening products without clinical guidance — they can worsen the reaction.",
      ],
    },
    {
      id: "related-chemical-peel-guides",
      title: "Related chemical peel guides",
      paragraphs: [
        "Compare [chemical peel depths, acids and safety](/articles/chemical-peels-depths-acids-guide) for different skin phototypes.",
        "Explore [pre-peel preparation](/articles/pre-peel-priming-tyrosinase-inhibitors-protocol) and learn where [chemical peels fit into melasma care](/articles/chemical-peels-for-melasma-pigment-protocol).",
      ],
    },
  ],
  references: peelsReferences,
};

export default article;
