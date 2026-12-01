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
  title: "Bridal Skin Timeline: When to Book Your Final Microneedling Session Before the Big Day",
  excerpt:
    "Planning microneedling before your wedding? See the month-by-month timeline, what to consider if you have active acne, and how to leave time for your skin to heal before the ceremony.",
  topic: "Bridal Skincare",
  image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=82",
  imageAlt: "Bride in soft natural light preparing for a wedding skincare timeline",
  readMinutes: 7,
  date: publishDate,
  category: "Bridal Skincare",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: publishDate,
  sections: [
    {
      id: "direct-answer",
      title: "How far ahead should you plan?",
      paragraphs: [
        "If you are considering microneedling for acne scars, book a consultation several months before the wedding if possible. Treatment may require three to six sessions spaced four to six weeks apart, and the skin can take three to six months to show the full collagen-remodeling change. If your wedding or makeup trial is close, be cautious about starting your first procedure — temporary redness, dryness, and swelling may last several days, and some people develop longer-lasting changes in skin tone.",
      ],
    },
    {
      id: "work-back-from-events",
      title: "Work back from your first event",
      paragraphs: [
        "Write down the dates for your makeup trial, photos, mehndi, and any other wedding events. The earliest date matters if it involves full makeup, prolonged sun exposure, or travel. Bring that schedule to your assessment. Ask what to do if your skin is still peeling or feels sore when an event approaches.",
        "Several months out: identify your main concern and discuss whether a series fits your calendar. Several weeks out: review how your skin healed after past procedures and avoid rushing a first session. A week or less: keep to familiar skincare and discuss active problems with your clinician. After the wedding: revisit scar treatment if there was too little time to assess and heal.",
      ],
    },
    {
      id: "what-to-improve",
      title: "Decide what you want to improve",
      paragraphs: [
        "For pitted acne scars, microneedling may soften the look of some depressed scars over time. Ask how the clinician identifies your scar type and what change is realistic before the wedding. For deep or tethered scars, there may be other options to discuss such as subcision.",
        "For active painful acne, discuss treating the breakout first. Deep, painful, or pus-filled spots are a reason to delay microneedling. A new acne treatment also deserves a timeline, since some treatments are irritating at first or need weeks to show improvement.",
        "For uneven color, brown marks left after pimples and patches caused by melasma may need different care. Seek a diagnosis and explain whether past procedures left darker marks. If redness or discoloration would be especially difficult during your wedding week, that weighs against starting a new procedure late.",
      ],
    },
    {
      id: "recovery-and-makeup",
      title: "Leave room for recovery and makeup",
      paragraphs: [
        "The AAD advises waiting at least 24 hours before applying makeup after microneedling. Your clinician may advise longer based on the treatment and how the skin looks. Tell your makeup artist about the timing. If the treated skin is still raw, increasingly painful, or irritated, speak to the treating clinician before putting products on it.",
        "Follow your individual aftercare instructions for cleansing, moisturizing, sun exposure, and restarting exfoliants or retinoids. When sun protection products can be restarted, choose one you already tolerate. If you are outdoors for an event, factor in shade and other physical sun protection.",
      ],
    },
    {
      id: "when-to-postpone",
      title: "When to postpone",
      paragraphs: [
        "Bring up any recent infection or rash, a tendency to form keloids, difficulties with wound healing, or recent acne medication. Discuss immune conditions and other medicines as part of the assessment. Avoid relying on a salon calendar or someone else's healing photos to predict your recovery. Ask the treating clinic how to reach them if you develop worsening swelling, signs of infection, or persistent pigment changes.",
      ],
    },
    {
      id: "travel-and-outdoor",
      title: "Plan for travel and outdoor events",
      paragraphs: [
        "Write down when you are travelling and how much time you expect to spend outdoors. If your wedding schedule includes daytime photos or several events outside, ask how to protect healing skin and whether those plans affect your appointment. If you will leave town after treatment, check how to reach the clinician and what to do if you notice pain, swelling, or pigment changes on the trip.",
      ],
    },
    {
      id: "postpone-plan",
      title: "Make a plan if you postpone treatment",
      paragraphs: [
        "You can still prepare for the wedding if there is little time for a procedure. Keep a simple routine with products you know your skin tolerates and give your makeup artist a chance to test the makeup ahead of the event. If the main issue is a deep breakout, contact a clinician about acne care. If texture is the main concern, ask about taking baseline photos and booking a scar assessment after the wedding.",
      ],
    },
    {
      id: "faqs",
      title: "Frequently asked questions",
      paragraphs: [
        "Can I plan around my mehndi and other wedding events? Use the earliest event that involves makeup, travel, or sun exposure. Include rehearsals and photos as well as the ceremony so the clinician can see how much time you actually have to recover.",
        "Can I get microneedling a few days before the wedding if I want a glow? A first session close to the event gives you little room for a longer reaction. For a short deadline, stick with skincare and makeup that have already worked for you.",
        "How should I plan a makeup trial? Put it in the schedule you take to the clinician. Leave room for recovery, and check with the clinician if your skin is still sore or visibly irritated before the trial.",
        "Can I combine microneedling with a peel? Your clinician should decide whether each treatment fits the concern and whether the skin has recovered. Avoid stacking new procedures simply to fit them before the wedding.",
      ],
    },
  ],
  references: weddingReferences,
};

export default article;
