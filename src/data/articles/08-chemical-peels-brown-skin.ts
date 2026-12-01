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
  title: "Chemical Peels for Brown & Olive Skin (Fitzpatrick III–VI)",
  excerpt:
    "Salicylic vs. glycolic vs. TCA safety on melanin-rich skin, pre-priming protocols to prevent PIH, and what to ask before booking a peel in Pakistan.",
  topic: "Chemical Peels",
  image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1600&q=82",
  imageAlt: "Aesthetic clinician preparing a skin treatment for chemical peel consultation",
  readMinutes: 8,
  date: publishDate,
  category: "Chemical Peels",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: publishDate,
  sections: [
    {
      id: "direct-answer",
      title: "Can a chemical peel help pigmentation on brown skin?",
      paragraphs: [
        "A professionally selected superficial chemical peel may help some people with excess pigment, including selected cases of acne-related dark marks or melasma. Brown skin can also develop darker marks after irritation — a reaction called post-inflammatory hyperpigmentation (PIH). A clinician should identify what caused the pigment and discuss sun protection and other treatment options before recommending a peel.",
      ],
    },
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
      title: "Why peel depth and acid choice matter for brown skin",
      paragraphs: [
        "A peel uses a chemical solution to remove skin cells at a controlled depth. Superficial peels act closer to the surface, while deeper peels carry greater risk of longer recovery and complications — especially PIH in Fitzpatrick III–VI skin. The acid name is only one detail; strength, time on the skin, and application technique all change the effect.",
        "For brown and olive skin, mandelic acid and lactic acid are generally the safest superficial peel options because they are larger molecules that penetrate slowly and evenly, reducing the risk of hotspot irritation. Salicylic acid is useful for acne-prone skin. Glycolic acid requires caution and lower strengths in melanin-rich skin. TCA (trichloroacetic acid) at medium depth carries significant PIH risk and is generally not first-line for Fitzpatrick IV–VI. Strong take-home acids can cause burns, infection, color change, and scarring — the FDA advises against using high-strength chemical peel products without professional supervision.",
      ],
    },
    {
      id: "pre-priming-protocol",
      title: "Pre-priming protocol to neutralize PIH risk",
      paragraphs: [
        "For brown skin, pre-priming is as important as the peel itself. Two to four weeks before a scheduled peel, the skin should be prepared with: a tyrosinase inhibitor (azelaic acid 10–15%, kojic acid, or prescription hydroquinone for short courses) to suppress melanocyte activity; daily mineral SPF 50+ with iron oxides to prevent UV and visible-light-driven pigmentation; and a gentle barrier-strengthening routine with ceramides and niacinamide.",
        "Stop retinoids, exfoliating acids (AHAs, BHAs), and any bleaching or irritating active ingredients five to seven days before the peel. Do not wax, thread, or use scrubs on the treatment area for at least one week before. Share any use of retinoids, exfoliants, or acne medicines with the clinician, and mention if you are pregnant or breastfeeding so they can adjust the whole plan.",
      ],
    },
    {
      id: "during-recovery",
      title: "What to expect during recovery",
      paragraphs: [
        "Depending on the peel depth, you may experience dryness, redness, or flaking for two to seven days. Avoid picking peeling skin — this is a leading cause of PIH and scarring in brown skin. Follow the clinic's written guidance about washing, moisturizing, and restarting active products.",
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
      id: "faqs",
      title: "Frequently asked questions",
      paragraphs: [
        "Can a stronger peel clear dark marks faster? A deeper peel can increase the risk of pigment changes and scarring, especially in brown skin. Treatment strength should follow the assessment and the goals your clinician thinks are attainable — not the desire for speed.",
        "Can sunscreen help when I am already getting a peel? Sun protection remains part of managing pigment. Your clinician can explain when to resume sunscreen after the procedure and how to reduce exposure during healing.",
        "Can a peel change my natural skin tone? The goal is to address uneven color caused by a specific condition. Healthy natural skin tone needs no treatment.",
        "Is laser toning the next step if a peel fails? Ask for a reassessment first. A different diagnosis or ongoing irritation could change the plan. Lasers have their own risks, particularly for melasma and pigment-prone skin.",
      ],
    },
  ],
  references: peelsReferences,
};

export default article;
