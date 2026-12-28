import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "pie-vs-pih-difference-treatment-guide",
  title: "PIE vs PIH (2026) — How to Differentiate Post-Inflammatory Erythema from Hyperpigmentation",
  seoTitle: "PIE vs PIH: Red vs Brown Acne Marks Doctor Guide (2026)",
  excerpt: "A clinical diagnostic guide to tell red post-acne marks (PIE) from brown pigmentary marks (PIH). Learn the at-home diascopy test, microvascular repair, and…",
  topic: "Pigmentation",
  category: "Hormonal Acne & Clinical Nutrition",
  image: "/images/journal/58-pie-vs-pih-post-acne-marks.jpeg",
  imageAlt: "Clinical diascopy demonstration with glass slide pressing against skin adjacent to amber aesthetic vials.",
  imageWidth: 1376,
  imageHeight: 768,
  readMinutes: 11,
  date: "December 10, 2026",
  reviewedDate: "December 10, 2026",
  primaryKeyword: "pie vs pih",
  directAnswer: "Post-inflammatory erythema (PIE) consists of red or purplish macules caused by microvascular dilation following inflammation, blanching temporarily under glass pressure. Post-inflammatory hyperpigmentation (PIH) consists of brown or grey marks caused by excess melanin deposition. Chemical peels and tyrosinase inhibitors treat PIH, whereas pulsed dye lasers, azelaic acid, and vascular repair target PIE.",
  decisionRows: [
    {
      concern: "Post-Inflammatory Erythema (PIE) — Discrete pink, red, or purplish macules",
      typicalPlan: "Vascular stabilisation: topical 15%–20% azelaic acid, 5% niacinamide, centella asiatica, and pulsed dye laser (PDL 595 nm) or vascular Nd:YAG.",
      clinicalNote: "Performs positive on diascopy (complete temporary blanching under glass pressure). Do not use aggressive chemical peels, which exacerbate capillary ectasia.",
      recoveryEstimate: "Topicals: 12 to 16 weeks; Vascular lasers: 2 to 4 sessions spaced 4 weeks apart",
      suitablePhototypes: "Most evident in Fitzpatrick I–III, but frequently underdiagnosed in phototypes IV–VI"
    },
    {
      concern: "Post-Inflammatory Hyperpigmentation (PIH) — Tan, dark brown, or slate-grey macules",
      typicalPlan: "Melanogenesis blockade: 3%–5% tranexamic acid, 2% alpha arbutin, 15% azelaic acid, and superficial 30% mandelic or glycolic peels.",
      clinicalNote: "Performs negative on diascopy (pigment remains visible and unchanged under glass pressure). Melanin is stored in keratinocytes or dermal melanophages.",
      recoveryEstimate: "Epidermal PIH: 8 to 12 weeks; Dermal PIH: 16 to 24 weeks",
      suitablePhototypes: "Prevalent in Fitzpatrick phototypes III–VI"
    },
    {
      concern: "Co-existing Mixed Lesions (Vascular erythema with overlying melanin deposition)",
      typicalPlan: "Phased multimodal protocol: introduce topical azelaic acid (15%) + tranexamic acid (3%) first; combine broad-spectrum mineral tinted SPF (iron oxides) daily.",
      clinicalNote: "Treat the vascular inflammatory component before performing deep resurfacing to prevent secondary pigmentary rebound.",
      recoveryEstimate: "16 to 20 weeks of stepwise topical care",
      suitablePhototypes: "All Fitzpatrick phototypes"
    },
    {
      concern: "Persistent, deep violet or slate-grey marks resistant to topical tyrosinase inhibitors",
      typicalPlan: "Clinical dermoscopic triage: assess for pigmentary incontinence (dermal melanophages); low-fluence 1064 nm Q-switched or Picosecond Nd:YAG laser toning.",
      clinicalNote: "Avoid high-energy ablative devices that provoke further thermal injury and chronic hemosiderin staining.",
      recoveryEstimate: "4 to 6 low-fluence laser sessions",
      suitablePhototypes: "Safe for melanin-rich skin under specialist parameters"
    }
  ],
  sections: [
    {
      id: "pathophysiology-vascular-vs-pigmentary",
      title: "Vascular Ectasia vs Melanogenesis: The Cellular Divergence",
      paragraphs: [
        "One of the most persistent diagnostic missteps in aesthetic dermatology is treating every residual post-acne mark with harsh bleaching agents or aggressive exfoliating acids. When an active inflammatory acne papule or cyst resolves, it leaves behind one of two distinct cellular footprints: Post-Inflammatory Erythema (PIE) or Post-Inflammatory Hyperpigmentation (PIH).",
        "Post-Inflammatory Erythema (PIE) is fundamentally a vascular phenomenon. During the acute inflammatory cascade, neutrophils and macrophages infiltrate the follicular wall, releasing pro-inflammatory cytokines (such as IL-1, TNF-alpha, and VEGF). This process induces significant microvascular neoangiogenesis and damages the delicate endothelial lining of the dermal capillaries. The resulting ectatic, dilated microvessels pool oxygenated blood close to the dermo-epidermal junction, casting a distinctive pink, bright red, or purplish macule through the translucent epidermis.",
        "Post-Inflammatory Hyperpigmentation (PIH), by contrast, is purely a pigmentary disorder. The inflammatory mediators stimulate hyper-reactive epidermal melanocytes via arachidonic acid metabolites and prostaglandins, triggering uncontrolled transcription of the rate-limiting enzyme tyrosinase. Excessive melanin is packaged into melanosomes and transferred to surrounding keratinocytes (epidermal PIH) or, if the basement membrane is breached, drops into the papillary dermis to be engulfed by CD68+ macrophages, forming stubborn dermal melanophages (dermal PIH)."
      ]
    },
    {
      id: "the-diascopy-test",
      title: "The Diascopy Test: How to Diagnose PIE from PIH in Seconds",
      paragraphs: [
        "In clinic, dermatologists use an elegant, non-invasive diagnostic technique known as diascopy to distinguish vascular erythema from pigmentary deposition. Patients can replicate this test at home with complete accuracy.",
        "Take a completely clean, clear glass microscope slide (or the side of a transparent drinking glass or clear plastic ruler). Place the glass directly over the persistent flat mark and press down firmly for 3 to 5 seconds.",
        "Interpreting the Result:",
        "1. Complete Blanching (PIE): If the red or pink mark completely disappears or turns pale while pressure is applied, and instantly flushes red again once the glass is lifted, the mark is purely vascular. The pressure empties the dilated microcapillary lumen. This confirms Post-Inflammatory Erythema.",
        "2. No Blanching (PIH): If the brown, tan, or grey colour remains completely visible and unchanged under firm glass pressure, the mark is pigmentary. Melanin is an insoluble organic polymer deposited inside skin cells; mechanical pressure cannot displace it. This confirms Post-Inflammatory Hyperpigmentation.",
        "3. Partial Blanching (Mixed PIE/PIH): If the intense redness clears but leaves a faint brown shadow behind, the lesion contains both dilated microvasculature and early melanin deposition, requiring a dual vascular-pigmentary treatment strategy."
      ]
    },
    {
      id: "why-traditional-treatments-fail-pie",
      title: "Why Chemical Peels and Hydroquinone Fail on PIE (And Can Worsen It)",
      paragraphs: [
        "Patients with PIE frequently spend months applying high-concentration vitamin C, kojic acid, hydroquinone, or alpha arbutin with zero clinical improvement. The reason is biological: tyrosinase inhibitors do nothing to constricted or dilated blood vessels. Hydroquinone inhibits melanogenesis; it does not repair damaged endothelial capillary walls.",
        "Worse still, applying aggressive chemical peels (such as 30% glycolic acid or strong salicylic acid solutions) to fresh PIE causes secondary chemical irritation. The acidic trauma triggers local vasodilation, compounding microvascular pooling and prolonging erythema by months. In Fitzpatrick phototypes III to VI, this chemical irritation can trigger secondary melanogenesis, converting a pure vascular mark into permanent dermal PIH."
      ]
    },
    {
      id: "evidence-based-pie-protocols",
      title: "The Medical Treatment Protocol for PIE (Red Marks)",
      paragraphs: [
        "Clearing post-inflammatory erythema requires reducing capillary fragility, inhibiting VEGF-induced angiogenesis, and expediting vascular remodelling.",
        "Topical Azelaic Acid (15%–20%): Azelaic acid is unique because it is both a potent anti-inflammatory and a mild tyrosinase inhibitor. It downregulates kallikrein-5 and cathelicidins, calms local microvascular flushing, and reduces inflammatory erythema while simultaneously safeguarding against secondary PIH.",
        "Topical Niacinamide (4%–5%): Niacinamide stimulates ceramide biosynthesis, bolsters the stratum corneum barrier, and reduces cutaneous blood flow pooling by stabilising endothelial integrity. Concentrations above 5% must be avoided, as excessive free nicotinic acid causes flushing and rebound vasodilation.",
        "Vascular Lasers & Energy Devices: The gold standard for rapid PIE clearance is vascular laser therapy. Pulsed Dye Laser (PDL, 595 nm) or vascular 1064 nm Nd:YAG delivers energy specifically absorbed by oxyhaemoglobin within the ectatic vessels. The photothermal energy coagulates the damaged capillaries, which are subsequently cleared by the body's lymphatic system over 2 to 4 weeks with minimal downtime."
      ]
    },
    {
      id: "evidence-based-pih-protocols",
      title: "The Medical Treatment Protocol for PIH (Brown Marks)",
      paragraphs: [
        "Clearing post-inflammatory hyperpigmentation requires an aggressive, multi-pathway blockade of melanin production, transfer, and retention.",
        "Multi-Pathway Tyrosinase Inhibition: Combine topical tranexamic acid (3%–5%) to block plasmin-induced melanocyte activation, cysteamine (5%) or alpha arbutin (2%) for competitive tyrosinase inhibition, and topical retinoids (adapalene 0.1% or tretinoin 0.05%) to accelerate epidermal turnover.",
        "Superficial Mandelic & Lactic Peels: For melanin-rich skin (Fitzpatrick III–VI), large-molecule alpha hydroxy acids like 30% to 40% mandelic acid provide slow, uniform corneocyte shedding without overheating melanocytes.",
        "Iron-Oxide Photoprotection: Standard clear sunscreens block UV light, but high-energy visible (HEV) blue light from sunlight triggers potent, long-lasting hyperpigmentation in melanin-rich phototypes. Tinted mineral sunscreens containing at least 3% iron oxides are mandatory to shield against visible light-induced pigment synthesis."
      ]
    }
  ,
    {
      id: "further-clinical-reading",
      title: "Further clinical reading",
      paragraphs: [
        "- [Hydroquinone Rebound & Ochronosis (2026) — Safe Tapering & Repair Guide](/articles/hydroquinone-rebound-exogenous-ochronosis-tapering-guide)\n- [Laser Hair Removal Burns & Hyperpigmentation: Triage (2026)](/articles/laser-hair-removal-burns-hyperpigmentation-treatment)\n- [Layering Azelaic Acid with Vitamin C (2026): Dermatologist Stacking Protocol](/articles/azelaic-acid-with-vitamin-c-layering-hyperpigmentation)",
      ],
    },
    {
      id: "where-to-read-next",
      title: "Where to Read Next",
      paragraphs: [
        `If you want the plain-English version to share with someone else, read [how to get rid of dark spots from acne](/articles/how-to-get-rid-of-dark-spots-from-acne). It explains why not squeezing matters so much, and how to treat marks without risking new ones. Our guide to [should you pop a whitehead](/articles/should-i-pop-a-whitehead) shows what happens to the follicle when a spot is squeezed.`
      ]
    }
  ],
  clinicalWarning: "Never attempt to bleach red acne marks (PIE) with unregulated over-the-counter hydroquinone or high-strength peeling acids. Applying harsh keratolytics to fragile, dilated microvessels risks inducing chemical burns, barrier breakdown, and irreversible dermal pigmentary incontinence.",
  keyTakeaways: [
    "PIE (red/pink marks) is caused by damaged, dilated capillaries; PIH (brown/grey marks) is caused by excess melanin deposition.",
    "The simple at-home diascopy test (pressing a clear glass against the skin) distinguishes PIE (blanches) from PIH (does not blanch).",
    "Hydroquinone and traditional bleaching agents have zero efficacy on PIE and can worsen vascular erythema through contact irritation.",
    "Azelaic acid (15%–20%) is the single most versatile topical active, treating both vascular erythema and pigmentary deposition simultaneously."
  ],
  faqs: [
    {
      question: "How long does PIE take to fade naturally without treatment?",
      answer: "Untreated post-inflammatory erythema typically takes between 6 and 12 months to resolve spontaneously as microvessels remodel. In cases with significant dermal basement membrane damage, pink marks can persist for years without targeted vascular interventions such as azelaic acid or pulsed dye lasers."
    },
    {
      question: "Can an acne mark be both PIE and PIH at the same time?",
      answer: "Yes. In darker skin tones (Fitzpatrick III–VI), inflammation frequently dilates local capillaries while simultaneously triggering hyperactive melanocytes. When diascopy is performed on these mixed lesions, the intense redness blanches away, revealing an underlying brown or slate-grey pigmentary mark."
    },
    {
      question: "Why did my red acne marks get darker after using a chemical peel?",
      answer: "Strong chemical peels cause acute epidermal inflammation. In fragile post-acne skin with pre-existing vascular compromise, the acid trauma prompts melanocytes to produce emergency melanin, transforming what was originally a pure vascular red mark (PIE) into a darker, more stubborn post-inflammatory hyperpigmentation (PIH) lesion."
    },
    {
      question: "What is the fastest clinical treatment to get rid of red acne marks (PIE)?",
      answer: "Pulsed Dye Laser (PDL at 595 nm) or vascular-calibrated 1064 nm Nd:YAG laser is the fastest clinical treatment for PIE. By selectively targeting oxyhaemoglobin, these lasers gently coagulate dilated microvessels in 1 to 3 sessions, clearing erythema far faster than topical skincare alone."
    }
  ],
  references: [
    "1. Bae-Harboe, Y. S., & Graber, E. M. (2013). 'Easy as PIE (Postinflammatory Erythema).' The Journal of Clinical and Aesthetic Dermatology, 6(9), 46-49 — https://pubmed.ncbi.nlm.nih.gov/?term=1.%20Bae-Harboe%2C%20Y.%20S.%2C%20%26%20Graber%2C%20E.%20M.%20(2013).%20Easy%20as%20PIE%20(Postinflammatory%20Erythema).%20The%20Journal%20of%20Clinical%20and%20Aesthetic%20Dermatology%2C%206(9)%2C%2046-49.",
    "2. Callender, V. D., et al. (2022). 'Postinflammatory hyperpigmentation: review of pathogenesis, clinical features, and treatment options.' American Journal of Clinical Dermatology, 23(5), 589-604 — https://pubmed.ncbi.nlm.nih.gov/?term=2.%20Callender%2C%20V.%20D.%2C%20et%20al.%20(2022).%20Postinflammatory%20hyperpigmentation%3A%20review%20of%20pathogenesis%2C%20clinical%20features%2C%20and%20treatment%20options.%20American%20Journal%20of%20Clinical%20Dermatology%2C%2023(5)%2C%20589-604.",
    "3. Park, K. Y., et al. (2014). 'Treatment of postinflammatory erythema with a 595-nm pulsed dye laser.' Dermatologic Surgery, 40(8), 882-888 — https://pubmed.ncbi.nlm.nih.gov/?term=3.%20Park%2C%20K.%20Y.%2C%20et%20al.%20(2014).%20Treatment%20of%20postinflammatory%20erythema%20with%20a%20595-nm%20pulsed%20dye%20laser.%20Dermatologic%20Surgery%2C%2040(8)%2C%20882-888.",
    "4. Vashi, N. A., & Kundu, R. V. (2013). 'Facial hyperpigmentation: causes and treatment.' British Journal of Dermatology, 169(s3), 41-56 — https://pubmed.ncbi.nlm.nih.gov/?term=4.%20Vashi%2C%20N.%20A.%2C%20%26%20Kundu%2C%20R.%20V.%20(2013).%20Facial%20hyperpigmentation%3A%20causes%20and%20treatment.%20British%20Journal%20of%20Dermatology%2C%20169(s3)%2C%2041-56."
  ]
};

export default article;
