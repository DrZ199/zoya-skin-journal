import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
} from "@/data/article-shared";

const laserReferences = [
  "Snast et al. Paradoxical hypertrichosis after laser and light therapy: systematic review and meta-analysis — https://pubmed.ncbi.nlm.nih.gov/34057666/",
  "Long-pulsed Nd:YAG for pseudofolliculitis barbae in Fitzpatrick IV–VI — https://pubmed.ncbi.nlm.nih.gov/12140474/",
  "Clinical review of test spotting and delayed skin responses — https://pmc.ncbi.nlm.nih.gov/articles/PMC2884928/",
  "Overview of lasers in dermatology: optical penetration — https://doi.org/10.1117/12.375211",
  "Gan and Graber. Laser hair removal: a review — https://laserspots.de/wp-content/uploads/2021/09/Gan_Laser-hair-removal-A-review_2013.pdf",
  "American Academy of Dermatology · Laser hair removal FAQs — https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs",
  "Laser and light treatments for hair reduction in Fitzpatrick skin types IV–VI — https://pubmed.ncbi.nlm.nih.gov/28791605/",
  "Laser-assisted hair removal for darker skin types — https://pubmed.ncbi.nlm.nih.gov/15113285/",
  "American Academy of Dermatology · Preparing for laser hair removal — https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-preparation",
];

const article: Article = {
  slug: "laser-hair-removal-melanin-rich-skin-ndyag",
  title: "Nd:YAG vs Diode vs Alexandrite Laser (2026) — Physician Guide",
  excerpt: "Discover laser hair removal options for melanin-rich skin. A clinical comparison of Nd:YAG, Diode, and Alexandrite wavelengths by Dr. Zoya Arshad.",
  topic: "Laser Hair Reduction",
    image: "/images/journal/ndyag-diode-alexandrite-hero.webp",
    imageAlt: "AI-generated editorial illustration of an Nd:YAG laser handpiece and protective eyewear in a clinical setting",
    imageWidth: 1200,
    imageHeight: 630,
  figures: [{"src":"/images/journal/graph-laser-wavelength-absorption.svg","alt":"Qualitative wavelength comparison; Nd:YAG may reduce epidermal melanin absorption but burns and pigment changes remain possible.","caption":"Figure 9. Qualitative wavelength comparison; Nd:YAG may reduce epidermal melanin absorption but burns and pigment changes remain possible.","placementSectionId":"why-skin-and-hair-both-matter","width":1200,"height":700}],
  readMinutes: 7,
  date: publishDate,
  category: "Laser Hair Reduction",
  author: authorName,
  seoTitle: "Nd:YAG vs Diode vs Alexandrite for Dark Skin",
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  reviewedDate: "December 4, 2026",
  directAnswerHeading: "Direct answer: Which laser wavelength is best for melanin-rich skin?",
  faqHeading: "Frequently asked questions about Nd:YAG and diode lasers",
  referencesHeading: "Clinical references and medical review",
  relatedGuideLinks: [
    { slug: "ipl-vs-medical-laser-hair-removal", terms: ["ipl", "intense-pulsed-light"], fallback: "/articles/laser-hair-removal-guide-sessions-safety-results#comparison" },
    { slug: "laser-hair-removal-for-ingrown-hairs-pseudofolliculitis", terms: ["pseudofolliculitis", "ingrown-hair", "ingrown-hairs"], fallback: "/conditions/folliculitis-pseudofolliculitis-barbae" },
  ],
  primaryKeyword: "nd yag laser hair removal",
  directAnswer: "Laser hair removal generally means long-term hair reduction rather than guaranteed complete removal. Long-pulsed 1064 nm Nd:YAG is often preferred for melanin-rich skin because epidermal melanin absorbs less energy at this wavelength than at 755 nm or 810 nm. Appropriate settings and cooling remain essential.",
  decisionRows: [
  {
    "concern": "Coarse dark hair on lighter, untanned skin",
    "typicalPlan": "Discuss Alexandrite or diode",
    "clinicalNote": "Hair calibre and recent UV exposure affect selection"
  },
  {
    "concern": "Coarse dark hair in Fitzpatrick IV–VI",
    "typicalPlan": "Ask about long-pulsed Nd:YAG",
    "clinicalNote": "Cooling and an individual assessment remain important"
  },
  {
    "concern": "Fine or pale facial hair",
    "typicalPlan": "Consider alternatives",
    "clinicalNote": "Limited pigment can reduce response"
  }
],
  clinicalWarning: "Seek prompt care for blistering, worsening pain, open skin or marked pigment changes after laser. Report new or increased hair growth around the treated area for reassessment; paradoxical hypertrichosis is not usually an emergency.",
  keyTakeaways: [
  "Nd:YAG reduces epidermal melanin absorption but does not bypass it completely.",
  "Coarse pigmented hair generally responds better than fine facial hair.",
  "Test spots, eye protection and cooling are important safety measures."
],
  faqs: [
  {
    "question": "Is the Nd:YAG laser truly safe for very dark skin (Fitzpatrick Type VI)?",
    "answer": "Long-pulsed 1064 nm Nd:YAG is often preferred for phototypes V and VI because epidermal melanin absorbs less energy at this wavelength. Appropriate settings, cooling and clinician experience reduce but do not eliminate burn or pigmentation risk."
  },
  {
    "question": "Why do some clinics claim Diode lasers are safe for all skin types?",
    "answer": "Modern diode devices may incorporate effective cooling and adjustable settings. However, epidermal melanin absorption is higher than with 1064 nm Nd:YAG, so deeper phototypes require careful selection. No device guarantees safety."
  },
  {
    "question": "How many Nd:YAG laser sessions are needed for permanent reduction?",
    "answer": "Many patients require six to eight or more sessions, often spaced four to six weeks apart on the face and six to eight weeks or longer on the body. The schedule and degree of reduction depend on hair characteristics, body site, hormonal factors and individual response. Maintenance may be needed."
  },
  {
    "question": "Can I apply topical numbing cream before my Nd:YAG laser session?",
    "answer": "Only if your treating clinician recommends it. Topical anaesthetics can mask discomfort and may cause systemic toxicity when applied excessively, especially over large areas. Device cooling may provide sufficient comfort for many patients."
  }
],
  sections: [
  {
    "id": "comparison",
    "title": "Optical physics comparison: 755 nm vs 810 nm vs 1064 nm",
    "paragraphs": [
      "| Modality & wavelength | Typical phototypes | Relative epidermal melanin absorption | Recovery | Clinical considerations | Risk of paradoxical hypertrichosis |\n| --- | --- | --- | --- | --- | --- |\n| Alexandrite (755 nm) | I–III | Higher | Variable; often hours to a few days | Effective for suitably pigmented hair; generally not preferred in deeper phototypes | Reported, especially on the face or neck |\n| Diode (around 810 nm) | I–IV, selected deeper phototypes | Intermediate | Variable | Requires individualised settings and effective cooling | Reported, especially on the face or neck |\n| Nd:YAG (1064 nm) | I–VI, especially IV–VI | Lower | Variable | Often preferred in melanin-rich skin; burns and pigment changes remain possible | Reported, especially on the face or neck |",
      "Paradoxical hypertrichosis means increased hair growth in or near the treated area. A systematic review found that treatment site mattered more than device choice: cases clustered on the face and neck, with no clear risk difference by modality. Ask whether fine facial hair is a suitable target before booking.",
      "If a clinic offers IPL, ask which device it uses. Intense pulsed light delivers a filtered band of wavelengths, whereas each laser in this table delivers a specific wavelength. See [how IPL compares with laser hair removal](/articles/ipl-vs-medical-laser-hair-removal)."
    ]
  },
  {
    "id": "why-skin-and-hair-both-matter",
    "title": "Why long-pulsed 1064 nm Nd:YAG spares more epidermal melanin",
    "paragraphs": [
      "Laser hair removal operates on the principle of **selective photothermolysis**, pioneered by Anderson and Parrish. Light is preferentially absorbed by melanin within the hair shaft and follicle and converted to heat. Wavelength, pulse duration, fluence, spot size and cooling influence the balance between follicular injury and epidermal protection.",
      "The optical window used for hair reduction spans roughly 600–1100 nm. In this range, blood and water absorb relatively little light compared with their stronger absorption bands. Melanin still absorbs enough energy to heat a pigmented hair. Its absorption coefficient falls as wavelength increases, so at 1064 nm the same epidermal pigment absorbs less than at 810 or 755 nm.",
      "Longer wavelengths also scatter less. Published optical estimates place 1064 nm light penetration at roughly 4–6 mm under some conditions, allowing light to reach follicles in the reticular dermis. Energy falls with depth, and the spot size and tissue affect delivery. The estimate does not predict the depth of thermal injury in an individual session.",
      "For patients with coarse beard hair that repeatedly curves back into the skin, reducing the number of hairs can reduce razor bumps. Long-pulsed Nd:YAG has been studied for this purpose in Fitzpatrick IV–VI. Read about [pseudofolliculitis barbae and ingrown hairs](/articles/laser-hair-removal-for-ingrown-hairs-pseudofolliculitis)."
    ]
  },
  {
    "id": "diode",
    "title": "Diode lasers (810 nm): when are they appropriate for deeper phototypes?",
    "paragraphs": [
      "An 810 nm diode can be an option for coarse, dark hair in selected patients across Fitzpatrick III–VI. Epidermal melanin absorbs more at 810 nm than at 1064 nm. For phototypes V–VI, ask why the clinician recommends diode for your skin, how the handpiece cools the surface and how they will assess a test spot. A recent tan or prior pigment change can alter that decision."
    ]
  },
  {
    "id": "phototype-safety",
    "title": "Alexandrite lasers (755 nm): efficacy on fair skin and risk in melanin-rich skin",
    "paragraphs": [
      "A 755 nm Alexandrite laser is strongly absorbed by melanin. Dark hairs against lightly pigmented, untanned skin offer good contrast, which can make treatment effective. In deeper phototypes the surface absorbs more of the same pulse, narrowing the margin between follicular heating and a superficial burn. Long-pulsed Nd:YAG is generally preferred for Fitzpatrick IV–VI."
    ]
  },
  {
    "id": "cooling",
    "title": "Cooling technologies: contact sapphire, cryogen spray and chilled air",
    "paragraphs": [
      "**Contact sapphire:** A chilled window touches the skin and draws heat from the surface. Even contact matters on curved areas such as the jawline.",
      "**Cryogen spray:** A timed spray cools the surface shortly before the pulse. The clinician checks spray coverage and timing for the handpiece.",
      "**Chilled air:** A directed stream cools exposed skin around the pulse and can ease discomfort. With every method, cooling supports epidermal protection. Pain that builds during treatment warrants an immediate pause."
    ]
  },
  {
    "id": "preparation",
    "title": "Step-by-step test spotting protocol for Fitzpatrick IV–VI",
    "paragraphs": [
      "1. Before the test, discuss recent tanning, medicines, previous burns or dark marks and how the area was prepared. The clinician chooses a small spot representative of the intended treatment area and records its baseline appearance.\n2. The clinician uses the planned device and cooling method with conservative, individualised settings. Everyone in the room wears wavelength-specific eye protection. The clinician records the settings, discomfort and visible response.\n3. For Fitzpatrick V–VI, allow 48–72 hours before reassessment, or longer when the device guidance or your history calls for it. Compare the spot with untreated skin for delayed redness, tenderness, blistering or early colour change. Post-inflammatory hyperpigmentation can emerge later.\n4. If pain persists, a blister appears or the area darkens, defer the full session and contact the clinic. The clinician reviews healing and decides whether to change the plan or repeat the test. A quiet test spot cannot guarantee a larger area will react the same way."
    ]
  },
  {
    "id": "recovery",
    "title": "Post-Treatment Recovery and Day-by-Day Timeline",
    "paragraphs": [
      "- **Day 1:** Mild perifollicular redness and swelling may occur. Use cool compresses as advised and avoid hot showers, saunas, strenuous exercise and friction while irritated.\n- **Days 2–3:** Redness should generally improve. Use gentle cleansing and fragrance-free moisturiser; avoid scrubbing irritated skin.\n- **Days 4–7:** Continue sun protection. Resume active skincare only once skin is fully calm and your provider agrees.\n- **Weeks 1–3:** Treated hairs commonly shed gradually; this may resemble regrowth. Shave between sessions rather than plucking or waxing, when skin has recovered.",
      "Recovery varies by site, device and individual response."
    ]
  },
  {
    "id": "warning-signs",
    "title": "When to Consult Your Physician",
    "paragraphs": [
      "Blistering, skin sloughing, severe or worsening burning pain, or dark crusting may indicate a burn. Stop treatment, cool the area with cool running water when practical (avoid ice), avoid irritating products and seek prompt medical assessment. Do not pop blisters. Clustered painful vesicles may indicate herpes simplex reactivation and warrant prompt evaluation. Extensive burns, eye symptoms or severe pain require urgent care."
    ]
  },
  {
    "id": "clinical-consultation",
    "title": "Further Reading and Consultation",
    "paragraphs": [
      "Learn more about [Dr. Zoya Arshad’s clinical qualifications](/about), explore the [Nd:YAG laser treatment guide](/treatments/ndyag-laser), or [arrange a clinical consultation](/consultation). Read the [complete laser hair removal physician guide](/articles/laser-hair-removal-guide-sessions-safety-results). Read the [laser hair removal side effects and burn warning signs guide](/articles/laser-hair-removal-side-effects-risks). Read about [post-inflammatory hyperpigmentation](/conditions/post-inflammatory-hyperpigmentation).",
      "This article is for general educational purposes and does not replace individual medical advice."
    ]
  }
],
  references: laserReferences,
};

export default article;
