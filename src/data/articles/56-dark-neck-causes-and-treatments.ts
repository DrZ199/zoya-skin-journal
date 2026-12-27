import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "dark-neck-causes-and-treatments-guide",
  title: "Dark Neck (2026) — Friction Melanosis, Acanthosis Nigricans & Medical Solutions",
  seoTitle: "Dark Neck: Causes, Diagnosis & Medical Treatments (2026)",
  excerpt: "A comprehensive clinical guide to diagnosing and treating a dark neck. Compare friction melanosis, metabolic acanthosis nigricans, contact allergies, and…",
  topic: "Melasma, Pigmentation & Body Discolouration",
  category: "Melasma, Pigmentation & Body Discolouration",
  image: "/images/journal/56-dark-neck-causes-and-treatments.jpeg",
  imageAlt: "Side profile showing the natural skin texture of a woman’s neck and jawline beside a frosted dropper bottle.",
  imageWidth: 1376,
  imageHeight: 768,
  readMinutes: 11,
  date: "December 9, 2026",
  reviewedDate: "December 9, 2026",
  primaryKeyword: "dark neck",
  directAnswer: "Dark neck hyperpigmentation develops from three distinct etiologies: metabolic acanthosis nigricans linked to hyperinsulinaemia, mechanical friction melanosis from posture and clothing, or post-inflammatory hyperpigmentation following allergic contact dermatitis. Accurate diagnosis requires clinical inspection and alcohol swabbing, followed by gentle keratolytic regulation with urea or lactic acid and systemic metabolic optimization.",
  decisionRows: [
    {
      concern: "Symmetric, velvety posterior and lateral neck thickening (acanthosis nigricans)",
      typicalPlan: "Metabolic screening (fasting glucose, insulin, lipid panel); lifestyle insulin sensitisation; nightly 10%–20% urea cream or 0.025% tretinoin cream.",
      clinicalNote: "Acanthosis nigricans is driven by insulin binding to IGF-1 receptors on keratinocytes; topical treatment alone is insufficient without addressing systemic metabolic dysfunction.",
      recoveryEstimate: "Plaque softening in 4 to 8 weeks; gradual fading over 3 to 6 months",
      suitablePhototypes: "All phototypes (I–VI)"
    },
    {
      concern: "Reticulated brown-grey neck banding caused by heavy chains or stiff collars (friction melanosis)",
      typicalPlan: "Remove mechanical shearing triggers; apply soothing barrier emollients with 5% panthenol and ceramides; introduce 15% azelaic acid nightly.",
      clinicalNote: "Friction melanosis deposits melanin into the papillary dermis; mechanical trigger elimination is essential before any topical therapy can succeed.",
      recoveryEstimate: "Erythema clears in 14 days; pigment fades over 8 to 12 weeks",
      suitablePhototypes: "Fitzpatrick phototypes III–VI"
    },
    {
      concern: "Spotted pigmentary patches following perfume, cologne, or hair dye use (pigmented contact dermatitis)",
      typicalPlan: "Patch testing to identify culprit allergen (e.g., fragrance mix, paraphenylenediamine); eliminate direct neck spritzing; topical 3% tranexamic acid.",
      clinicalNote: "Pigmented contact dermatitis requires complete allergen elimination; continued exposure perpetuates chronic inflammation and pigment deposition indefinitely.",
      recoveryEstimate: "12 to 16 weeks following complete allergen elimination",
      suitablePhototypes: "All phototypes"
    },
    {
      concern: "Sudden brown dirt-like plaques in children or teens despite normal bathing",
      typicalPlan: "Clinical 70% isopropyl alcohol wipe test to confirm terra firma-forme dermatosis; in-office alcohol clearing; no ongoing prescriptions required.",
      clinicalNote: "Terra firma-forme dermatosis is a benign keratinocyte retention disorder that is insoluble in soap and water but lifts instantly with isopropyl alcohol.",
      recoveryEstimate: "Instantaneous complete clearance during consultation",
      suitablePhototypes: "All phototypes"
    }
  ],
  sections: [
    {
      id: "the-three-diagnostic-pillars",
      title: "Why Neck Skin Darkens: The Three Major Medical Causes",
      paragraphs: [
        "A dark neck is not a singular medical diagnosis; it is a clinical sign that demands differential evaluation. When patients present to our practice concerned about persistent neck darkening, our diagnostic workflow immediately investigates three distinct pathways: metabolic, mechanical, and immunological.",
        "1. Metabolic Acanthosis Nigricans: By far the most prevalent clinical presentation. Chronically elevated fasting insulin levels bind to Insulin-Like Growth Factor 1 (IGF-1) receptors on neck keratinocytes, driving epidermal hyperplasia, hyperkeratosis, and velvety papillomatosis. The skin feels like velvet or suede and frequently develops small fibroepithelial polyps (skin tags).",
        "2. Mechanical Friction Melanosis: The neck is subject to continuous rotational, flexural, and clothing friction. Heavy metallic jewellery, synthetic tight collars, and forward-head postural folds ('tech neck') exert mechanical shearing stress on the epidermis. Melanocytes respond defensively by overproducing melanin, which drops into the papillary dermis as stubborn pigmentary incontinence.",
        "3. Pigmented Contact Dermatitis & Riehl's Melanosis: Neck skin is repeatedly exposed to fragrances, colognes, hair care surfactants, and oxidising hair dye chemicals (such as PPD). Subclinical allergic contact dermatitis triggers chronic low-grade inflammation, leaving behind slate-grey, reticulated post-inflammatory hyperpigmentation."
      ]
    },
    {
      id: "the-clinical-swab-test",
      title: "The In-Office Diagnostic Swab: Ruling Out Terra Firma-Forme Dermatosis",
      paragraphs: [
        "Before embarking on metabolic blood tests or prescription creams, a clinician must perform a simple in-office diagnostic manoeuvre: the 70% isopropyl alcohol swab test.",
        "In many school-age children, adolescents, and adults with immaculate personal hygiene, brown-grey dirt-like patches on the lateral neck represent terra firma-forme dermatosis (TFFD). TFFD is a benign keratinocyte retention disorder where sebum, melanin, and un-shed corneocytes form an adhesive matrix that is completely insoluble in normal soap and water. When wiped firmly with an alcohol-soaked gauze pad, the entire dark patch lifts away immediately onto the swab, revealing normal, healthy skin underneath.",
        "If the pigment resists alcohol swabbing and exhibits a velvety, thickened texture, acanthosis nigricans is confirmed, directing the physician toward metabolic assessment."
      ]
    },
    {
      id: "treatment-framework-neck",
      title: "Medical Treatment Protocol: Softening, Brightening & Barrier Repair",
      paragraphs: [
        "Because neck skin has fewer oil glands and a thinner dermis than facial skin, it is easily burned by harsh facial acids. Treatment must be measured and deliberate:",
        "Keratolytic Dissolution: Urea (10% to 20%) is the therapeutic workhorse for neck hyperkeratosis. Urea breaks hydrogen bonds in corneocyte keratin structures without triggering the cutaneous inflammation associated with strong chemical acids. It hydrates as it exfoliates, softening rough plaques within weeks.",
        "Selective Tyrosinase Inhibition: For friction melanosis and post-inflammatory staining, apply 15% azelaic acid or 3% tranexamic acid. These agents inhibit hyperactive melanocytes without the cytotoxicity or ochronosis risks of unmonitored hydroquinone.",
        "Gentle Retinoid Integration: Low-strength prescription retinoids (adapalene 0.1% or tretinoin 0.025%) applied two nights weekly promote cellular turnover and flatten hyperkeratotic papillomatosis. Always buffer retinoids with a ceramide-rich barrier cream on neck skin to prevent retinoid dermatitis."
      ]
    },
    {
      id: "lifestyle-and-posture",
      title: "Posture, Jewellery & Fragrance Safeguards",
      paragraphs: [
        "Lasting neck clearing requires eliminating external triggers. Never spray alcohol-based perfumes or colognes directly onto the neck; apply them to wrists or outer garments instead to prevent photosensitising Berloque dermatitis.",
        "Remove heavy metallic necklaces during workouts and sleep to eliminate mechanical shearing. For individuals with sedentary desk jobs, ergonomics matters: continuous forward-head neck flexing creates deep anatomical skin folds where perspiration and friction accumulate, perpetuating pigmentary lines. Ensure computer monitors are at eye level to reduce compressive crease pressure."
      ]
    }
  ,
    {
      id: "further-clinical-reading",
      title: "Further clinical reading",
      paragraphs: [
        "- [Acanthosis Nigricans vs 'Dirty Neck' (2026) — Stigma, Insulin Resistance & Medical Triage](/articles/acanthosis-nigricans-vs-dirty-neck-diagnosis)\n- [Dark Inner Thighs (2026) — Friction, Insulin Resistance & Physician-Led Treatment Protocols](/articles/dark-inner-thighs-friction-acanthosis-treatment)\n- [Dark Knuckles: Medical Causes, Acanthosis Nigricans & Safe Lightening Guide (2026)](/articles/dark-knuckles-causes-acanthosis-treatment)",
      ],
    },
  ],
  clinicalWarning: "Do not attempt to scrub a dark neck with abrasive body mitts, pumice stones, or whitening bleaches. Aggressive friction accelerates keratinocyte hyperproliferation and ruptures basal membranes, transforming treatable surface pigmentation into permanent dermal friction melanosis.",
  keyTakeaways: [
    "A dark neck can stem from metabolic acanthosis nigricans, mechanical friction melanosis, or allergic contact dermatitis.",
    "A 70% isopropyl alcohol wipe test instantly identifies terra firma-forme dermatosis, which clears immediately upon wiping.",
    "Acanthosis nigricans indicates systemic hyperinsulinaemia and requires dietary and lifestyle optimization alongside topical care.",
    "Neck skin is thin and easily irritated; gentle urea (10%–20%) and azelaic acid (15%) are far safer than aggressive facial chemical peels."
  ],
  faqs: [
    {
      question: "Can scrubbing with lemon juice or baking soda lighten a dark neck?",
      answer: "No. Lemon juice is highly acidic (pH ~2.0) and phototoxic (containing psoralens), which causes severe chemical burns and solar phytophotodermatitis. Baking soda is overly alkaline (pH ~8.5) and strips the skin barrier. Both home remedies severely worsen neck darkening through secondary friction melanosis."
    },
    {
      question: "Why do people with insulin resistance develop a dark neck?",
      answer: "High levels of circulating insulin spill over and bind to Insulin-Like Growth Factor 1 (IGF-1) receptors on skin cells. This stimulates rapid proliferation of keratinocytes and dermal fibroblasts, forming the thickened, velvety, light-trapping folds characteristic of acanthosis nigricans."
    },
    {
      question: "Can perfume cause my neck to turn dark?",
      answer: "Yes. Perfumes containing bergapten (bergamot oil), synthetic musk, or heavy fragrance compounds can trigger phototoxic contact dermatitis (Berloque dermatitis). When UV rays hit perfume-sprayed neck skin, it causes acute redness followed by long-lasting brown-grey pigmentary staining."
    },
    {
      question: "How long does it take for a dark neck to clear up?",
      answer: "If the cause is terra firma-forme dermatosis, it clears instantly with an in-clinic alcohol wipe. For metabolic acanthosis nigricans and friction melanosis, noticeable softening and lightening typically occur over 8 to 16 weeks when systemic insulin sensitivity improves and consistent topical keratolytics are applied."
    }
  ],
  references: [
    "1. Higgins, S. P., Freemark, M., & Prose, N. S. (2008). 'Acanthosis nigricans: a practical approach to evaluation and management.' Dermatology Online Journal, 14(9), 2 — https://pubmed.ncbi.nlm.nih.gov/?term=1.%20Higgins%2C%20S.%20P.%2C%20Freemark%2C%20M.%2C%20%26%20Prose%2C%20N.%20S.%20(2008).%20Acanthosis%20nigricans%3A%20a%20practical%20approach%20to%20evaluation%20and%20management.%20Dermatology%20Online%20Journal%2C%2014(9)%2C%202.",
    "2. Cho, S. B., Zheng, Z., & Oh, S. H. (2010). 'Friction melanosis: clinical features and treatment with 1,064-nm Q-switched Nd:YAG laser.' Dermatologic Surgery, 36(8), 1272-1278 — https://pubmed.ncbi.nlm.nih.gov/?term=2.%20Cho%2C%20S.%20B.%2C%20Zheng%2C%20Z.%2C%20%26%20Oh%2C%20S.%20H.%20(2010).%20Friction%20melanosis%3A%20clinical%20features%20and%20treatment%20with%201%2C064-nm%20Q-switched%20Nd%3AYAG%20laser.%20Dermatologic%20Surgery%2C%2036(8)%2C%201272-1278.",
    "3. Berk, D. R. (2012). 'Terra firma-forme dermatosis: a review of 79 patients.' Pediatric Dermatology, 29(4), 460-463 — https://pubmed.ncbi.nlm.nih.gov/?term=3.%20Berk%2C%20D.%20R.%20(2012).%20Terra%20firma-forme%20dermatosis%3A%20a%20review%20of%2079%20patients.%20Pediatric%20Dermatology%2C%2029(4)%2C%20460-463.",
    "4. Osmundsen, P. E. (1970). 'Pigmented contact dermatitis.' British Journal of Dermatology, 83(2), 296-301 — https://pubmed.ncbi.nlm.nih.gov/?term=4.%20Osmundsen%2C%20P.%20E.%20(1970).%20Pigmented%20contact%20dermatitis.%20British%20Journal%20of%20Dermatology%2C%2083(2)%2C%20296-301."
  ]
};

export default article;