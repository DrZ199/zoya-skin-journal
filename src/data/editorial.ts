import barrierImage from "@/assets/barrier-story.png";
import nutritionImage from "@/assets/nutrition-story.png";
import sunCareImage from "@/assets/sun-care-story.png";
import journalHeroImage from "@/assets/skincare-journal-hero.png";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  image: string;
  readMinutes: number;
  date: string;
  category: string;
  sections: { id: string; title: string; paragraphs: string[]; quote?: string }[];
  references: string[];
  author?: string;
  authorCredentials?: string;
  reviewedDate?: string;
};

export const credentials =
  "MBBS, RMP · UK-certified Aesthetic Physician & Laser Specialist · Certified Holistic Nutrition (LUMS)";
export const instagramUrl = "https://www.instagram.com/drzoyaaesthtics/";

export const articles: Article[] = [
  {
    slug: "skin-barrier-reset",
    title: "The skin barrier, beautifully understood",
    excerpt:
      "A calmer complexion begins with a stronger barrier. Here’s how to recognise when yours needs a little less, not more.",
    topic: "Barrier health",
    image: barrierImage,
    readMinutes: 7,
    date: "November 18, 2026",
    category: "Skin health",
    sections: [
      {
        id: "barrier-basics",
        title: "A quiet, essential function",
        paragraphs: [
          "The outermost layer of the skin is a thoughtful, living boundary. It helps limit water loss while keeping everyday irritants at a distance. When this balance is disrupted, skin may feel tight, look flushed or become unusually reactive.",
          "A barrier-aware routine is less about adding more steps and more about noticing what your skin is telling you. Gentle cleansing, a well-formulated moisturiser and consistent sun protection are a considered place to begin.",
        ],
      },
      {
        id: "signs",
        title: "When skin asks for a reset",
        paragraphs: [
          "Stinging with familiar products, persistent dryness and sensitivity can have many causes. They are not a diagnosis on their own. Pause newly introduced actives and consider a clinician’s assessment if symptoms are persistent, painful or worsening.",
        ],
        quote:
          "Healthy skin is not a finish line. It is a relationship with your skin, practised gently.",
      },
      {
        id: "care",
        title: "A gentler approach",
        paragraphs: [
          "Choose a mild, fragrance-free cleanser and avoid scrubbing or layering several exfoliants. Introduce one new product at a time, with a little space between changes, so you can understand how your skin responds.",
          "Individual needs differ. Seek professional advice before changing a prescribed treatment or if you have a diagnosed skin condition.",
        ],
      },
    ],
    references: [
      "Draelos ZD. The science behind skin care: Moisturizers. Journal of Cosmetic Dermatology. 2018;17(2):138–144.",
      "Lodén M. Role of topical emollients and moisturizers in the treatment of dry skin barrier disorders. American Journal of Clinical Dermatology. 2003;4(11):771–788.",
      "Proksch E, Brandner JM, Jensen JM. The skin: an indispensable barrier. Experimental Dermatology. 2008;17(12):1063–1072.",
    ],
  },
  {
    slug: "nutrition-and-radiance",
    title: "Nourishment, skin and the long view",
    excerpt:
      "A thoughtful look at the relationship between everyday nourishment and skin health, without the quick fixes.",
    topic: "Holistic nutrition",
    image: nutritionImage,
    readMinutes: 6,
    date: "November 12, 2026",
    category: "Nutrition",
    sections: [
      {
        id: "whole-picture",
        title: "The whole picture",
        paragraphs: [
          "Skin health is influenced by a wide range of factors, including genetics, environment, sleep, stress and nutrition. No single food or supplement can promise a particular complexion, and restrictive claims deserve a healthy dose of scepticism.",
          "A varied, balanced approach to eating supports general wellbeing. If you suspect a food is affecting your skin, a qualified clinician can help you explore the pattern without unnecessary restriction.",
        ],
      },
      {
        id: "evidence",
        title: "What the evidence can tell us",
        paragraphs: [
          "Research into diet and skin continues to evolve. Associations are not guarantees, and individual responses vary. Evidence-based care makes room for nuance rather than a one-size-fits-all list of ingredients to avoid.",
        ],
        quote: "Wellbeing is built in the everyday, not found in a single ingredient.",
      },
      {
        id: "practical",
        title: "Small, sustainable habits",
        paragraphs: [
          "Regular meals, hydration to thirst and a varied diet can support overall health. Supplements are not a substitute for medical assessment; ask a healthcare professional before starting one, especially if you take medication or are pregnant.",
        ],
      },
    ],
    references: [
      "Deng Y, et al. Diet and dermatology: the role of dietary interventions in skin disease. Journal of Clinical and Aesthetic Dermatology. 2018;11(7):34–39.",
      "Bowe WP, Joshi SS, Shalita AR. Diet and acne. Journal of the American Academy of Dermatology. 2010;63(1):124–141.",
      "National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. NICE guideline CG32.",
    ],
  },
  {
    slug: "everyday-sun-care",
    title: "A more considered guide to daily sun care",
    excerpt:
      "Practical, evidence-led sun protection for real life: consistent, comfortable and never complicated.",
    topic: "Everyday care",
    image: sunCareImage,
    readMinutes: 5,
    date: "November 05, 2026",
    category: "Skin health",
    sections: [
      {
        id: "daily-habit",
        title: "Make protection a habit",
        paragraphs: [
          "Sun protection is one of the most meaningful everyday steps for reducing ultraviolet exposure. A broad-spectrum sunscreen, shade and protective clothing work together; sunscreen is not a reason to extend time in strong sun.",
          "Choose a formula you are comfortable applying generously. For extended outdoor time, follow the product directions and reapply as directed, particularly after swimming, sweating or towelling.",
        ],
      },
      {
        id: "choosing",
        title: "Finding a formula that fits",
        paragraphs: [
          "Skin feel and personal preference matter because a comfortable sunscreen is one you are more likely to use consistently. If you have a skin condition or a history of reactions, ask a clinician for individual guidance.",
        ],
        quote: "The best sun-care ritual is the one you can return to, day after day.",
      },
      {
        id: "beyond",
        title: "Beyond the bottle",
        paragraphs: [
          "Seek shade during the strongest sun, wear protective clothing and a wide-brimmed hat, and protect the delicate skin around the eyes. Check your skin regularly and consult a healthcare professional about a new or changing lesion.",
        ],
      },
    ],
    references: [
      "World Health Organization. Ultraviolet radiation and the INTERSUN Programme. WHO; 2022.",
      "American Academy of Dermatology. Sunscreen FAQs. AAD public guidance.",
      "Green AC, et al. Reduced melanoma after regular sunscreen use: randomized trial follow-up. Journal of Clinical Oncology. 2011;29(3):257–263.",
    ],
  },
  {
    slug: "laser-treatment-questions",
    title: "Before a laser treatment: questions worth asking",
    excerpt:
      "A considered consultation starts with the right questions about suitability, downtime and realistic outcomes.",
    topic: "Laser guides",
    image: journalHeroImage,
    readMinutes: 8,
    date: "October 26, 2026",
    category: "Aesthetic medicine",
    sections: [
      {
        id: "suitability",
        title: "Start with suitability",
        paragraphs: [
          "Laser and light-based procedures are not one-size-fits-all. Device, settings, skin type, medical history and treatment goals all matter. A qualified practitioner should discuss risks and alternatives before recommending a procedure.",
          "Ask who will perform the treatment, what training they have, and whether the equipment and settings are appropriate for your skin and concern.",
        ],
      },
      {
        id: "expectations",
        title: "Understand the plan",
        paragraphs: [
          "Ask what results are realistic, how many sessions may be considered, what recovery can involve and when you should seek follow-up. There is no universal setting or outcome that is right for every person.",
        ],
        quote: "Good aesthetic care begins with a conversation, not a device.",
      },
      {
        id: "aftercare",
        title: "Aftercare matters",
        paragraphs: [
          "Follow the clinician’s aftercare instructions and ask how to manage expected redness or sensitivity. If pain, blistering or unexpected symptoms develop, contact the treating clinician promptly.",
        ],
      },
    ],
    references: [
      "Wat H, et al. Laser treatment of skin of colour: a review of the literature and recommendations for treatment. Lasers in Medical Science. 2019;34:1311–1320.",
      "American Academy of Dermatology. Cosmetic treatments: laser hair removal and resurfacing patient guidance.",
      "British Association of Dermatologists. Patient information: laser treatments.",
    ],
  },
];

export const conditions = [
  {
    name: "Acne",
    letter: "A",
    description:
      "A common, treatable skin condition with several possible presentations and care pathways.",
    topic: "Inflammatory",
  },
  {
    name: "Barrier dysfunction",
    letter: "B",
    description:
      "When the skin’s protective function is unsettled, dryness and sensitivity may follow.",
    topic: "Skin health",
  },
  {
    name: "Melasma",
    letter: "M",
    description:
      "A pigmentary condition that can be influenced by hormones, light and individual factors.",
    topic: "Pigmentation",
  },
  {
    name: "Rosacea",
    letter: "R",
    description:
      "A long-term inflammatory skin condition that may involve persistent redness and sensitivity.",
    topic: "Inflammatory",
  },
];

export const treatments = [
  {
    name: "Chemical peels",
    description:
      "Clinician-selected exfoliating treatments, tailored to the skin and treatment goals.",
    detail:
      "Suitability, depth and recovery vary. A consultation should cover risks, alternatives and aftercare.",
  },
  {
    name: "Laser resurfacing",
    description:
      "A family of light-based procedures used for selected cosmetic and dermatological concerns.",
    detail:
      "Device choice and settings depend on skin type, concern and medical history. Individual assessment is essential.",
  },
  {
    name: "Microneedling",
    description:
      "A controlled procedure that uses fine needles to create micro-injuries in the skin.",
    detail:
      "Discuss expected outcomes, infection prevention, downtime and whether the procedure is appropriate for you.",
  },
];

export const medicalNotice =
  "This journal is for general educational purposes only. It is not a diagnosis or a substitute for individual medical advice. Please consult a qualified healthcare professional about your own skin or treatment.";
