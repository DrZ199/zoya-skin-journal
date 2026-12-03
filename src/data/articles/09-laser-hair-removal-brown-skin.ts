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
  title: "Laser Hair Removal on Melanin-Rich Skin: Why 1064 nm Nd:YAG Is Often Preferred",
  excerpt:
    "How clinical practitioners select laser parameters for melanin-rich skin, why long-pulsed 1064nm Nd:YAG is preferred for deeper tones, and how to lower the risk of burns and dark marks.",
  topic: "Laser Hair Reduction",
  image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=82",
  imageAlt: "Woman with smooth skin in soft natural light, representing laser hair reduction",
  figures: [{"src":"/images/journal/graph-laser-wavelength-absorption.svg","alt":"Qualitative wavelength comparison; Nd:YAG may reduce epidermal melanin absorption but burns and pigment changes remain possible.","caption":"Figure 9. Qualitative wavelength comparison; Nd:YAG may reduce epidermal melanin absorption but burns and pigment changes remain possible.","placementSectionId":"why-skin-and-hair-both-matter","width":1200,"height":700}],
  readMinutes: 8,
  date: publishDate,
  category: "Laser Hair Reduction",
  author: authorName,
  authorCredentials: credentials,
  reviewedDate: "December 3, 2026",
  primaryKeyword: "nd yag laser hair removal brown skin",
  directAnswer: "Long-pulsed 1064 nm Nd:YAG laser is often preferred for hair reduction in deeper phototypes because epidermal melanin absorbs less energy at this wavelength than at 755 nm Alexandrite or approximately 810 nm diode wavelengths. This reduces, but does not eliminate, burn and pigmentation risk; settings and cooling remain essential.",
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
    "concern": "IPL",
    "typicalPlan": "Cautious specialist assessment",
    "clinicalNote": "Broad spectrum and filters affect epidermal risk"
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
    "question": "How many Nd:YAG sessions are usually needed?",
    "answer": "A course often involves six to eight sessions, but area, hair cycle and response determine the actual number and spacing."
  },
  {
    "question": "Can facial laser stimulate more hair?",
    "answer": "Yes. Paradoxical hypertrichosis can occur, particularly on the face or neck; fine hair warrants careful assessment."
  },
  {
    "question": "Why does epidermal cooling matter?",
    "answer": "Appropriate contact, air or cryogen cooling helps protect the epidermis, but cannot compensate for unsuitable settings."
  },
  {
    "question": "How can laser discomfort be managed?",
    "answer": "Discuss cooling and device settings with the clinician. Topical anaesthetic, if appropriate, must be selected and dosed safely."
  }
],
  sections: [
    { id: "clinical-consultation", title: "Clinical assessment", paragraphs: ["Explore the [treatment guide](/treatments/ndyag-laser), read [physician credentials](/about), or arrange a [clinical consultation](/consultation)."] },
    {
      id: "why-skin-and-hair-both-matter",
      title: "Why your skin and hair both matter",
      paragraphs: [
        "A hair-removal laser heats pigment in the hair follicle. Pigment in the skin can also absorb energy. When too much energy reaches the skin, it can cause burns, blisters, or lighter or darker marks. The longer wavelength of Nd:YAG is absorbed less by the skin's surface pigment, which is one reason clinicians often consider it for deeper skin tones. The device, settings, cooling, and operator training all affect safety.",
        "melanin-rich skin covers many skin tones. A clinician may ask how easily you burn or tan and use the Fitzpatrick scale as one part of the assessment. They should also check the skin at the exact area you want treated — skin on the upper lip may have different sun exposure from skin under the arms.",
      ],
    },
    {
      id: "fine-facial-hair-caution",
      title: "Think carefully about fine facial hair",
      paragraphs: [
        "Fine cheek or neck hair can be difficult to treat. In some patients, laser treatment can stimulate more hair in or around a treated area — a phenomenon called paradoxical hair growth, which is a particular concern when treating the face or neck. Have the clinician examine the hair in person before paying for a facial package. If new coarse facial hair appeared quickly or comes with changes such as irregular periods, ask about a medical assessment for hormonal conditions.",
      ],
    },
    {
      id: "preparation-and-recovery",
      title: "How to prepare and what recovery looks like",
      paragraphs: [
        "Share your medicines, recent sun exposure, prior burns or pigment changes after procedures, and any history of scarring or cold sores in the treatment area. Ask how long to avoid waxing, plucking, or threading and when to shave — these methods affect the hair the laser needs to target. Ask whether a test spot is appropriate, who will assess it, and how long you should wait before treating the full area.",
        "The treatment team should supply eye protection and written aftercare. Mild redness and swelling around the hairs may occur shortly after a session. Follow the clinic's instructions about sun protection. Contact the treating clinic promptly for blistering, worsening pain, open skin, or a marked change in color.",
      ],
    },
    {
      id: "how-many-sessions",
      title: "How many visits should I plan for?",
      paragraphs: [
        "Expect a series of six to eight visits spaced four to eight weeks apart, and ask how the clinic will measure hair reduction. Hair grows in cycles, and areas can respond at different rates. Some hair may grow back finer or lighter, and maintenance sessions may be needed. Ask for the price per area, how the area is defined, and whether the quote includes assessment, follow-up, or maintenance.",
      ],
    },
    {
      id: "test-spot",
      title: "What a test spot can tell you",
      paragraphs: [
        "A test spot helps assess the skin response to a specific wavelength and setting before committing to a full area. Ask the clinic to explain what they are looking for: how the skin feels, whether it blisters, and whether it changes color as the area settles. Show the clinician the exact spot if a reaction develops and share a photo taken in ordinary daylight. If the clinician recommends waiting before treating a larger area, ask when to check back.",
      ],
    },
    {
      id: "when-to-call-your-doctor",
      title: "When to call your doctor",
      paragraphs: [
        "Contact the treating clinic promptly if you experience: blistering in the treated area; worsening pain rather than gradual improvement; open skin, crusting, or discharge; lighter or darker patches that appeared after the session; signs of infection including pus or fever; or a cold sore outbreak. If paradoxical hair growth occurs — new coarse hair appearing in or around the treated area — report it to the clinician, as the treatment plan may need to change.",
      ],
    },
    {
      id: "compare-before-price",
      title: "Compare the plan before comparing the price",
      paragraphs: [
        "Two quotes for full-face treatment may refer to different areas. Ask whether the quote includes cheeks, upper lip, and neck, and which of those areas actually have hair likely to respond. A plan limited to coarse hairs may be more appropriate than treating a wide area of fine hair. Ask who will reassess your progress and what would lead the clinician to change the plan. If you are considering a package, find out what happens to unused visits if your skin reacts or the clinician advises stopping.",
      ],
    },
  ],
  references: laserReferences,
};

export default article;
