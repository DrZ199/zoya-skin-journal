import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  seoTitle: "Laser Hair Removal Burns & Pigmentation Triage",
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  "slug": "laser-hair-removal-burns-hyperpigmentation-treatment",
  "title": "Laser Hair Removal Burns & Hyperpigmentation: Triage (2026)",
  "excerpt": "Physician-authored clinical triage for laser hair removal burns and post-inflammatory hyperpigmentation: grading, first aid, and evidence-based pigment correction.",
  "topic": "Laser Hair Reduction",
  "category": "Laser Hair Reduction",
  "image": "/images/journal/laser-hair-removal-burns-hyperpigmentation-treatment-hero.webp",
  "imageAlt": "AI-generated editorial illustration of a clinician examining an adult man’s forearm",
  "imageWidth": 1200,
  "imageHeight": 630,
  "readMinutes": 7,
  "date": "December 6, 2026",
  "primaryKeyword": "laser hair removal burns",
  "directAnswer": "For a suspected laser burn, stop treatment and cool the affected area with cool running water for 20 minutes where practical. Do not use ice, creams or pop blisters. Cover loosely with a clean non-adherent dressing and seek medical assessment; deep or extensive burns and burns involving sensitive areas require urgent care.",
  "decisionRows": [
    {
      "concern": "Mild follicular redness and swelling",
      "typicalPlan": "Cool compresses and gentle care on intact skin",
      "clinicalNote": "Expected reaction in some patients; persistent or worsening symptoms require assessment"
    },
    {
      "concern": "Blistering, white or grey skin, severe pain",
      "typicalPlan": "Cool running water and urgent medical assessment",
      "clinicalNote": "Possible deeper burn; do not pop blisters"
    },
    {
      "concern": "Delayed pigment changes",
      "typicalPlan": "Photoprotection and dermatological assessment after healing",
      "clinicalNote": "Pigment changes may persist; no guaranteed resolution"
    }
  ],
  "clinicalWarning": "Seek urgent medical assessment for blistering, open skin, grey-white changes, severe or worsening pain, reduced sensation or infection signs. Large or deep burns, burns of sensitive sites and eye symptoms require urgent care. Cool suspected burns with cool running water for 20 minutes where practical; avoid ice and do not burst blisters.",
  "keyTakeaways": [
    "Normal follicular redness usually improves; severe pain, blistering or white skin requires prompt assessment.",
    "Cool suspected burns with running water for 20 minutes where practical and leave blisters intact.",
    "Pigment treatment should be individualised and started only after skin has fully healed."
  ],
  "faqs": [
    {
      "question": "How can I tell if my laser hair removal result is a burn or normal redness?",
      "answer": "Mild follicular redness and swelling often improve over hours to a few days. Sharply demarcated redness, severe or worsening pain, white or grey skin, blisters or reduced sensation may indicate a burn. Appearance alone cannot establish depth; seek assessment promptly if concerned."
    },
    {
      "question": "Should I pop a blister that forms after laser hair removal?",
      "answer": "No. Leave blisters intact, protect the area with a clean non-adherent dressing after cooling, and obtain medical review. A clinician can determine whether any blister intervention is appropriate."
    },
    {
      "question": "Will laser burn marks leave permanent dark spots or scars?",
      "answer": "Superficial burns often heal without scarring but may leave pigment changes, particularly in melanin-rich skin. Deeper injury can cause persistent dyspigmentation or scars. Recovery varies and cannot be predicted solely by skin tone."
    },
    {
      "question": "When can I start using brightening serums for post-laser hyperpigmentation?",
      "answer": "Only after the skin is fully healed and your clinician considers the product appropriate. Timing varies with injury depth and recovery. Avoid brightening agents, acids and retinoids on broken or irritated skin."
    }
  ],
  "sections": [
    {
      "id": "urgent-care",
      "title": "When a burn needs emergency care",
      "paragraphs": [
        "Seek emergency care for a deep or large burn or a burn affecting the face or genitals. Eye pain or a change in vision after laser also needs urgent assessment. For a suspected skin burn, cool the area with cool running water for 20 minutes where practical. Leave blisters intact and avoid ice or creams on the fresh burn.",
        "For mild warmth and bumps around individual hairs that are settling, see [normal reactions after laser hair removal](/articles/laser-hair-removal-side-effects-risks). For first-aid guidance, see [NHS burns and scalds](https://www.nhs.uk/conditions/burns-and-scalds/)."
      ]
    },
    {
      "id": "introduction",
      "title": "What to do immediately after a suspected laser burn",
      "paragraphs": [
        "Laser hair reduction can be well tolerated across diverse skin phototypes when device selection, settings and cooling are appropriate. Thermal injury is a recognised complication, not an expected treatment outcome. Early assessment and appropriate wound care may reduce avoidable complications.",
        "Acute thermal injury and post-inflammatory hyperpigmentation (PIH) are distinct. Burns involve tissue injury from excessive heating; PIH is a pigment response to inflammation and can occur even without a burn. Their management differs: initial cooling and wound assessment for burns, then photoprotection and individually selected pigment treatment once skin has healed."
      ]
    },
    {
      "id": "clinical-matrix",
      "title": "Redness, blistering and dark marks: when to seek care",
      "paragraphs": [
        "| Feature | Expected follicular reaction | Possible superficial burn | Possible deeper burn |\n| --- | --- | --- | --- |\n| Appearance | Mild follicular redness and swelling | Confluent redness or sharply demarcated irritation | Blisters, open skin, white or grey areas |\n| Pain | Mild warmth or discomfort | Persistent burning or tenderness | Severe pain or reduced sensation |\n| Timing | Often improves within hours to a few days | Variable | Variable; can evolve after treatment |\n| Pigment or scar risk | Pigment change remains possible | PIH possible; scarring less common | Greater risk of scarring and dyspigmentation |\n| Action | Cool compresses and gentle care on intact skin | Cool running water and prompt assessment | Urgent in-person medical assessment |",
        "Appearance alone cannot reliably determine burn depth. White or grey skin may indicate a deeper injury, including when pain is limited. Do not wait for blistering or a fixed time threshold before seeking care."
      ]
    },
    {
      "id": "mechanism",
      "title": "Clinical Mechanism and Cellular Physics",
      "paragraphs": [
        "Selective photothermolysis uses light absorbed by hair melanin to generate heat and injure structures involved in follicular regeneration. Wavelength, fluence, pulse duration, spot size and cooling influence the balance between hair reduction and epidermal protection. No universal temperature guarantees follicular destruction.",
        "Epidermal melanin is a competing chromophore. Excessive epidermal heating can injure keratinocytes and deeper structures. Grey-white discolouration is a stop signal requiring assessment rather than a reliable marker of superficial injury.",
        "Inflammation can stimulate melanin production and transfer. When injury disrupts the basal epidermis, pigment may enter the dermis and be retained by melanophages. Epidermal PIH often appears brown, whereas dermal pigment may appear grey-brown and persist longer. These distinctions are not absolute. Early appropriate care and later photoprotection are important, but routine topical corticosteroids have not been established as a means of preventing scarring or PIH after burns."
      ]
    },
    {
      "id": "phototype-safety",
      "title": "Fitzpatrick Phototype Safety (Types I–VI)",
      "paragraphs": [
        "Burns can occur in every phototype. Recent tanning, excessive or inappropriate energy delivery, pulse overlap and inadequate cooling can contribute. PIH is particularly relevant in melanin-rich skin, but neither pigment change nor scarring is confined to a particular phototype.",
        "Long-pulsed 1064 nm Nd:YAG is often preferred for Fitzpatrick IV–VI because epidermal melanin absorbs less energy at this wavelength. It does not eliminate burn risk. Other devices may be suitable in selected cases. Device-specific parameters, appropriate cooling and individualised assessment are essential.",
        "Consider test spots and appropriate observation intervals. No fixed four-to-six-week test-spot period guarantees safety. Defer treatment on active infection, open skin or a recent tan until clinically appropriate; assess keloid history and medications, including isotretinoin, individually."
      ]
    },
    {
      "id": "protocol",
      "title": "Burn first aid and care after the skin closes",
      "paragraphs": [
        "**1. Immediate first aid.** Stop treatment and cool the burn under cool running water for 20 minutes where practical. Avoid ice, butter, toothpaste, oils and creams initially. Keep the rest of the body warm. If running water is unavailable, a clean cool wet cloth may be used temporarily while arranging care.",
        "**2. Assess and protect.** Do not burst blisters or remove adherent skin. After cooling, cover loosely with a clean non-adherent dressing where appropriate. Do not delay urgent care to photograph or dress the wound. White or grey skin, blistering, severe pain or reduced sensation warrants prompt assessment.",
        "**3. Physician-directed treatment.** A clinician should assess depth, site, extent and infection risk. Do not start potent topical corticosteroids or other prescription agents on a burn without specific medical direction. Routine steroid treatment to prevent PIH is not established.",
        "**4. Wound care.** Dressings, cleansing, pain relief and follow-up depend on depth and site. Avoid routine self-administered topical antibiotics. Suspected infection requires clinical assessment and appropriate treatment.",
        "**5. Staged pigment management.** Once skin is fully healed and comfortable, a clinician may consider suitable agents such as azelaic acid, niacinamide or supervised hydroquinone. Timing and choice depend on the pigment diagnosis, skin tolerance and medical history. Do not apply acids, retinoids or brightening agents to open or actively inflamed skin.",
        "**6. Photoprotection.** Shield healing skin with clothing or shade. On fully healed exposed skin, use broad-spectrum SPF 30 or higher; SPF 50+ is a practical option. Tinted iron-oxide formulations may be considered for visible-light-associated pigment concerns.",
        "**7. Further laser sessions.** Defer until the injury has healed and a qualified clinician reassesses the cause and suitability of treatment. Persistent pigment changes may require additional assessment. Do not automatically restart at a fixed fluence or repeat the same parameters."
      ]
    },
    {
      "id": "recovery",
      "title": "Timeline & Physiological Expectations",
      "paragraphs": [
        "**Hours 0–24:** Mild follicular redness and swelling may occur after uncomplicated treatment. Severe or worsening pain, blistering, white or grey skin or reduced sensation warrants prompt assessment at any time.",
        "**Days 1–3:** Burn depth can evolve. Follow the clinician's wound-care plan; avoid friction, shaving over damaged skin, exfoliation, swimming and heat exposure while skin is open or irritated.",
        "**Days 4–10:** Superficial injuries may improve, but healing varies. Do not peel or scrub damaged skin. Wounds that fail to improve need reassessment.",
        "**Weeks 2–6:** Pigment changes may become more noticeable after healing. Some deeper burns take longer to close and require specialist care. Do not start pigment treatment until healing is confirmed.",
        "**Months 2–12 and beyond:** PIH may fade over months; dermal pigmentation, hypopigmentation and scarring can persist. Persistent or worsening changes warrant dermatological review."
      ]
    },
    {
      "id": "warning-signs",
      "title": "When to Consult Your Physician",
      "paragraphs": [
        "Seek urgent in-person assessment for blistering, open wounds, skin sloughing, grey-white skin, severe or escalating pain, or reduced sensation. Large or potentially deep burns, burns involving the face, hands, feet, genitals or major joints, and eye symptoms require urgent medical care. Diabetes or immunosuppression may increase concern.",
        "Spreading redness, increasing warmth or tenderness, pus, red streaking or fever may indicate infection. Clustered painful vesicles may indicate herpes simplex reactivation; seek prompt medical assessment.",
        "Persistent or worsening redness, pigment darkening, white patches, textural changes or increased hair growth in or adjacent to the treatment area warrant review before further laser sessions."
      ]
    },
    {
      "id": "clinical-consultation",
      "title": "Further Reading and Educational Resources",
      "paragraphs": [
        "This guide is for patient education and does not substitute for assessment of an acute burn. Seek medical care promptly rather than delaying treatment.",
        "Read our [laser side effects and normal reactions guide](/articles/laser-hair-removal-side-effects-risks), [Nd:YAG, diode and alexandrite comparison](/articles/laser-hair-removal-melanin-rich-skin-ndyag), and [complete laser hair removal physician guide](/articles/laser-hair-removal-guide-sessions-safety-results). Learn about [post-inflammatory hyperpigmentation](/conditions/post-inflammatory-hyperpigmentation) and [Dr. Zoya Arshad](/about)."
      ]
    }
  ],
  "references": [
    "Anderson RR, Parrish JA. Selective photothermolysis. Science. 1983;220:524–527. https://doi.org/10.1126/science.6836297",
    "NHS · Burns and scalds — https://www.nhs.uk/conditions/burns-and-scalds/",
    "American Burn Association · Burn patient referral guidelines — https://www.ameriburn.org/burn-care-team/resources/guidelines-for-burn-patient-referral",
    "American Academy of Dermatology · Laser hair removal FAQs — https://www.aad.org/public/cosmetic/hair-removal/laser-hair-removal-faqs"
  ]
};

export default article;
