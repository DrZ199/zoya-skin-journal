import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
} from "@/data/article-shared";

const laserReferences = [
  "American Academy of Dermatology · Laser hair removal FAQs — https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs",
  "Laser and light treatments for hair reduction in Fitzpatrick skin types IV–VI — https://pubmed.ncbi.nlm.nih.gov/28791605/",
  "Laser-assisted hair removal for darker skin types — https://pubmed.ncbi.nlm.nih.gov/15113285/",
  "Methods to overcome poor response and challenges of facial laser hair reduction — https://pmc.ncbi.nlm.nih.gov/articles/PMC9239120/",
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
  authorCredentials: credentials,
  reviewedDate: "December 4, 2026",
  primaryKeyword: "nd yag laser hair removal",
  directAnswer: "Laser hair removal generally means long-term hair reduction rather than guaranteed complete removal. Long-pulsed 1064 nm Nd:YAG is often preferred for melanin-rich skin because epidermal melanin absorbs less energy at this wavelength than at 755 nm or 810 nm. Appropriate settings and cooling remain essential.",
  decisionRows: [
  {
    "concern": "1064 nm Nd:YAG",
    "typicalPlan": "Often preferred in deeper phototypes",
    "clinicalNote": "Requires appropriate settings and cooling"
  },
  {
    "concern": "Diode",
    "typicalPlan": "May suit selected patients",
    "clinicalNote": "Epidermal melanin absorption and device settings matter"
  },
  {
    "concern": "755 nm Alexandrite",
    "typicalPlan": "Generally not preferred for deeper phototypes",
    "clinicalNote": "Higher melanin absorption; individual assessment required"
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
    "id": "introduction",
    "title": "Introduction",
    "paragraphs": [
      "Laser hair removal generally means long-term hair reduction rather than guaranteed complete removal. Long-pulsed 1064 nm Nd:YAG is often preferred for melanin-rich skin because epidermal melanin absorbs less energy at this wavelength than at 755 nm or 810 nm. Appropriate settings and cooling remain essential.",
      "This physician guide compares Nd:YAG, diode and Alexandrite lasers, explains wavelength selection and outlines preparation, recovery and the risks patients should discuss before treatment."
    ]
  },
  {
    "id": "comparison",
    "title": "Quick Clinical Decision Matrix",
    "paragraphs": [
      "| Modality & wavelength | Typical phototypes | Relative epidermal melanin absorption | Recovery | Clinical considerations |\n| --- | --- | --- | --- | --- |\n| Alexandrite (755 nm) | I–III | Higher | Variable; often hours to a few days | Effective for suitably pigmented hair; generally not preferred in deeper phototypes |\n| Diode (around 810 nm) | I–IV, selected deeper phototypes | Intermediate | Variable | Requires individualised settings and effective cooling |\n| Nd:YAG (1064 nm) | I–VI, especially IV–VI | Lower | Variable | Often preferred in melanin-rich skin; burns and pigment changes remain possible |",
      "The matrix is a general guide, not a device-specific treatment prescription."
    ]
  },
  {
    "id": "why-skin-and-hair-both-matter",
    "title": "Clinical Mechanism and Cellular Pathway",
    "paragraphs": [
      "Laser hair removal operates on the principle of **selective photothermolysis**, pioneered by Anderson and Parrish. Light is preferentially absorbed by melanin within the hair shaft and follicle and converted to heat. Wavelength, pulse duration, fluence, spot size and cooling influence the balance between follicular injury and epidermal protection.",
      "Melanin absorbs across a broad spectrum, with generally lower absorption at longer near-infrared wavelengths. At 755 nm and approximately 810 nm, epidermal melanin competes with follicular melanin for energy. This can increase the risk of burns, blistering and subsequent post-inflammatory hyperpigmentation (PIH) or hypopigmentation, particularly in melanin-rich or recently tanned skin.",
      "The **1064 nm Nd:YAG laser** has lower relative melanin absorption and can penetrate more deeply. It does not bypass epidermal melanin entirely. Thermal injury to follicular structures can reduce subsequent hair growth, but not every follicle is permanently disabled.",
      "Pulse duration is selected with reference to the thermal relaxation characteristics of the target and surrounding tissue. Longer pulses and effective cooling may improve epidermal protection in appropriate circumstances; settings depend on the specific device and patient."
    ]
  },
  {
    "id": "phototype-safety",
    "title": "Fitzpatrick Phototype Safety and Complication Risk",
    "paragraphs": [
      "**Phototypes I–III:** Alexandrite and diode may be appropriate, depending on hair pigmentation and skin assessment. Recent tanning increases epidermal melanin and may warrant deferring treatment until the tan has faded.",
      "**Phototypes IV–VI:** Long-pulsed Nd:YAG is often preferred. PIH can follow thermal injury or inflammation, and hypopigmentation is also possible. Device selection alone cannot eliminate these risks.",
      "- **Photoprotection:** Avoid tanning and use broad-spectrum SPF 50+ on exposed skin.\n- **Pigment history:** Discuss previous PIH; prescription pigment treatments may be considered individually by a clinician, not as a routine pretreatment regimen.\n- **Test spots:** Ask about a conservative test spot and an appropriate observation interval before full treatment.",
      "**Paradoxical hypertrichosis:** Fine facial and neck hair can occasionally grow more after laser or light treatment. Risk is influenced by site, hair characteristics and treatment factors; Nd:YAG does not eliminate it. A clinician should assess whether treating fine hair is appropriate."
    ]
  },
  {
    "id": "preparation",
    "title": "Clinical Treatment Protocol: Preparation and Procedure",
    "paragraphs": [
      "**Phase 1: Preparation (weeks 1–4)**",
      "- Avoid waxing, threading, plucking and epilation for approximately four to six weeks, as directed.\n- Shave the treatment area 12–24 hours beforehand if advised by your provider.\n- Discuss pausing topical retinoids, exfoliating acids and harsh scrubs before treatment.\n- Disclose medications, including photosensitising drugs and isotretinoin. Non-ablative hair removal may be considered individually; do not stop prescribed medicines without advice.",
      "**Phase 2: In-clinic procedure**",
      "The clinician assesses skin phototype, tanning, hair characteristics, medical history and previous reactions. The area is cleansed and baseline photographs may be taken with consent. Test spots and appropriate wavelength-specific eye protection are important safety measures.",
      "Fluence, pulse duration, spot size, cooling and pulse placement must follow the specific device instructions and individual clinical assessment. Generic numerical settings are not interchangeable between devices. Contact cooling or cryogen cooling may protect the epidermis when used correctly.",
      "**Phase 3: Immediate post-procedure**",
      "Cool compresses and a bland, fragrance-free moisturiser may help relieve mild redness and swelling, if appropriate for the skin."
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
