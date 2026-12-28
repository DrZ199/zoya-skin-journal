import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "acanthosis-nigricans-vs-dirty-neck-diagnosis",
  title: "Acanthosis Nigricans vs 'Dirty Neck' (2026) — Stigma, Insulin Resistance & Medical Triage",
  seoTitle: "Acanthosis Nigricans vs Dirty Neck: Medical Guide (2026)",
  excerpt: "A compassionate physician's evaluation of acanthosis nigricans. Understand why neck darkening is not poor hygiene, the cellular role of insulin and IGF-1…",
  topic: "Pigmentation",
  category: "Prescription Actives & Barrier",
  image: "/images/journal/53-acanthosis-nigricans-vs-dirty-neck.jpeg",
  imageAlt: "Brass dermatoscope beside an open notebook and an amber dropper bottle on limestone.",
  imageWidth: 1376,
  imageHeight: 768,
  readMinutes: 10,
  date: "December 9, 2026",
  reviewedDate: "December 9, 2026",
  primaryKeyword: "acanthosis nigricans vs dirty neck",
  directAnswer: "Acanthosis nigricans is an endocrine-mediated cutaneous disorder characterised by velvety, hyperkeratotic papillomatosis, not accumulated dirt or poor hygiene. High circulating levels of insulin stimulate epidermal IGF-1 receptors, causing cellular hyperplasia. Aggressive scrubbing strips the skin barrier and worsens hyperkeratosis; effective management requires metabolic optimization and gentle prescription keratolytics.",
  decisionRows: [
    {
      concern: "Persistent dark band around posterior neck, velvety texture, resistant to washing",
      typicalPlan: "Confirm acanthosis nigricans clinically; check fasting insulin, glucose, HbA1c, and lipid panel; apply 10%–20% urea or 12% ammonium lactate cream nightly.",
      recoveryEstimate: "Texture softens in 4 to 6 weeks; pigment lightens over 3 to 6 months as metabolic parameters improve",
      suitablePhototypes: "All phototypes (I–VI)"
    },
    {
      concern: "Skin soiling or 'dermatosis neglecta' (true unwashed sebum and corneocyte accumulation)",
      typicalPlan: "Gentle isopropyl alcohol or micellar swab test in clinic; daily gentle surfactant bathing; avoid abrasive tools.",
      recoveryEstimate: "Instantaneous clearance upon diagnostic alcohol swabbing",
      suitablePhototypes: "All phototypes"
    },
    {
      concern: "Terra firma-forme dermatosis (asymptomatic brownish-grey dirt-like plaques despite normal hygiene)",
      typicalPlan: "In-office 70% isopropyl alcohol or ethyl alcohol firm wipe; no daily systemic medication required.",
      recoveryEstimate: "100% immediate resolution upon alcohol wipe without recurrence if barrier is maintained",
      suitablePhototypes: "All phototypes"
    },
    {
      concern: "Concomitant neck friction from heavy necklaces, tight collars, or high body mass index (BMI)",
      typicalPlan: "Wear loose cotton collars; remove heavy metallic chains; introduce barrier-protective 5% panthenol and zinc oxide.",
      recoveryEstimate: "Inflammatory erythema resolves in 14 days; PIH fades over 8 to 12 weeks",
      suitablePhototypes: "Fitzpatrick phototypes III–VI"
    }
  ],
  sections: [
    {
      id: "destigmatising-neck-pigmentation",
      title: "Dismantling the Stigma: Why Dark Necks Have Nothing to Do with Cleanliness",
      paragraphs: [
        "Few dermatological presentations carry as much painful social stigma as hyperpigmentation of the posterior and lateral neck. In cultures across the globe, children and adults with dark neck bands are frequently accused of failing to wash their necks, subjected to harsh scrubbing with pumice stones, or given industrial bleaching soaps by well-meaning relatives.",
        "As aesthetic physicians, we want to establish this unequivocally: acanthosis nigricans has zero correlation with hygiene, cleanliness, or personal bathing habits. Washing with soap and water cannot and will not alter acanthosis nigricans because the pigment is not on the surface of the skin—it is the structural result of accelerated cellular proliferation inside living epidermal layers.",
        "Scrubbing the neck with loofahs, sponges, or rough towels traumatises the epidermis, producing chronic micro-injuries. The body interprets this friction as mechanical threat, responding by thickening the stratum corneum and pumping melanin into the traumatised zone. This vicious cycle, known as friction melanosis, turns mild metabolic darkening into dense, intractable hyperpigmentation."
      ]
    },
    {
      id: "differential-diagnosis-table",
      title: "Clinical Differential: Acanthosis Nigricans vs Terra Firma-Forme vs Neglecta",
      paragraphs: [
        "When a patient presents with a darkened neck, dermatologists employ a simple diagnostic framework to distinguish metabolic disorders from rare keratinisation anomalies.",
        "1. Acanthosis Nigricans (AN): Presents as symmetric, velvety, hyperpigmented plaques with a soft, papillomatous texture. Skin tags are frequently scattered along the margins. The key diagnostic indicator: AN cannot be wiped off with an alcohol swab, and the surface feels velvety rather than crusty.",
        "2. Terra Firma-Forme Dermatosis (TFFD): A benign, idiopathic disorder of keratinocyte retention where corneocytes fail to shed normally, forming dirt-like brownish-black reticulated macules despite daily vigorous washing with soap. Crucially, TFFD completely disappears with a single, firm wipe of 70% isopropyl alcohol, which dissolves the intercellular lipid cement.",
        "3. Dermatosis Neglecta: Occurs when an individual consciously or unconsciously avoids washing a specific anatomical area—often due to post-surgical tenderness, hyperaesthesia, or physical disability. Unlike AN, dermatosis neglecta yields visible sebum crusts and completely clears with routine gentle soap cleansing."
      ]
    },
    {
      id: "the-biochemical-mechanism",
      title: "The Cellular Blueprint: Insulin, IGF-1 Receptors & Keratinocyte Proliferation",
      paragraphs: [
        "Understanding why acanthosis nigricans develops requires exploring the endocrine-cutaneous axis. In healthy metabolic conditions, insulin regulates cellular glucose uptake through high-affinity insulin receptors.",
        "When a person develops insulin resistance—common in polycystic ovary syndrome (PCOS), central adiposity, or familial prediabetes—the pancreas compensates by secreting higher concentrations of insulin to maintain euglycaemia. These supra-physiological insulin levels begin cross-activating Insulin-Like Growth Factor 1 (IGF-1) receptors located directly on epidermal keratinocytes and dermal fibroblasts.",
        "This receptor agonism initiates a downstream tyrosine kinase cascade, driving rapid keratinocyte replication and inhibiting normal apoptosis. The dermal papillae elongate and push upward in a finger-like architecture (papillomatosis), while the overlying stratum corneum thickens (hyperkeratosis). While melanocytes may produce normal or slightly elevated pigment, the deep epidermal valleys and undulating ridges trap light, creating the deep greyish-brown or black hue characteristic of the condition."
      ]
    },
    {
      id: "therapeutic-pathways",
      title: "Evidence-Based Medical Protocol: Internal and External Management",
      paragraphs: [
        "Resolving acanthosis nigricans requires addressing the internal hormonal fuel while gently smoothing the external cutaneous texture.",
        "Internal Metabolic Management: The most effective long-term treatment for acanthosis nigricans is improving insulin sensitivity. In clinical studies, patients who adopt low-glycaemic-index nutritional plans, incorporate structured resistance exercise, or take insulin-sensitising medications (such as metformin or myo-inositol under physician supervision) witness spontaneous, dramatic softening and lightening of neck plaques.",
        "Topical Keratolytic Regimens: To manage the external hyperkeratotic plaque, physicians prescribe keratolytics that gently dissolve desmosomes without triggering inflammation. Urea creams at 10% to 20% concentration provide potent keratolytic action while hydrating rough plaques. Ammonium lactate (12%) and prescription topical retinoids (such as adapalene 0.1% or tretinoin 0.025% applied two to three nights weekly) normalise keratinisation and flatten velvety papillomatosis over 8 to 12 weeks."
      ]
    }
  ,
    {
      id: "further-clinical-reading",
      title: "Further clinical reading",
      paragraphs: [
        "- [Dark Inner Thighs (2026) — Friction, Insulin Resistance & Physician-Led Treatment Protocols](/articles/dark-inner-thighs-friction-acanthosis-treatment)\n- [Dark Knuckles: Medical Causes, Acanthosis Nigricans & Safe Lightening Guide (2026)](/articles/dark-knuckles-causes-acanthosis-treatment)\n- [Dark Neck (2026) — Friction Melanosis, Acanthosis Nigricans & Medical Solutions](/articles/dark-neck-causes-and-treatments-guide)",
      ],
    },
  ],
  clinicalWarning: "Sudden, rapid-onset, or widespread acanthosis nigricans—particularly when presenting on non-flexural areas such as the palms (tripe palms), soles, or lips in individuals without metabolic risk factors—warrants immediate medical evaluation to rule out paraneoplastic acanthosis nigricans associated with internal malignancies, most notably gastric adenocarcinoma.",
  keyTakeaways: [
    "Acanthosis nigricans is an endocrine-cutaneous condition caused by hyperinsulinaemia and IGF-1 stimulation, not poor hygiene or unwashed skin.",
    "Abrasive scrubbing and bleaching soaps traumatise the neck barrier, worsening the pigmentation via secondary friction melanosis.",
    "A clinical 70% isopropyl alcohol wipe reliably differentiates acanthosis nigricans from terra firma-forme dermatosis and dermatosis neglecta.",
    "Sustainable resolution combines systemic insulin-sensitising lifestyle measures with gentle prescription keratolytics (urea, ammonium lactate, topical retinoids)."
  ],
  faqs: [
    {
      question: "Can an alcohol wipe remove acanthosis nigricans?",
      answer: "No. Acanthosis nigricans involves structural thickening and cellular proliferation within living epidermal layers and cannot be wiped away. In contrast, terra firma-forme dermatosis—a harmless build-up of retained dead cells—clears completely with a single firm wipe of 70% isopropyl alcohol."
    },
    {
      question: "Does acanthosis nigricans mean I have diabetes?",
      answer: "Not necessarily. While acanthosis nigricans is strongly linked to insulin resistance, many patients have normal fasting blood glucose because their pancreas is working overtime to compensate. It serves as an early metabolic warning sign, indicating that dietary and lifestyle interventions can prevent progression to type 2 diabetes."
    },
    {
      question: "Why do skin tags often appear alongside a dark neck?",
      answer: "Skin tags (acrochordons) and acanthosis nigricans share the same underlying driver: hyperinsulinaemia. High circulating insulin stimulates IGF-1 receptors on both keratinocytes (producing velvety plaques) and dermal fibroblasts (producing fibroepithelial polyps or skin tags)."
    },
    {
      question: "Can chemical peels fix a dark neck?",
      answer: "Gentle superficial peels (such as 20%–30% lactic or mandelic acid) can help soften hyperkeratotic skin texture when combined with home care. However, medium or deep chemical peels are contraindicated on the neck due to thinner dermis, reduced pilosebaceous units for healing, and an exceptionally high risk of scarring and rebound hyperpigmentation."
    }
  ],
  references: [
    "1. Higgins, S. P., Freemark, M., & Prose, N. S. (2008). 'Acanthosis nigricans: a practical approach to evaluation and management.' Dermatology Online Journal, 14(9), 2 — https://pubmed.ncbi.nlm.nih.gov/?term=1.%20Higgins%2C%20S.%20P.%2C%20Freemark%2C%20M.%2C%20%26%20Prose%2C%20N.%20S.%20(2008).%20Acanthosis%20nigricans%3A%20a%20practical%20approach%20to%20evaluation%20and%20management.%20Dermatology%20Online%20Journal%2C%2014(9)%2C%202.",
    "2. Berk, D. R. (2012). 'Terra firma-forme dermatosis: a review of 79 patients.' Pediatric Dermatology, 29(4), 460-463 — https://pubmed.ncbi.nlm.nih.gov/?term=2.%20Berk%2C%20D.%20R.%20(2012).%20Terra%20firma-forme%20dermatosis%3A%20a%20review%20of%2079%20patients.%20Pediatric%20Dermatology%2C%2029(4)%2C%20460-463.",
    "3. Stoddart, M. L., Blevins, K. S., Lee, E. T., et al. (2002). 'Association of acanthosis nigricans with hyperinsulinemia: The Strong Heart Study.' Diabetes Care, 25(6), 1009-1014 — https://pubmed.ncbi.nlm.nih.gov/?term=3.%20Stoddart%2C%20M.%20L.%2C%20Blevins%2C%20K.%20S.%2C%20Lee%2C%20E.%20T.%2C%20et%20al.%20(2002).%20Association%20of%20acanthosis%20nigricans%20with%20hyperinsulinemia%3A%20The%20Strong%20Heart%20Study.%20Diabetes%20Care%2C%2025(6)%2C%201009-1014.",
    "4. Blobstein, S. H. (1986). 'Topical vitamin A acid in acanthosis nigricans.' Pediatric Dermatology, 3(4), 324-325 — https://pubmed.ncbi.nlm.nih.gov/?term=4.%20Blobstein%2C%20S.%20H.%20(1986).%20Topical%20vitamin%20A%20acid%20in%20acanthosis%20nigricans.%20Pediatric%20Dermatology%2C%203(4)%2C%20324-325."
  ]
};

export default article;
