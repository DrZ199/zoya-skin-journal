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

export const articles: Article[] = [];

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
