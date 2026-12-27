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
      id: "peel-depth-ladder",
      title: "The peel depth ladder: matching acid strength to melanin-rich skin",
      paragraphs: [
        "Peel depth is determined by how far an acid penetrates, which is a function of molecular weight, concentration, pH and how long it stays on the skin. In darker phototypes the aim is to stay shallow enough to avoid melanocyte injury while repeating often enough to produce real change.",
        "| Depth | Typical agents | Recovery | Suitability in Fitzpatrick III–VI |\n| :--- | :--- | :--- | :--- |\n| Very superficial | Mandelic 20–40%, lactic 20–30%, low-strength glycolic | 0–1 day of tightness | First choice; large molecule, slow penetration |\n| Superficial | Glycolic 30–50%, modified Jessner, salicylic 20–30% | 1–3 days light flaking | Suitable with priming and clinician experience |\n| Medium | TCA 15–25%, combined agents | 5–10 days peeling | Selected cases only, with strict priming |\n| Deep | TCA 30%+, phenol-based | 10–14+ days, real scarring risk | Rarely indicated; high hypopigmentation risk in darker skin |",
        "The practical message from the ladder is that **depth is not a measure of value**. Three superficial mandelic peels spaced two to three weeks apart often produce more even pigment fall-out with a fraction of the risk of a single medium-depth TCA in Fitzpatrick V–VI skin.",
        "Patients are frequently offered a stronger chemical peel for one reason — visible peeling feels like progress. In melanin-rich skin the opposite is often true: quiet, repeated, low-depth work gives the most predictable result.",
      ],
    },
    {
      id: "aftercare-first-week",
      title: "The first week after a peel: what to do, what to leave alone",
      paragraphs: [
        "Most complications that follow a peel come from aftercare decisions made in the first 72 hours rather than from the peel itself.",
        "**Day 1.** Leave the skin alone. Gentle lukewarm or cool water, pat dry, apply a bland ceramide or petrolatum-based balm. Avoid cleansers with fragrance, foaming agents or exfoliating beads, and avoid hot showers, saunas and gym sessions that raise skin temperature.",
        "**Days 2–4.** Light flaking usually begins around the nose, chin and mouth. Do not rub, pick or use a flannel or cleansing brush. Keep applying moisturiser frequently so that loosened skin sheds on its own. Make-up is best avoided until the surface is intact; if it is needed, a mineral powder applied lightly is safer than a heavy liquid foundation.",
        "**Days 5–7.** Peeling finishes in most superficial peels. Sunscreen becomes even more important once fresh skin is exposed — mineral SPF 50+ with iron oxides, reapplied during the day. Resist the urge to restart retinoids, vitamin C or acids early; a week of patience avoids a month of post-inflammatory hyperpigmentation.",
        "**Red flags that should prompt a call.** Pustules, honey-coloured crusts, spreading redness, heat, increasing pain, blistering, or a pale patch rather than darkening. Any of these needs review before the next scheduled session is even discussed.",
      ],
    },
    {
      id: "when-peels-are-not-the-answer",
      title: "When a peel is not the right answer: alternatives worth discussing first",
      paragraphs: [
        "Chemical peels are one option among many, and for some presentations they are the wrong first step. Knowing the alternatives makes the consultation more useful.",
        "**Active, inflamed acne.** Peels can worsen pustular acne and increase inflammation-driven pigmentation. A retinoid-led or benzoyl-peroxide-based plan, or a course of oral treatment where indicated, controls inflammation first; superficial salicylic peels are usually reserved for the comedonal phase.",
        "**Pregnancy and breastfeeding.** Elective chemical peels are generally deferred. Azelaic acid and gentle photoprotection are the usual topical approach in this period, with clinician guidance.",
        "**Barrier that stings to water.** No peel should be applied to a compromised barrier. Two to four weeks of barrier repair — ceramides, bland emollient, no actives — comes first, and the peel may end up being unnecessary once the barrier settles.",
        "**Dermal melasma.** Pigment held deep in the dermis responds poorly to superficial peels and can rebound after heat. Topical tranexamic acid, oral tranexamic acid under supervision, and cautious low-fluence laser work in experienced hands are the usual considerations.",
        "**Textural scarring.** Atrophic scars need collagen induction — microneedling, radiofrequency microneedling, subcision or fractional lasers — rather than repeated superficial peeling. A peel can improve post-acne pigment but will not fill a depressed scar.",
        "**Keloid-prone skin.** Deep insults to the dermis carry a risk of hypertrophic scarring on the jawline, chest and shoulders. Superficial peels are safe; medium-depth work on those sites warrants caution.",
        "A useful question to ask yourself before booking: what exactly am I trying to change, and is a peel the mechanism that changes it? If the answer is pigmentation, texture, or tone in intact skin — a staged superficial peel series is a reasonable choice. If the answer is active acne, scarring or a damaged barrier, another tool will serve you better.",
      ],
    },
    {
      id: "questions-before-your-peel",
      title: "Questions to ask before booking a peel on melanin-rich skin",
      paragraphs: [
        "A good peel consultation is a conversation about risk as much as result. These questions tend to reveal whether the clinic is tailoring treatment to your skin.",
        "1. Which acid and what concentration are you proposing for my phototype, and why that one?\n2. Will I need to prime first, and for how long before the appointment?\n3. Who is performing the peel, and what is their experience with Fitzpatrick IV–VI?\n4. What does a normal recovery look like on my skin, day by day?\n5. What is your plan if I develop post-inflammatory hyperpigmentation or a pale patch?\n6. How soon can I have another peel, and how many sessions do you expect in total?\n7. What is the total cost including priming products and review appointments?",
        "If any answer is vague, or if the clinic proposes a strong peel as a first treatment without priming, consider a second opinion. The right plan for this skin type is usually slower and more conservative than the marketing suggests, and the clinicians who say so are the ones worth returning to.",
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
