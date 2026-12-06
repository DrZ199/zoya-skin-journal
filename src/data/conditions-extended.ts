// Condition Extensions — Phase 2 clinical overlays for the skin library.
//
// This file ADDS optional clinical fields to each existing SkinCondition
// (from @/data/conditions) WITHOUT modifying conditions.ts. Each extension
// attaches a Fitzpatrick-aware safety rating, an avoid list, a differential
// diagnosis block, and a tiered three-step clinical pathway.
//
// Authored for Fitzpatrick III–VI (melanin-rich skin).
// Educational content — not a diagnosis or prescription.

import type { SkinCondition } from "@/data/conditions";

export type FitzpatrickSafetyRating =
  | "Low PIH Risk"
  | "Moderate PIH Risk"
  | "High PIH Risk";

export interface ConditionExtension {
  slug: string;
  fitzpatrickSafetyRating?: FitzpatrickSafetyRating;
  whatToAvoid: string[];
  differentialDiagnosis: { condition: string; distinction: string }[];
  tieredClinicalPathway: { step: string; title: string; description: string }[];
}

/**
 * A SkinCondition merged with its ConditionExtension — the full clinical
 * record rendered on the dedicated /conditions/$slug page.
 */
export type ConditionWithExtension = SkinCondition & ConditionExtension;

export const conditionExtensions: Record<string, ConditionExtension> = {
  "atopic-eczema": {
    "slug": "atopic-eczema",
    "whatToAvoid": [
      "Avoid fragranced scrubs and unprescribed steroid mixtures."
    ],
    "differentialDiagnosis": [
      {
        "condition": "Contact dermatitis",
        "distinction": "A reaction concentrated where a product touches the skin can suggest contact allergy or irritation."
      }
    ],
    "tieredClinicalPathway": [
      {
        "step": "Step 1",
        "title": "Map the flares",
        "description": "Note which areas itch, what touches them and whether sleep is affected."
      },
      {
        "step": "Step 2",
        "title": "Agree a flare plan",
        "description": "Ask what to apply to each site and when to step down."
      },
      {
        "step": "Step 3",
        "title": "Review recurring symptoms",
        "description": "Discuss frequent relapses and signs of infection."
      }
    ]
  },
  "seborrhoeic-dermatitis": {
    "slug": "seborrhoeic-dermatitis",
    "whatToAvoid": [
      "Avoid picking scale or using a potent steroid on the face without advice."
    ],
    "differentialDiagnosis": [
      {
        "condition": "Scalp psoriasis",
        "distinction": "Thicker, more sharply defined plaques can extend beyond the hairline; a clinician can distinguish overlapping patterns."
      }
    ],
    "tieredClinicalPathway": [
      {
        "step": "Step 1",
        "title": "Check the distribution",
        "description": "Look for scale beyond the scalp, particularly around the brows and ears."
      },
      {
        "step": "Step 2",
        "title": "Choose site-specific care",
        "description": "Scalp shampoos and facial treatments have different directions."
      },
      {
        "step": "Step 3",
        "title": "Plan for recurrence",
        "description": "Review how often maintenance treatment is needed."
      }
    ]
  },
  "milia": {
    "slug": "milia",
    "whatToAvoid": [
      "Avoid extracting eyelid bumps yourself or applying strong exfoliants near the eye."
    ],
    "differentialDiagnosis": [
      {
        "condition": "Closed comedones",
        "distinction": "Acne whiteheads tend to occur alongside other blocked pores or inflamed spots."
      }
    ],
    "tieredClinicalPathway": [
      {
        "step": "Step 1",
        "title": "Identify the bump",
        "description": "An examination can separate milia from other eyelid lesions."
      },
      {
        "step": "Step 2",
        "title": "Consider observation",
        "description": "Small asymptomatic cysts often need no intervention."
      },
      {
        "step": "Step 3",
        "title": "Discuss removal",
        "description": "If one persists and bothers you, ask about clinician-performed extraction."
      }
    ]
  },
  "alopecia-areata": {
    "slug": "alopecia-areata",
    "whatToAvoid": [
      "Avoid caustic hair-growth remedies on bare skin."
    ],
    "differentialDiagnosis": [
      {
        "condition": "Scalp ringworm",
        "distinction": "Scale, broken hairs or a tender swollen patch can indicate infection, especially in a child."
      }
    ],
    "tieredClinicalPathway": [
      {
        "step": "Step 1",
        "title": "Examine the patch",
        "description": "Hair and scalp findings guide the diagnosis."
      },
      {
        "step": "Step 2",
        "title": "Discuss options",
        "description": "Extent, age and personal preference shape treatment."
      },
      {
        "step": "Step 3",
        "title": "Track regrowth",
        "description": "Compare photographs over time and report new areas."
      }
    ]
  },
  "vitiligo": {
    "slug": "vitiligo",
    "whatToAvoid": [
      "Avoid unregulated bleaching creams and intentional tanning."
    ],
    "differentialDiagnosis": [
      {
        "condition": "Post-inflammatory hypopigmentation",
        "distinction": "Lighter areas may follow eczema or injury and often retain some pigment."
      }
    ],
    "tieredClinicalPathway": [
      {
        "step": "Step 1",
        "title": "Confirm the pattern",
        "description": "Examination can distinguish complete pigment loss from partial lightening."
      },
      {
        "step": "Step 2",
        "title": "Choose a goal",
        "description": "Discuss stabilisation, repigmentation or camouflage according to your preferences."
      },
      {
        "step": "Step 3",
        "title": "Review change",
        "description": "Photographs taken in the same light can document spread or pigment return."
      }
    ]
  },
  "traction-alopecia": {
    "slug": "traction-alopecia",
    "whatToAvoid": [
      "Avoid tight styling over an already tender or thinning hairline."
    ],
    "differentialDiagnosis": [
      {
        "condition": "Alopecia areata",
        "distinction": "Smooth round patches can develop away from areas under tension."
      }
    ],
    "tieredClinicalPathway": [
      {
        "step": "Step 1",
        "title": "Relieve tension",
        "description": "Change the style that pulls on the affected site."
      },
      {
        "step": "Step 2",
        "title": "Assess the follicles",
        "description": "A scalp examination can identify inflammation or signs of scarring."
      },
      {
        "step": "Step 3",
        "title": "Follow the hairline",
        "description": "Photograph the same area over time and review persistent thinning."
      }
    ]
  },
  // ───────────────────────── PIGMENTATION & MELANIN ─────────────────────────
  melasma: {
    slug: "melasma",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "Steroid bleaching creams without prescription",
      "Aggressive physical scrubs and abrasive exfoliation",
      "DIY high-strength chemical peels purchased online",
      "Unprotected sun and visible light exposure without tinted SPF",
    ],
    differentialDiagnosis: [
      {
        condition: "Ochronosis",
        distinction:
          "Ochronosis causes blue-black discoloration from chronic hydroquinone overuse; melasma is brown-grey, symmetrical, and hormonally driven.",
      },
      {
        condition: "Post-inflammatory hyperpigmentation",
        distinction:
          "PIH follows a discrete inflammatory event in a localised shape; melasma is symmetrical across sun-exposed facial zones and tied to hormonal triggers.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Tinted mineral SPF 50+ with iron oxides reapplied every 3–4 hours, a gentle non-stripping cleanser, and a tyrosinase inhibitor (azelaic acid or kojic acid) introduced gradually on intact, non-irritated skin.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Low-fluence Q-switched or picosecond Nd:YAG laser, mandelic or lactic acid peels, or microneedling with tranexamic acid infusion — every modality selected and patch-tested for Fitzpatrick III–VI to avoid rebound pigment.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Lifelong tinted SPF, intermittent topical brighteners on a rotating schedule, and biannual clinical review. Melasma recurs without disciplined sun, heat, and hormonal management.",
      },
    ],
  },
  "post-inflammatory-hyperpigmentation": {
    slug: "post-inflammatory-hyperpigmentation",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "Picking, popping, or squeezing acne and bumps",
      "Ablative lasers and deep chemical peels on melanin-rich skin",
      "Harsh physical exfoliation, loofahs, and rotating brushes",
      "Hot waxing and abrasive threading over active or healing marks",
    ],
    differentialDiagnosis: [
      {
        condition: "Melasma",
        distinction:
          "Melasma is symmetrical, sun-distributed, and hormonally driven; PIH follows a discrete inflammatory event in any shape and location.",
      },
      {
        condition: "Atrophic scarring",
        distinction:
          "Scars are textural depressions in the skin; PIH is flat pigment with completely normal skin texture.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Cease all actives while inflammation is ongoing; apply a ceramide moisturiser and tinted mineral SPF 50+ to prevent the marks from deepening. Treat the underlying cause (acne, eczema) first.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Once inflammation has fully resolved, microneedling (mechanical, no heat) or superficial mandelic/lactic acid peels accelerate pigment clearance safely in Fitzpatrick III–VI.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Azelaic acid and vitamin C morning serum for 3–6 months, daily tinted SPF, and proactive treatment of any new inflammatory lesion to prevent fresh PIH.",
      },
    ],
  },
  "sun-spots-solar-lentigines": {
    slug: "sun-spots-solar-lentigines",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "532nm KTP laser on Fitzpatrick IV–VI (carries high PIH risk)",
      "At-home high-strength acid peels and 'spot bleaching' gels",
      "Cryotherapy without experienced assessment on darker skin",
      "Tanning beds and deliberate unprotected sun exposure",
    ],
    differentialDiagnosis: [
      {
        condition: "Melasma",
        distinction:
          "Melasma is patchy and bilateral across sun-exposed zones; solar lentigines are discrete, well-defined macules on chronically photo-exposed sites.",
      },
      {
        condition: "Lentigo maligna",
        distinction:
          "Lentigo maligna has irregular borders and colour variation within the lesion; any changing or multi-coloured spot needs urgent dermatology review to rule out melanoma.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Daily mineral SPF 50+, a morning vitamin C serum, and a gentle retinol introduced gradually to support cell turnover without irritating melanin-rich skin.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Picosecond laser or low-fluence Q-switched Nd:YAG (both safer for Fitzpatrick III–VI); superficial mandelic or lactic acid peels for diffuse photo-damage.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Lifelong strict sun protection, annual clinical skin checks, and intermittent topical brighteners to prevent recurrence after clearance.",
      },
    ],
  },
  "acanthosis-nigricans": {
    slug: "acanthosis-nigricans",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Aggressive scrubbing or bleaching the affected folds",
      "Over-the-counter high-strength hydroquinone",
      "Self-prescribed 'detox' or whitening supplements",
      "Ignoring the underlying metabolic cause",
    ],
    differentialDiagnosis: [
      {
        condition: "Confluent and reticulated papillomatosis (CARP)",
        distinction:
          "CARP produces reticulated hyperpigmentation on the trunk and neck folds and responds to antimicrobial therapy; AN is velvety and tied to insulin resistance.",
      },
      {
        condition: "Terra firma-forme dermatosis",
        distinction:
          "TFFD mimics AN but wipes off cleanly with an alcohol swab; true acanthosis nigricans does not.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Gentle cleansing, a urea 10% or lactic acid moisturiser to soften thickness, and strict avoidance of friction, scrubs, and bleaching attempts.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Medical assessment for insulin resistance, diabetes, and metabolic syndrome with blood glucose, insulin, and lipid testing; keratolytic treatments and prescription retinoids selected for melanin-rich skin.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Sustained low-glycaemic nutrition, regular cardiovascular and resistance exercise, weight management, and ongoing medical follow-up. The pigmentation improves as the metabolic cause resolves.",
      },
    ],
  },
  "periorbital-hyperpigmentation": {
    slug: "periorbital-hyperpigmentation",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Aggressive peels or lasers in the delicate under-eye area",
      "High-strength retinol applied directly on the lower eyelid",
      "Rubbing the eyes (worsens pigment and triggers allergy)",
      "At-home dermarollers anywhere near the eye",
    ],
    differentialDiagnosis: [
      {
        condition: "Tear-trough hollow (structural shadow)",
        distinction:
          "A shadow from volume loss darkens under overhead lighting; true pigment darkens regardless of light angle. Dermal filler helps the first, not the second.",
      },
      {
        condition: "Allergic shiners",
        distinction:
          "Allergic rhinitis causes venous congestion that gives a dusky hue; treating the underlying allergy resolves the darkening.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Gentle eye-makeup removal, a ceramide eye cream, a caffeine serum for any vascular contribution, allergy management, and sleep elevation with 7–8 hours of sleep.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Hyaluronic acid dermal filler for structural tear-trough hollows, PRP for skin quality, or very-low-strength mandelic acid peels — patch-tested first and only on stable skin.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Consistent sleep, ongoing allergy control, gentle brightening with azelaic or kojic acid at 2%, and tinted SPF around the eyes every morning.",
      },
    ],
  },

  // ───────────────────────── ACNE & TEXTURE ─────────────────────────
  "comedonal-acne": {
    slug: "comedonal-acne",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Picking, squeezing, or self-extracting comedones",
      "Harsh physical scrubs and rotating brush cleansing",
      "Heavy, comedogenic hair, face, and styling products",
      "Layering multiple acne actives without recovery nights",
    ],
    differentialDiagnosis: [
      {
        condition: "Sebaceous hyperplasia",
        distinction:
          "Sebaceous hyperplasia presents as soft, umbilicated yellow papules in older skin; comedones are firm keratin plugs in younger, oilier skin.",
      },
      {
        condition: "Milia",
        distinction:
          "Milia are hard white keratin cysts not associated with follicle plugging; comedones have an open (blackhead) or closed (whitehead) surface.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Non-comedogenic cleanser and moisturiser, daily SPF, and a gentle retinoid (adapalene 0.1%) introduced every other night to normalise follicle shedding.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Professional sterile comedone extraction by a clinician and low-strength salicylic acid peels calibrated for Fitzpatrick III–VI.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Consistent retinoid at maintenance frequency, a salicylic acid cleanser, and biannual review to prevent progression to inflammatory, scarring acne.",
      },
    ],
  },
  "inflammatory-cystic-acne": {
    slug: "inflammatory-cystic-acne",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "Picking, squeezing, or lancing cysts at home",
      "Microneedling or lasers over active cystic acne",
      "Self-prescribed high-dose vitamin B12 or B6 (can worsen acne)",
      "Stopping isotretinoin or any systemic therapy without medical supervision",
    ],
    differentialDiagnosis: [
      {
        condition: "Papulopustular rosacea",
        distinction:
          "Rosacea lacks comedones and centres on the mid-face with flushing triggers; cystic acne has comedones and deep cysts on the jawline, chest, and back.",
      },
      {
        condition: "Folliculitis",
        distinction:
          "Folliculitis is superficial pustules centred on hair follicles, often bacterial or fungal; cystic acne involves deep dermal nodules and cysts.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Gentle non-stripping cleanser, benzoyl peroxide 2.5% (patch-tested first in melanin-rich skin), and a barrier moisturiser. Avoid actives over actively inflamed skin.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Dermatologist-led systemic therapy (oral isotretinoin, hormonal therapy, or oral antibiotics) with monitoring; intralesional steroid injections into painful cysts to prevent scarring.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "After isotretinoin completion, a 6-month wait before any resurfacing treatment; then topical retinoid maintenance, PIH management, and scar revision as needed.",
      },
    ],
  },
  "atrophic-acne-scars": {
    slug: "atrophic-acne-scars",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "At-home dermarollers deeper than 0.3mm",
      "Ablative fractional CO2 laser as first-line on Fitzpatrick IV–VI",
      "Picking scabs after in-clinic resurfacing procedures",
      "Sun exposure during scar treatment (deepens pigment and slows healing)",
    ],
    differentialDiagnosis: [
      {
        condition: "Hypertrophic / keloid scars",
        distinction:
          "Hypertrophic scars stay within the wound boundary and are raised; atrophic scars are depressed below the skin surface. Treatment paths differ significantly.",
      },
      {
        condition: "PIH without scarring",
        distinction:
          "PIH is flat pigment that fades over time; atrophic scars have a textural depression that needs resurfacing, not just brightening.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Daily SPF 50+, retinol once the skin is stable, vitamin C and niacinamide to address co-existing PIH, and barrier repair to prepare skin for in-clinic resurfacing.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Microneedling (3–6 sessions, 4–6 weeks apart) with PRP for melanin-rich skin; subcision for rolling scars; TCA cross for ice pick scars — performed by an experienced clinician.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Ongoing retinoid, strict sun protection, and realistic expectations. A 50–70% visible improvement is a strong result; perfect skin is not the goal.",
      },
    ],
  },
  "enlarged-pores-excess-sebum": {
    slug: "enlarged-pores-excess-sebum",
    fitzpatrickSafetyRating: "Low PIH Risk",
    whatToAvoid: [
      "Stripping astringents and high-strength alcohol toners",
      "Aggressive suction pore-clearing devices",
      "Heavy, occlusive, comedogenic moisturisers",
      "Over-washing (more than twice daily)",
    ],
    differentialDiagnosis: [
      {
        condition: "Sebaceous hyperplasia",
        distinction:
          "Sebaceous hyperplasia shows enlarged, soft, yellow papules with a central umbilication in mature skin; prominent pores are uniform follicular openings across the T-zone.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Gentle gel cleanser, niacinamide 5–10% serum to regulate sebum, salicylic acid 2% (leave-on or wash), and a lightweight non-comedogenic moisturiser — oily skin still needs hydration.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Microneedling to improve perifollicular texture, salicylic acid peels, or low-fluence Nd:YAG for sebum regulation — all well-tolerated in Fitzpatrick III–VI.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Consistent niacinamide and salicylic acid, a weekly clay mask on the T-zone, and daily SPF. Pore appearance reflects both sebum control and surrounding skin firmness over time.",
      },
    ],
  },

  // ───────────────────────── BARRIER & SENSITIVITY ─────────────────────────
  "impaired-skin-barrier": {
    slug: "impaired-skin-barrier",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Layering multiple actives (retinol, vitamin C, acids, bleaching creams)",
      "Hot water and foaming sulfate cleansers",
      "Physical scrubs and rotating cleansing brushes",
      "Fragranced and essential-oil products",
    ],
    differentialDiagnosis: [
      {
        condition: "Rosacea",
        distinction:
          "Rosacea includes persistent central facial redness, flushing, and triggers like heat; barrier damage is diffuse stinging and tightness from over-treatment.",
      },
      {
        condition: "Contact dermatitis",
        distinction:
          "Dermatitis is a reaction to a specific allergen or irritant with a defined exposure history; barrier damage is cumulative over-exfoliation without a single trigger.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Stop all actives for 2–4 weeks; use a gentle low-pH cleanser, a ceramide moisturiser applied to damp skin, hyaluronic acid serum, and lukewarm water only.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Barrier infusion facial with hyaluronic acid, ceramides, and peptides; LED red light therapy to calm inflammation; a very gentle hydrating lactic peel once skin is stable.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Reintroduce one active at a time at low strength with scheduled recovery nights, and prioritise barrier care as the foundation of any pigmentation plan in melanin-rich skin.",
      },
    ],
  },
  "contact-dermatitis": {
    slug: "contact-dermatitis",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "Bleaching creams during or immediately after a dermatitis episode",
      "Re-exposure to the identified trigger (fragrance, preservative, metal)",
      "Hot water and harsh soaps on affected skin",
      "Self-mixed 'natural' DIY skincare with essential oils",
    ],
    differentialDiagnosis: [
      {
        condition: "Atopic dermatitis (eczema)",
        distinction:
          "Atopic dermatitis is chronic and atopic-trait linked with a flexural distribution and personal/family history; contact dermatitis maps to the area of allergen contact.",
      },
      {
        condition: "Rosacea",
        distinction:
          "Rosacea is central facial with flushing triggers like heat and spicy food; contact dermatitis appears where the substance touched the skin and is intensely itchy.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Identify and remove the trigger, switch to fragrance-free ceramide skincare, apply cool compresses for itching, and use a short clinician-prescribed topical steroid if needed.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Patch testing by a dermatologist to identify allergens in allergic contact dermatitis; ingredient-avoidance guidance; a barrier-repair skincare consultation.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Lifelong avoidance of confirmed allergens, a minimal fragrance-free routine, and prompt treatment of any flare to prevent PIH in melanin-rich skin.",
      },
    ],
  },
  "dehydrated-vs-dry-skin": {
    slug: "dehydrated-vs-dry-skin",
    fitzpatrickSafetyRating: "Low PIH Risk",
    whatToAvoid: [
      "Foaming sulfate cleansers and hot water",
      "Over-application of retinoids and exfoliating acids",
      "Excessive caffeine and alcohol",
      "Skipping moisturiser on oily-feeling skin",
    ],
    differentialDiagnosis: [
      {
        condition: "Impaired skin barrier",
        distinction:
          "Barrier damage involves stinging on product application and visible inflammation; dehydration is tightness and dullness without inflammation or stinging.",
      },
      {
        condition: "Hypothyroidism",
        distinction:
          "Systemic dryness with fatigue, cold intolerance, and hair changes needs blood testing; skin-only dryness is local and not accompanied by systemic symptoms.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Hydrating serum (hyaluronic acid, glycerin) applied to damp skin, sealed with a ceramide moisturiser; a gentle non-foaming cleanser; 2–2.5 litres of water daily.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Hydrating mesotherapy with hyaluronic acid infusion, a superficial lactic acid peel (which is also a humectant), or LED light therapy for radiance.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "A humidifier in dry seasons, consistent humectant layering under moisturiser, and avoidance of over-cleansing. Re-evaluate hydration needs each season.",
      },
    ],
  },

  // ───────────────────────── VASCULAR & REDNESS ─────────────────────────
  rosacea: {
    slug: "rosacea",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Topical steroids on the face (cause steroid-induced rosacea-like dermatitis)",
      "Acne products with benzoyl peroxide on rosacea-prone skin",
      "Spicy foods, hot drinks, and alcohol triggers",
      "Ablative lasers and harsh physical exfoliation",
    ],
    differentialDiagnosis: [
      {
        condition: "Acne vulgaris",
        distinction:
          "Acne has comedones and cysts across the face; papulopustular rosacea lacks comedones and centres on the mid-face with a flushing history.",
      },
      {
        condition: "Seborrhoeic dermatitis",
        distinction:
          "Seborrhoeic dermatitis has greasy scale around the nose and eyebrows; rosacea is diffuse redness and papules without greasy scale.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "A fragrance-free minimal routine, azelaic acid 10–15%, niacinamide to support the barrier, and mineral SPF 50+. Keep a trigger diary to identify personal flares.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Vascular Nd:YAG laser at settings adjusted for melanin-rich skin to treat visible vessels; prescription topical metronidazole or low-dose oral therapy for papulopustular disease.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Lifelong trigger avoidance, gentle skincare, and intermittent laser touch-ups. Rosacea is chronic and progressive, so early ongoing care reduces long-term severity.",
      },
    ],
  },
  "broken-capillaries-telangiectasia": {
    slug: "broken-capillaries-telangiectasia",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Hot showers, saunas, and extreme temperatures",
      "Aggressive squeezing, rubbing, and harsh extraction",
      "Short-wavelength vascular lasers (KTP, pulsed dye) on dark skin",
      "Sun exposure after vascular laser treatment",
    ],
    differentialDiagnosis: [
      {
        condition: "Rosacea-associated telangiectasia",
        distinction:
          "Rosacea includes central facial redness, flushing, and papules; isolated telangiectasia is visible vessels alone without the broader rosacea picture.",
      },
      {
        condition: "Spider naevus",
        distinction:
          "A spider naevus has a central arteriole with radiating vessels that blanch on compression; telangiectasia are linear vessels that do not have a central feeder.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Mineral SPF 50+ daily to prevent new vessel formation, niacinamide to reduce flushing tendency, gentle cleansing, and vitamin C to support vessel wall integrity.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Nd:YAG vascular laser at settings calibrated for Fitzpatrick III–VI; electrocautery for fine individual vessels. Multiple sessions are usually needed.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Strict sun protection and temperature control to prevent new vessels forming, with occasional maintenance laser sessions as needed.",
      },
    ],
  },

  // ───────────────────────── AGING, ELASTICITY & COLLAGEN ─────────────────────────
  "fine-lines-dynamic-wrinkles": {
    slug: "fine-lines-dynamic-wrinkles",
    fitzpatrickSafetyRating: "Low PIH Risk",
    whatToAvoid: [
      "High-strength retinol introduced too aggressively in melanin-rich skin",
      "Sun exposure without SPF (the number-one ageing accelerator)",
      "Smoking and chronic glycation from a high-sugar diet",
      "Repetitive squinting (wear sunglasses and corrective lenses)",
    ],
    differentialDiagnosis: [
      {
        condition: "Dehydration lines",
        distinction:
          "Dehydration causes fine surface lines that improve within days of hydration; true wrinkles persist through hydration and become visible at rest.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Daily mineral SPF 50+, retinol 0.3% introduced twice weekly, a morning vitamin C serum, and a peptide serum to support collagen synthesis.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Botulinum toxin for dynamic lines (safe across all Fitzpatrick types), microneedling with PRP for collagen induction, and superficial peels for tone and texture.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Ongoing retinoid use, daily sun protection, and botulinum toxin every 3–4 months. Early intervention prevents dynamic lines from etching into static wrinkles.",
      },
    ],
  },
  "volume-loss-skin-laxity": {
    slug: "volume-loss-skin-laxity",
    fitzpatrickSafetyRating: "Low PIH Risk",
    whatToAvoid: [
      "Rapid weight loss/gain cycles (accelerate fat pad changes)",
      "Over-correction with filler (looks unnatural)",
      "Smoking and chronic stress (accelerate collagen loss)",
      "Skipping SPF (photoaging compounds volume loss)",
    ],
    differentialDiagnosis: [
      {
        condition: "Facial lipoatrophy (HIV-related or drug-induced)",
        distinction:
          "Drug-induced lipoatrophy causes distinct, often concave facial wasting with a relevant medication history; age-related volume loss is gradual and symmetrical.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Daily SPF, retinol to support collagen, vitamin C and peptide serums, and protein-rich, antioxidant-rich nutrition to support dermal structure.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Hyaluronic acid dermal fillers for cheeks, tear troughs, and temples; biostimulatory treatments; microneedling with PRP. A staged, conservative approach is ideal in melanin-rich skin.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Annual or biannual clinical review, conservative top-ups, and ongoing collagen support. Avoid over-correction — melanin-rich skin shows over-fill more obviously.",
      },
    ],
  },
  "photoaging-elastosis": {
    slug: "photoaging-elastosis",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Ablative fractional lasers as first-line on Fitzpatrick IV–VI",
      "Tanning beds and deliberate sun exposure",
      "Skipping tinted SPF (visible light drives pigment in melanin-rich skin)",
      "High-strength at-home acid peels",
    ],
    differentialDiagnosis: [
      {
        condition: "Chronological ageing",
        distinction:
          "Chronological ageing is uniform and gradual across all skin; photoaging clusters on sun-exposed sites (face, neck, chest, dorsal hands) with mottled pigment and roughness.",
      },
      {
        condition: "Actinic keratosis",
        distinction:
          "Actinic keratoses are rough, scaly patches on sun-damaged skin that can be pre-malignant; any changing or non-healing lesion needs urgent dermatology review.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Tinted mineral SPF 50+ with iron oxides daily, retinol introduced gradually, morning vitamin C, niacinamide, and antioxidant-rich, low-glycaemic nutrition.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Microneedling with PRP for collagen, superficial mandelic or lactic peels, and picosecond laser for pigmentation and texture — all selected for Fitzpatrick III–VI.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Lifelong sun protection, annual skin checks, intermittent retinoid and antioxidant use, and prompt review of any changing lesion on chronically sun-exposed skin.",
      },
    ],
  },

  // ───────────────────────── HAIR & SCALP ─────────────────────────
  "keratosis-pilaris": {
    slug: "keratosis-pilaris",
    fitzpatrickSafetyRating: "Moderate PIH Risk",
    whatToAvoid: [
      "Aggressive physical scrubs and loofahs",
      "Picking or squeezing the bumps (causes perifollicular PIH)",
      "Hot, long showers that strip skin",
      "Skipping moisturiser after cleansing",
    ],
    differentialDiagnosis: [
      {
        condition: "Folliculitis",
        distinction:
          "Folliculitis is inflamed, red, sometimes pustular and itchy; KP is rough, painless, skin-coloured or reddish-brown bumps that do not spread as an infection.",
      },
      {
        condition: "Milia",
        distinction:
          "Milia are superficial white keratin cysts usually on the face; KP is keratin plugs in body hair follicles, mostly on the upper arms and thighs.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Gentle cleansing, lukewarm short showers, and immediate application of a urea 10% or ceramide moisturiser on damp skin to soften keratin plugs.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Salicylic or glycolic acid body peels, prescription urea and lactic acid formulations, or laser hair removal if coarse hair contributes to plugging.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Nightly lactic acid 10–12% body lotion, a weekly salicylic acid body wash, and consistent moisturising. KP improves with consistency and often further with age.",
      },
    ],
  },
  "folliculitis-pseudofolliculitis-barbae": {
    slug: "folliculitis-pseudofolliculitis-barbae",
    fitzpatrickSafetyRating: "High PIH Risk",
    whatToAvoid: [
      "Multi-blade razors and shaving against the grain",
      "Plucking, threading, or waxing the beard line",
      "Tight clothing over affected areas",
      "Squeezing or picking ingrown hairs (causes keloid and PIH)",
    ],
    differentialDiagnosis: [
      {
        condition: "Acne vulgaris",
        distinction:
          "Acne has comedones and cysts across the face; pseudofolliculitis is papules and ingrown hairs along the beard and hair-removal lines without true comedones.",
      },
      {
        condition: "Bacterial folliculitis",
        distinction:
          "Bacterial folliculitis is pustular, spreading, and often needs antibiotics; pseudofolliculitis barbae is mechanical ingrown-hair inflammation that resolves with hair-removal change.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Switch to a single-blade razor or electric clipper, shave with the grain only, apply salicylic acid 2% lotion, and use a glycolic body lotion for existing PIH.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Nd:YAG or diode laser hair removal (safe for Fitzpatrick III–VI) is the most effective long-term solution; an antibacterial wash for any active folliculitis component.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Maintenance laser sessions, ongoing single-blade shaving, and consistent salicylic acid. PFB recurs if the hair-removal method reverts to multi-blade or against-the-grain shaving.",
      },
    ],
  },
  "telogen-effluvium": {
    slug: "telogen-effluvium",
    fitzpatrickSafetyRating: "Low PIH Risk",
    whatToAvoid: [
      "Heavy oiling and harsh scalp scrubbing during active shedding",
      "Self-prescribed hair growth supplements without blood testing",
      "Tight hairstyles that pull on roots",
      "Crash dieting and rapid weight loss",
    ],
    differentialDiagnosis: [
      {
        condition: "Androgenetic alopecia",
        distinction:
          "Androgenetic alopecia is patterned (crown thinning, receding temples) and gradual; telogen effluvium is diffuse shedding across the whole scalp 2–3 months after a trigger.",
      },
      {
        condition: "Alopecia areata",
        distinction:
          "Alopecia areata causes discrete, well-defined bald patches; telogen effluvium is diffuse thinning without bare patches.",
      },
    ],
    tieredClinicalPathway: [
      {
        step: "Step 1",
        title: "Topical barrier prep",
        description:
          "Gentle sulfate-free scalp care, identify and address the trigger, and a comprehensive blood panel — ferritin, vitamin D, B12, TSH, and zinc — to find any deficiency.",
      },
      {
        step: "Step 2",
        title: "In-clinic procedures",
        description:
          "Medical management of identified deficiencies or thyroid dysfunction; topical minoxidil once acute shedding settles; PRP scalp therapy in selected cases after the trigger is addressed.",
      },
      {
        step: "Step 3",
        title: "Long-term maintenance",
        description:
          "Correct nutrition, stress management, gentle scalp care, and patience — regrowth takes 3–6 months after the trigger resolves. Re-evaluate if shedding persists beyond 6 months.",
      },
    ],
  },
};

/**
 * Returns the extension for a given slug, or `undefined` if none exists.
 */
export function getConditionExtension(slug: string): ConditionExtension | undefined {
  return conditionExtensions[slug];
}

/**
 * Merges a SkinCondition with its ConditionExtension into a single clinical
 * record. Throws if no extension is registered for the condition's slug —
 * every condition in the library should have a matching extension.
 */
export function mergeConditionExtension(condition: SkinCondition): ConditionWithExtension {
  const extension = conditionExtensions[condition.slug];
  if (!extension) {
    throw new Error(`No condition extension registered for slug "${condition.slug}".`);
  }
  return { ...condition, ...extension };
}
