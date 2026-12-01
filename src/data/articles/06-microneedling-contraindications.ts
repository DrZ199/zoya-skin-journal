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
    title: "Microneedling Contraindications 2026: Physician Explains",
    excerpt:
      "Who cannot get microneedling? A clinically reviewed guide to contraindications, temporary pauses and physician referral.",
    topic: microneedlingTopic,
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1600&q=82",
    imageAlt: "Dermatology consultation illustrating a safety assessment before microneedling",
    readMinutes: 7,
    date: publishDate,
    category: microneedlingTopic,
    author: authorName,
    authorCredentials: credentials,
    reviewedDate: publishDate,
    directAnswer: "Microneedling is not appropriate for everyone or every stage of skin healing. Active infection, inflamed disease, certain medicines, abnormal scarring history and uncontrolled medical conditions need clinical assessment; the safest plan may be to postpone, modify or choose an alternative treatment.",
    decisionRows: [{"concern":"Absolute concern","typicalPlan":"Active infection or suspicious lesion","clinicalNote":"Do not needle; arrange medical assessment."},{"concern":"Relative concern","typicalPlan":"Eczema flare, pregnancy, uncontrolled diabetes","clinicalNote":"Individual risk–benefit discussion is needed."},{"concern":"Temporary pause","typicalPlan":"Recent procedures or barrier injury","clinicalNote":"Resume only after clinician clearance."}],
    clinicalWarning: "Seek urgent clinical advice for worsening pain, spreading redness, pus, blistering, fever, facial swelling, an allergic reaction, or a herpes/cold-sore flare after treatment.",
    faqs: [
      { question: "How many microneedling sessions will I need?", answer: "Session number depends on the concern, diagnosis, device and response. Your clinician should set expectations after assessing your skin rather than promising a fixed result." },
      { question: "Is microneedling safe for brown or dark skin?", answer: "It can be considered with a tailored plan, careful inflammation control and pigmentation-risk counselling. A history of PIH or keloid scarring should be discussed before treatment." },
      { question: "When should I contact my clinician after microneedling?", answer: "Contact the treating clinic promptly for symptoms that are worsening rather than settling, including spreading redness, pus, blisters, fever, severe swelling or a herpes flare." },
      { question: "Can I use active skincare after microneedling?", answer: "Avoid retinoids, exfoliating acids and other potentially irritating actives until your treating clinician says it is appropriate to restart them." }
    ],
    keyTakeaways: ["Microneedling is not suitable for every skin condition, medication, or stage of healing.","Active infection, inflammation, certain medicines, and a history of poor healing require clinical assessment first.","Pausing or choosing another option is a safety decision, not a setback."],
    sections: [
      {
        id: "introduction",
        title: "Microneedling is safe — but not for everyone",
        paragraphs: [
          "Microneedling is one of the safest skin renewal treatments available — it works for almost every skin type and tone, including brown and South Asian skin. But almost every is not everyone. Certain health conditions, medications, and skin situations make microneedling risky. Here is the complete, honest list of microneedling contraindications — so you can protect your skin before spending your money.",
        ],
      },
      {
        id: "active-acne",
        title: "1. Active acne breakouts",
        paragraphs: [
          "This surprises people: microneedling treats acne scars, not active acne. Needling over inflamed pimples spreads bacteria across your face, causing more breakouts — and potentially new scars. The rule is to wait until breakouts are controlled (your dermatologist may prescribe treatment first), then start microneedling for the scars.",
        ],
      },
      {
        id: "skin-infections",
        title: "2. Active skin infections or cold sores",
        paragraphs: [
          "Any infection on or near the treatment area — bacterial, fungal, or viral (cold sores, warts) — means no needling. Needles can spread the infection across your face. Tell your provider if you get cold sores; they may prescribe preventive antiviral medication.",
        ],
      },
      {
        id: "eczema-psoriasis-rosacea",
        title: "3. Eczema, psoriasis, or rosacea flare-ups",
        paragraphs: [
          "Needling inflamed or broken skin worsens these conditions. If your eczema, psoriasis, or rosacea is flaring on the treatment area, wait until it's calm and get clearance from your dermatologist.",
        ],
      },
      {
        id: "keloid-prone",
        title: "4. Keloid-prone skin",
        paragraphs: [
          "If you form raised, thick keloid scars (common after injuries, piercings, or surgery in some families), microneedling carries a real risk of triggering keloids. Some providers treat keloid-prone patients with very shallow depth and caution — but if you have a personal or family history of keloids, get a dermatologist's assessment first.",
        ],
      },
      {
        id: "blood-disorders",
        title: "5. Blood disorders or blood-thinning medication",
        paragraphs: [
          "Conditions like hemophilia, or medications such as warfarin, aspirin, and other anticoagulants, increase bruising and bleeding risk from needling. Always disclose your medications at consultation.",
        ],
      },
      {
        id: "isotretinoin",
        title: "6. Recent isotretinoin (Accutane/Roaccutane) use",
        paragraphs: [
          "Isotretinoin dramatically dries and thins skin, increasing scarring risk from needling. Standard guidance: wait at least six months after finishing isotretinoin before microneedling. If you're currently taking it, this treatment is off the table.",
        ],
      },
      {
        id: "pregnancy",
        title: "7. Pregnancy and breastfeeding",
        paragraphs: [
          "Microneedling itself isn't well-studied in pregnancy, and combined treatments (like PRP or numbing medications) add unknowns. Most reputable clinics in Pakistan decline to treat pregnant or breastfeeding women — it's simply not worth the risk. Wait until after weaning.",
        ],
      },
      {
        id: "immunity",
        title: "8. Chemotherapy, radiation, or compromised immunity",
        paragraphs: [
          "If you're undergoing cancer treatment, or you have a condition or take medication that weakens your immune system, healing capacity is reduced and infection risk rises. Microneedling should wait until your medical team clears you.",
        ],
      },
      {
        id: "diabetes",
        title: "9. Diabetes (uncontrolled)",
        paragraphs: [
          "Uncontrolled diabetes slows skin healing and raises infection risk. Well-controlled diabetic patients can often proceed with their doctor's approval — but uncontrolled blood sugar means waiting.",
        ],
      },
      {
        id: "recent-skin-trauma",
        title: "10. Recent sunburn, waxing, or laser treatment",
        paragraphs: [
          "Skin that's sunburned, freshly waxed or threaded, or recently lasered is already inflamed. Needling on top increases PIH (dark marks) risk — especially in brown skin. Wait one to two weeks and let skin settle.",
        ],
      },
      {
        id: "poor-healing",
        title: "11. History of poor or abnormal wound healing",
        paragraphs: [
          "Any history of abnormal scarring or slow healing needs a dermatologist's assessment before needling.",
        ],
      },
      {
        id: "skin-cancer",
        title: "12. Active skin cancer or suspicious moles in the area",
        paragraphs: [
          "Never needle over suspicious lesions or diagnosed skin cancers. A provider should examine the area first.",
        ],
      },
      {
        id: "soft-contraindications",
        title: "Soft contraindications: tell your provider anyway",
        paragraphs: [
          "Some situations don't rule out microneedling but must be disclosed: recently used retinoids, strong acids, or bleaching creams (pause five to seven days); Botox or fillers in the last two to four weeks (needling can disturb them); herpes or cold sore history (preventive medication may be needed); very sensitive or reactive skin (start with shallow depth).",
        ],
      },
      {
        id: "questions-to-ask",
        title: "Questions to ask at your consultation",
        paragraphs: [
          "First: are you a certified dermatologist or licensed aesthetician? Second: what device and needle depth will you use for my skin? Third: is my skin ready, or should I wait for any reason? Fourth: what happens if I develop a complication? A good clinic will happily turn you away if you're not a candidate. A clinic that treats everyone who pays is a red flag.",
        ],
      },
      {
        id: "next-steps",
        title: "Safe for you? Your next steps",
        paragraphs: [
          "If none of the above apply to you, microneedling is likely a great fit — including for dark and brown skin tones. Start by reading the complete pillar guide (Microneedling: Benefits, Sessions, Recovery and Results), the pigmentation safety guide for South Asian skin (Is Microneedling Safe for Dark Skin?), and the aftercare plan to protect your results (Microneedling Aftercare: The First 7 Days).",
        ],
      },
      {
        id: "faqs",
        title: "Frequently asked questions",
        paragraphs: [
          "Can I get microneedling while taking antidepressants or blood pressure medicine? Most everyday medications are fine — but disclose everything at consultation; only blood thinners and isotretinoin are major concerns.",
          "Can teenagers get microneedling? Reputable clinics generally treat scars in older teens only with parental consent and dermatologist approval, and never over active acne.",
          "What if I have a small pimple on treatment day? Providers typically reschedule or simply avoid needling directly over it — ask rather than hope they'll skip it.",
        ],
      },
      {
        id: "related-reading",
        title: "Related microneedling guidance",
        paragraphs: ["Use the [complete microneedling guide](/articles/microneedling-benefits-sessions-recovery-results) for treatment basics, review [brown-skin safety considerations](/articles/is-microneedling-safe-for-dark-skin), and learn the [first-week aftercare plan](/articles/microneedling-aftercare-first-7-days)."],
      },
    ],
    references: sharedReferences,
  };

export default article;
