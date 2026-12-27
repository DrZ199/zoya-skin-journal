import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "chemical-peel-burns-pih-complications-triage",
  title: "Chemical Peel Burns & PIH: Clinical Triage Guide (2026)",
  seoTitle: "Chemical Peel Burns & PIH Triage (2026) | Dr. Zoya",
  primaryKeyword: "chemical peel burns pih treatment",
  excerpt: "A physician clinical triage protocol for chemical peel complications: differentiating frost from burns, acute first-aid management, barrier resuscitation…",
  topic: "Chemical Peels & Resurfacing",
  category: "Treatments",
  image: "/images/journal/chemical-peel-burns-pih-complications-triage-hero.webp",
  imageAlt: "AI-generated editorial illustration: Gloved clinician examining facial irritation",
  imageWidth: 1200,
  imageHeight: 630,
  readMinutes: 9,
  date: "December 6, 2026",
  directAnswer: "If an unexpected chemical peel burn occurs, immediately terminate the reaction by irrigating with copious saline or water, followed by chemical neutralization if glycolic acid was used. For acute partial-thickness chemical injuries, do not pick, debride, or apply harsh actives. Apply sterile physiological barrier ointment, maintain occlusive moisture, manage inflammation with short-course topical corticosteroids under medical supervision, and introduce tyrosinase inhibitors only after full re-epithelialization.",
  decisionRows: [
    {
      concern: "Acute Over-Peeling / First-Degree Chemical Burn (Erythema, severe stinging)",
      typicalPlan: "Immediate cool saline compresses, bland petrolatum ointment, oral anti-inflammatories, pause all actives",
      clinicalNote: "Barrier is compromised but epidermal integrity is intact; avoid fragrance, acids, and retinoids entirely"
    },
    {
      concern: "Second-Degree Chemical Injury (Blistering, oozing, coagulative necrosis)",
      typicalPlan: "Urgent in-clinic medical assessment, sterile hydrogel/petrolatum dressing, prophylactic oral antivirals/antibiotics",
      clinicalNote: "Never puncture or debride blisters; intact roofs provide a sterile biological dressing preventing scars"
    },
    {
      concern: "Delayed Post-Inflammatory Hyperpigmentation (Dark brown/slate-grey patches 2–4 wks post)",
      typicalPlan: "Topical tranexamic acid, azelaic acid 15–20%, mineral SPF 50+ with iron oxides; avoid aggressive re-peeling",
      clinicalNote: "Aggressive resurfacing of existing PIH worsens pigment deposition; low-and-slow suppression is mandatory"
    }
  ],
  clinicalWarning: "Seek urgent in-person medical assessment for extensive blistering, skin sloughing, severe intensifying pain, white or grey waxy skin changes, or signs of bacterial infection (purulent exudate, golden honey-colored crusting, spreading warmth, or fever). Never debride or peel detached skin sheets; forced premature desquamation exposes raw papillary dermis, guaranteeing hypertrophic scarring and refractory hyperpigmentation.",
  keyTakeaways: [
    "Differentiate true frosting (protein coagulation in papillary dermis) from pseudo-frosting (salicylic acid surface powder).",
    "Acute first-aid requires immediate flushing with cool water or saline and continuous occlusive protection with bland petrolatum.",
    "Do not apply ice, essential oils, aloe vera with fragrance, or harsh topical actives to chemical-burned skin.",
    "Post-inflammatory hyperpigmentation (PIH) requires patient, multi-target tyrosinase inhibition and iron-oxide photoprotection over 3 to 12 months."
  ],
  sections: [
    {"id":"chemical-peels-cluster","title":"Explore the chemical peels and melasma guides","paragraphs":["- [Chemical peel depths and safety](/articles/chemical-peels-depths-acids-guide)\n- [Pre-peel priming](/articles/pre-peel-priming-tyrosinase-inhibitors-protocol)"]},
    {
      id: "classifying-peel-complications",
      title: "Classifying Chemical Peel Complications: Depth & Injury Grading",
      paragraphs: [
        "In dermatological chemical resurfacing, complications range from expected transient side effects to severe partial-thickness chemical burns. Accurate clinical classification is essential for selecting the appropriate medical intervention.",
        "**Grade I: Excessive Superficial Erythema & Prolonged Irritation:** The acid penetrates into the viable lower epidermis. Manifests as intense, sunburn-like erythema, tight dry skin, and prolonged stinging lasting beyond 48 hours. The epidermal basement membrane remains intact.",
        "**Grade II: Superficial Partial-Thickness Chemical Burn:** Acid penetrates through the dermal-epidermal junction into the papillary dermis. Characterized by focal blistering (bullae), epidermal erosion, weeping serous fluid, and pinpoint oozing. The risk of subsequent post-inflammatory dyschromia is high.",
        "**Grade III: Deep Partial-Thickness to Full-Thickness Injury:** Rare with superficial acids, but occurs when high-concentration TCA (≥50%) or phenol pooling goes unmonitored. Manifests as porcelain-white or greyish-brown leathery necrosis, complete loss of sensation due to superficial nerve ending destruction, and delayed re-epithelialization (>21 days) with a high probability of atrophic or keloidal scarring.",
        "**Frosting vs. Pseudo-Frosting:** Clinicians and patients must distinguish between true protein frosting (denaturation of keratin and dermal proteins, indicating penetration into the papillary dermis) and the pseudo-frosting seen with salicylic acid (which is simply the harmless precipitation of white salicylic crystals on the skin surface that wipes away effortlessly with wet gauze)."
      ]
    },
    {
      id: "acute-first-aid-protocol",
      title: "Acute First-Aid Protocol: Immediate In-Clinic & Home Action",
      paragraphs: [
        "If a patient experiences an acute burning reaction at home or in an unmonitored setting, immediate and structured first aid must be initiated.",
        "**1. Terminate the Chemical Reaction:** Flush the affected skin immediately with copious amounts of cool, clean running water or sterile saline for a continuous 15 to 20 minutes. If the agent was glycolic acid or an AHA and neutralization was missed, water dilutes the acid concentration and restores physiological pH.",
        "**2. Avoid Common Home-Remedy Mistakes:** Never apply ice cubes directly to chemically burned skin, as extreme vasoconstriction and ice-induced tissue necrosis compound the existing thermal-chemical injury. Avoid raw honey, essential oils, high-fragrance aloe vera gels, or home-made poultices, which provoke allergic contact dermatitis and introduce bacterial contamination.",
        "**3. Establish Sterile Moisture Occlusion:** After gentle blotting with sterile gauze, apply a generous layer of sterile white petrolatum or medical-grade barrier ointment. Moist wound healing accelerates keratinocyte migration across the wound bed by up to 50% compared to allowing open scab formation.",
        "**4. Protect Blister Roofs:** If bullae (blisters) form, leave them strictly intact. The blister roof is the body's natural sterile biological dressing. If a blister becomes tense and painful, it should only be decompressed by a medical professional using a sterile needle, leaving the overlying skin roof intact to cover the raw dermis."
      ]
    },
    {
      id: "medical-wound-care",
      title: "Physician-Supervised Wound Care & Infection Prevention",
      paragraphs: [
        "Once acute first aid has stabilized the skin, medical management focuses on controlling inflammation and preventing microbial superinfections.",
        "**Controlling Acute Inflammation:** Under clinical supervision, a short, pulsed course of a low-to-mid potency non-fluorinated topical corticosteroid (such as hydrocortisone butyrate 0.1% or methylprednisolone aceponate) may be applied for 48 to 72 hours only. This dampens the acute surge of leukotrienes and prostaglandins, protecting basal melanocytes from inflammatory hyperactivity. Prolonged topical steroid use is strictly avoided to prevent cutaneous atrophy and steroid-induced rosacea.",
        "**Preventing Bacterial Superinfection:** Chemically denuded skin is highly vulnerable to Staphylococcus aureus and Streptococcus pyogenes. If crusting or weeping develops, topical non-sensitizing antimicrobial ointments (such as mupirocin) or oral cephalosporins may be prescribed. Over-the-counter neomycin ointments must be avoided due to exceptionally high rates of allergic contact dermatitis.",
        "**Herpetic Reactivation Triage:** A sudden eruption of grouped, exquisitely painful micro-vesicles on an erythematous base indicates herpes simplex virus (HSV) reactivation. Oral valacyclovir (1g twice daily for 7 to 10 days) must be initiated immediately to prevent widespread cutaneous dissemination (eczema herpeticum or Kaposi's varicelliform eruption)."
      ]
    },
    {
      id: "post-inflammatory-hyperpigmentation",
      title: "Managing Post-Inflammatory Hyperpigmentation (PIH)",
      paragraphs: [
        "Post-inflammatory hyperpigmentation (PIH) is the most common delayed sequela of a chemical peel complication, typically becoming noticeable 2 to 4 weeks after the acute injury has closed.",
        "**Do Not Re-Peel:** The most disastrous clinical mistake is attempting to 'peel away' early PIH with another chemical peel or aggressive resurfacing laser. This introduces fresh inflammatory trauma to newly sensitized melanocytes, locking the patient into a cycle of worsening hyperpigmentation.",
        "**The Multi-Target Pigment Protocol:** Once the skin is re-epithelialized and erythema has resolved, a gentle pigment suppression protocol is deployed:",
        "• **Morning:** Topical tranexamic acid (3–5%) + Azelaic acid (10–15%) + Mineral sunscreen containing zinc oxide and iron oxides. Iron oxides are critical because they block high-energy visible (HEV) blue light, which drives persistent hyperpigmentation in melanin-rich skin.",
        "• **Evening:** Niacinamide (4–5%) to block melanosome transfer, paired with alpha-arbutin, licorice root extract (glabridin), and a physiological ceramide barrier moisturizer.",
        "• **Timeline:** Epidermal PIH resolves with dedicated care over 3 to 6 months. Dermal PIH (where pigment has fallen into melanophages in the papillary dermis) requires 6 to 12 months of patient, non-inflammatory medical management."
      ]
    },
    {
      id: "warning-signs",
      title: "When to Consult Your Physician",
      paragraphs: [
        "Seek immediate, same-day in-person medical evaluation if you observe any of the following emergency signs: extensive skin sloughing, blisters covering more than the size of a coin, severe or worsening facial pain, chills, or fever.",
        "Signs of acute infection include spreading, tender redness around a wound, yellow honey-colored crusts, oozing cloudy pus, or clustered painful blisters. These require prescription systemic therapy.",
        "If areas of your skin heal with a raised, thickened, firm pink texture (hypertrophic scar formation) or persistent ivory-white pallor (hypopigmentation / loss of melanocytes), consult a dermatology specialist immediately. Early intervention with vascular lasers, silicone gel sheets, and intralesional therapies significantly improves outcomes."
      ]
    },
    {
      id: "educational-resources",
      title: "Further Reading and Educational Resources",
      paragraphs: [
        "Understanding cutaneous wound healing ensures informed, patient-centered decisions after chemical resurfacing. Read our [Pillar Guide to Chemical Peel Depths and Safety](/articles/chemical-peels-depths-acids-guide), our protocol on [Pre-Peel Priming & Tyrosinase Inhibition](/articles/pre-peel-priming-tyrosinase-inhibitors-protocol), and our comparative analysis of [Chemical Peels vs Microneedling vs Laser](/articles/chemical-peels-vs-microneedling-vs-laser-comparison).",
        "Learn more about [post-inflammatory hyperpigmentation management](/conditions/post-inflammatory-hyperpigmentation) or read [Dr. Zoya Arshad's clinical review standards](/about)."
      ]
    }
  ],
  faqs: [
    {
      question: "How can I tell the difference between normal chemical peeling and an actual burn?",
      answer: "Normal peeling produces light, dry flaking or micro-exfoliation with mild pinkness that feels like a light sunburn, resolving within 3 to 7 days. A chemical burn involves intense, burning pain lasting beyond 24 hours, persistent oozing, skin erosion, blistering, deep purplish erythema, or grey-white discoloration of the skin."
    },
    {
      question: "Should I put aloe vera or coconut oil on a chemical peel burn?",
      answer: "No. Commercial aloe vera gels frequently contain fragrances, alcohol, and preservatives that can provoke severe allergic contact dermatitis on compromised skin. Coconut oil is highly occlusive and comedogenic, which can trap heat, clog follicles, and promote folliculitis. The safest first-aid dressing is pure, fragrance-free medical white petrolatum."
    },
    {
      question: "Can post-inflammatory hyperpigmentation (PIH) from a peel burn be cured?",
      answer: "Epidermal PIH almost always fades completely with time, consistent daily broad-spectrum sun protection, and physician-prescribed tyrosinase inhibitors (such as azelaic acid, tranexamic acid, and alpha-arbutin) over 3 to 6 months. Dermal PIH takes longer (6 to 12 months) but responds well to non-inflammatory, patient pigment management."
    },
    {
      question: "What should I do if I accidentally pulled off peeling skin too early?",
      answer: "Prematurely tearing away desquamating skin creates a micro-erosion on newly forming epidermis. Immediately cleanse the area gently with sterile saline, apply a generous layer of bland petrolatum ointment, cover with a hydrocolloid or non-stick dressing if necessary, and protect it strictly from UV light. Do not apply active serums until the area has fully re-epithelialized."
    }
  ],
  references: [
    "Fischer TC, Perosino E, Poli F, Viera MS, Dreno B. Chemical peels in aesthetic dermatology: an update 2010. J Eur Acad Dermatol Venereol. 2010;24(3):281-292. https://doi.org/10.1111/j.1468-3083.2009.03409.x",
    "Brody HJ. Complications of chemical peeling. J Dermatol Surg Oncol. 1989;15(9):1010-1019. https://doi.org/10.1111/j.1524-4725.1989.tb03186.x",
    "Callender VD, St Surin-Lord S, Davis EC, Maclin M. Postinflammatory hyperpigmentation: etiologic and therapeutic considerations. Am J Clin Dermatol. 2011;12(2):87-99. https://doi.org/10.2165/11536930-000000000-00000",
    "Khunger N. Complications of chemical peels. In: Step by Step Chemical Peels. Jaypee Brothers Medical Publishers; 2014:148-158 — https://pubmed.ncbi.nlm.nih.gov/?term=Khunger%20N.%20Complications%20of%20chemical%20peels.%20In%3A%20Step%20by%20Step%20Chemical%20Peels.%20Jaypee%20Brothers%20Medical%20Publishers%3B%202014%3A148-158."
  ]
};

export default article;
