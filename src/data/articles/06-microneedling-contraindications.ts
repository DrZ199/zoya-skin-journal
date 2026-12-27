import type { Article } from "@/data/editorial";
import {
  credentials,
  authorName,
  publishDate,
  microneedlingTopic,
  sharedReferences,
} from "@/data/article-shared";

const article: Article = {
    slug: "who-should-not-have-microneedling",
    title: "Who Should Not Get Microneedling? Medical Contraindications Explained",
    seoTitle: "Who Should Avoid Microneedling? Contraindications",
    directAnswerHeading: "When to postpone microneedling or ask for medical clearance",
    excerpt: "Active acne, infection, keloids or medication? Learn when to postpone microneedling and which health conditions or medicines to discuss before booking.",
    topic: microneedlingTopic,
    image: "/images/journal/who-should-not-have-microneedling-clinical.webp",
    imageAlt: "A clinician reviewing a screening checklist beside a microneedling pen",
    figures: [{"src":"/images/journal/table-contraindications-traffic-light.svg","alt":"Clinical triage framework for deferring treatment, medical assessment and individual clearance.","caption":"Figure 6. Clinical triage framework for deferring treatment, medical assessment and individual clearance.","placementSectionId":"relative-contraindications","width":1200,"height":700}],
    readMinutes: 7,
    date: publishDate,
    category: microneedlingTopic,
    author: authorName,
    reviewedBy: "Dr. Zoya Arshad",
    reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
    authorCredentials: credentials,
    reviewedDate: "December 3, 2026",
        primaryKeyword: "who should not get microneedling contraindications",
    directAnswer: "Microneedling should be deferred over active infection, inflamed acne, open wounds or uncontrolled inflammatory skin disease. A history of keloids, impaired healing, immunosuppression, anticoagulant use or recent isotretinoin requires individual medical assessment. Do not stop prescribed medication or proceed with treatment without appropriate clinical clearance.",
    decisionRows: [
  {
    "concern": "Active infection",
    "typicalPlan": "Defer",
    "clinicalNote": "Treat infection first"
  },
  {
    "concern": "Recent isotretinoin",
    "typicalPlan": "Medical review",
    "clinicalNote": "Check device labelling"
  },
  {
    "concern": "Keloid or bleeding risk",
    "typicalPlan": "Specialist assessment",
    "clinicalNote": "Do not self-adjust medication"
  }
],
    clinicalWarning: "Seek urgent care for severe allergic symptoms, breathing difficulty, rapidly spreading redness, fever or severe pain after a procedure.",
    keyTakeaways: [
  "Active infection: Defer. Treat infection first.",
  "Recent isotretinoin: Medical review. Check device labelling.",
  "Keloid or bleeding risk: Specialist assessment. Do not self-adjust medication."
],
    faqs: [
  {
    "question": "Can I get microneedling if I have a history of cold sores?",
    "answer": "Possibly, but your provider may recommend preventive antiviral medication before and after treatment. Always disclose cold sore history during your consultation."
  },
  {
    "question": "How long after isotretinoin can I have microneedling?",
    "answer": "Some device instructions recommend waiting six months after stopping isotretinoin, but there is no universal waiting period for every procedure. Your physician should confirm the timing for your situation."
  },
  {
    "question": "Is microneedling safe during pregnancy?",
    "answer": "Many practitioners advise postponing cosmetic procedures during pregnancy and breastfeeding due to limited safety data. Discuss this with your obstetric provider."
  },
  {
    "question": "Can people with darker skin get microneedling?",
    "answer": "Yes, with careful settings, experienced technique, and strong sun protection. The main concern is pigment change, which can be managed with the right approach."
  },
  {
    "question": "Can I have microneedling if I take blood thinners?",
    "answer": "This requires medical review. Do not stop prescribed blood thinners without your doctor's guidance, and make sure your provider knows you take them."
  }
],
    sections: [
    {"id":"quick-planning","title":"Preparing for a consultation","paragraphs":["Bring a list of medicines and tell the clinician about previous raised scars, cold sores or delayed healing. If you already have an appointment, ask whether the treatment area needs to be examined first."]},
  {
    "id": "screening-overview",
    "title": "Introduction",
    "paragraphs": [
      "Microneedling is a well-established procedure for acne scars, texture, and fine lines, but it is not appropriate for every person or every skin condition. Because the treatment creates controlled punctures in the skin, certain medical conditions, medications, and skin problems can raise the risk of infection, poor healing, scarring, or pigment changes. This guide explains the main contraindications, the conditions that call for caution, and the questions to bring to your consultation. It is intended to help you prepare, not to replace an assessment by a qualified clinician."
    ]
  },
  {
    "id": "contraindication-definition",
    "title": "What Makes a Contraindication?",
    "paragraphs": [
      "A contraindication is a condition or circumstance that makes a procedure unsafe or less likely to succeed. Some contraindications are absolute, meaning the treatment should not be performed. Others are relative, meaning the procedure may still be possible once the condition is controlled, or only with modified settings and close monitoring.",
      "Your practitioner should review your health history before any needles are used. Honest disclosure is essential, even for issues you think are unrelated."
    ]
  },
  {
    "id": "absolute-contraindications",
    "title": "Absolute Contraindications and Reasons to Defer",
    "paragraphs": [
      "The following conditions generally mean microneedling should not be performed until they are resolved or properly managed by a physician:",
      "**Active skin infections in the treatment area.** This includes bacterial infections such as impetigo or folliculitis, fungal infections, and viral infections. Treating over an active infection can spread it and delay healing.",
      "**Active cold sores or herpes simplex outbreaks.** Needling can trigger herpes simplex flare-ups in people who are prone to them. If you have a history of cold sores, your provider may recommend preventive antiviral medication before and after treatment.",
      "**Open wounds, cuts, or broken skin.** Treatment should wait until the skin has fully closed and healed.",
      "**Active severe acne or inflammatory breakouts.** Microneedling over active inflammation can worsen the breakout, increase scarring, and raise the risk of pigment changes. Acne is usually controlled first.",
      "**Recent isotretinoin use.** Isotretinoin, an oral medication for severe acne, requires individual assessment before microneedling. Some device instructions recommend waiting six months after stopping it, but this is not a universal rule for all procedures. Your physician will advise on the appropriate timing based on the device, procedure and your skin.",
      "**Active skin cancer or precancerous lesions in the area.** Suspicious lesions should be evaluated by a dermatologist first. Treating them can delay diagnosis.",
      "**Pregnancy.** Many practitioners avoid cosmetic procedures during pregnancy because of limited safety data. Discuss timing with your obstetric provider."
    ]
  },
  {
    "id": "relative-contraindications",
    "title": "Conditions That Require Caution",
    "paragraphs": [
      "Some conditions do not automatically rule out microneedling, but they require a medical assessment and often a modified plan.",
      "**History of keloid or hypertrophic scarring.** People who form raised, thickened scars after injury are at higher risk of worsening scarring. A specialist assessment is strongly recommended before any procedure.",
      "**Autoimmune conditions.** Conditions such as lupus, rheumatoid arthritis, or other immune disorders may affect healing and inflammation. Some autoimmune treatments also suppress immunity and need careful review.",
      "**Diabetes.** Poorly controlled diabetes can slow wound healing and increase infection risk. Good blood sugar control is important before treatment.",
      "**Bleeding disorders.** Conditions that affect clotting, such as hemophilia or von Willebrand disease, can increase bleeding and bruising.",
      "**Vascular conditions.** Problems with circulation or a tendency to develop bruises easily should be discussed in advance.",
      "**Skin conditions such as eczema, psoriasis, or rosacea.** These can flare or become irritated after needling. Treatment may be possible when the condition is calm, but flare-ups can complicate healing.",
      "**Darker skin tones.** Higher Fitzpatrick skin types carry a greater risk of post-inflammatory hyperpigmentation. This does not rule out treatment, but it calls for conservative settings, experienced technique, and careful aftercare.",
      "**Recent facial procedures.** Chemical peels, laser treatments, or other aggressive procedures should be spaced appropriately before microneedling."
    ]
  },
  {
    "id": "medications",
    "title": "Medications That May Affect Treatment",
    "paragraphs": [
      "Some medications can increase bleeding, slow healing, or alter the skin's response. Tell your provider about everything you take, including supplements and over-the-counter products.",
      "**Blood thinners.** Anticoagulants such as warfarin, and antiplatelet drugs such as aspirin or clopidogrel, can increase bruising and bleeding. Do not stop prescribed medication without your doctor's advice.",
      "**Retinoids.** Topical retinoids can cause dryness, irritation and increased sensitivity; they do not generally thin the skin. Your provider may advise pausing topical retinoids several days before treatment. Oral retinoids require individual assessment and attention to device-specific instructions.",
      "**Immunosuppressants.** Medications that suppress the immune system can affect healing and infection risk.",
      "**Corticosteroids.** Long-term oral steroids can slow wound healing.",
      "**Supplements.** Fish oil, vitamin E, ginkgo, garlic, and similar supplements may affect bleeding risk, depending on the product and dose. Ask your provider whether any changes are appropriate beforehand."
    ]
  },
  {
    "id": "medical-history",
    "title": "Medical History Questions to Expect",
    "paragraphs": [
      "During your consultation, your provider will usually ask about:",
      "- Any history of cold sores or herpes simplex\n- Previous scarring, especially keloids or raised scars\n- Current or recent skin infections\n- Recent or current use of isotretinoin\n- Autoimmune, clotting, or circulation conditions\n- Diabetes or other conditions affecting healing\n- Pregnancy or breastfeeding, or plans to become pregnant\n- All current medications and supplements\n- Previous cosmetic or dermatologic procedures and any reactions to them\n- Allergies, including to anesthetic or numbing creams",
      "Answer these questions as fully as you can. Incomplete information is one of the most common reasons for avoidable complications."
    ]
  },
  {
    "id": "timing",
    "title": "Why Timing Matters",
    "paragraphs": [
      "Even when a condition is not a permanent barrier, timing often matters. Waiting until an infection clears, a breakout settles, a medication has been stopped for the required period under medical guidance, or a pregnancy is complete can make the difference between a smooth recovery and a complicated one. Your practitioner may suggest postponing treatment rather than proceeding while your skin or health is unstable."
    ]
  },
  {
    "id": "before-booking",
    "title": "Signs You Should Speak With a Doctor Before Booking",
    "paragraphs": [
      "Contact your doctor before scheduling if you have:",
      "- Recurring cold sores or a current skin infection\n- A history of keloid scarring\n- Diabetes, autoimmune disease, or a bleeding disorder\n- A recent course of isotretinoin\n- Medications that affect clotting or immunity\n- Suspicious moles, growths, or changing skin lesions\n- Questions about pregnancy or breastfeeding"
    ]
  },
  {
    "id": "final-thoughts",
    "title": "Final Thoughts",
    "paragraphs": [
      "Microneedling is safe for many people when it is performed appropriately, but it is not suitable for everyone. Active infections, cold sores, open wounds, active acne, recent isotretinoin use, pregnancy, and certain medical conditions all need to be addressed before treatment. Honest disclosure, a thorough consultation, and a plan that accounts for your health and skin type are the best safeguards. If you are unsure whether microneedling is right for you, speak with a qualified physician or dermatologist first.",
      "This article is for general educational purposes and does not replace medical advice. Always consult a qualified healthcare professional about your individual medical history before undergoing any cosmetic procedure."
    ]
  },
  {
    "id": "clinical-next-steps",
    "title": "Further reading and consultation",
    "paragraphs": [
      "Read the [complete microneedling guide](/articles/microneedling-benefits-sessions-recovery-results), [pigmentation safety guide](/articles/is-microneedling-safe-for-dark-skin) and [first-week aftercare](/articles/microneedling-aftercare-first-7-days). Read [about Dr. Zoya and her credentials](/about) or arrange a [clinical consultation](/consultation) to discuss individual suitability."
    ]
  }
],
    references: sharedReferences,
};

export default article;
