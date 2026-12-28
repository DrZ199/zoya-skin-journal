import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "salicylic-acid-vs-glycolic-acid-peels-comparison",
  title: "Salicylic vs Glycolic Acid Peels: Clinical Comparison (2026)",
  seoTitle: "Salicylic vs Glycolic Peels: Which Is Best? | Dr. Zoya",
  primaryKeyword: "salicylic acid vs glycolic acid peel",
  excerpt: "A physician comparison of salicylic (BHA) and glycolic (AHA) acid peels: molecular biology, sebaceous penetration, depth control, acne clearance, and pigment risks.",
  topic: "Chemical Peels & Resurfacing",
  category: "Treatments",
  image: "/images/journal/salicylic-acid-vs-glycolic-acid-peels-comparison-hero.webp",
  imageAlt: "AI-generated editorial illustration: Two glass droppers above separate slides",
  imageWidth: 1200,
  imageHeight: 630,
  readMinutes: 8,
  date: "December 6, 2026",
  reviewedDate: "December 6, 2026",
  directAnswer: "Salicylic acid is a lipophilic beta-hydroxy acid that penetrates into sebum-rich pilosebaceous units, making it superior for active inflammatory acne, comedones, and oily skin. Glycolic acid is a hydrophilic alpha-hydroxy acid with a smaller molecular size that breaks inter-corneocyte desmosomes, making it superior for photo-aging, fine lines, and dull texture.",
  decisionRows: [
    {
      concern: "Comedonal & Inflammatory Acne, Oily Skin, Congestion",
      typicalPlan: "20–30% Salicylic Acid Peels (BHA), every 2–4 weeks",
      clinicalNote: "Lipophilic structure dissolves intrafollicular sebum and exhibits direct anti-inflammatory and keratolytic actions"
    },
    {
      concern: "Photo-aging, Fine Lines, Keratotic Texture, Dry Skin",
      typicalPlan: "20–50% Glycolic Acid Peels (AHA), timed neutralization",
      clinicalNote: "Hydrophilic action stimulates dermal glycosaminoglycans and collagen synthesis over sequential sessions"
    },
    {
      concern: "Post-Inflammatory Hyperpigmentation in Fitzpatrick IV–VI",
      typicalPlan: "Salicylic acid 20–30% or Mandelic/Lactic AHA over Glycolic",
      clinicalNote: "Glycolic acid's small molecule carries higher risks of uneven hotspots and post-peel pigment stimulation if unbuffered"
    }
  ],
  clinicalWarning: "Glycolic acid peels are time-dependent and require active alkaline neutralization; leaving glycolic acid on the skin without neutralization leads to uncontrolled dermal penetration, chemical burns, and scarring. In contrast, salicylic acid is self-neutralizing as the alcohol vehicle evaporates, forming a characteristic white pseudo-frost of crystallized acid powder that must not be confused with true coagulative protein necrosis.",
  keyTakeaways: [
    "Salicylic acid (BHA) is lipid-soluble, targeting follicular impactions, active breakouts, and sebum overproduction.",
    "Glycolic acid (AHA) is water-soluble, delivering deeper stratum corneum exfoliation to treat solar elastosis and rough texture.",
    "Salicylic acid is self-neutralizing and crystallizes on the skin surface; glycolic acid requires active chemical neutralization with sodium bicarbonate or water.",
    "For reactive or melanin-rich skin phototypes, salicylic acid offers a broader safety margin than unbuffered glycolic acid due to its innate anti-inflammatory properties."
  ],
  sections: [
    {"id":"chemical-peels-cluster","title":"Explore the chemical peels and melasma guides","paragraphs":["- [Chemical peel depths and safety](/articles/chemical-peels-depths-acids-guide)\n- [Chemical peels for melasma](/articles/chemical-peels-for-melasma-pigment-protocol)"]},
    {
      id: "molecular-comparison",
      title: "Molecular Differences: AHA vs BHA Biology",
      paragraphs: [
        "To understand why salicylic and glycolic acids behave differently on human skin, one must examine their chemical structure. Glycolic acid is an alpha-hydroxy acid (AHA) consisting of a two-carbon hydroxyacetic acid chain. With an exceptionally small molecular weight of just 76 Da, it penetrates rapidly and deeply between epidermal keratinocytes.",
        "Because glycolic acid is hydrophilic (water-soluble), it has limited solubility in oil. When applied to an oily or sebum-laden complexion, its transit is unevenly impeded by surface lipids unless the skin has been stripped of sebum during pre-peel degreasing. In the epidermis, it cleaves calcium-dependent desmosomes, causing corneocyte detachment and stimulating basal cell turnover.",
        "Salicylic acid, by contrast, is a beta-hydroxy acid (BHA) containing a benzene ring attached to ortho-positioned hydroxyl and carboxyl groups. This aromatic ring confers pronounced lipophilicity (fat solubility). When applied to the skin, salicylic acid effortlessly dissolves through surface sebum, traversing down the infundibulum of the pilosebaceous follicle to loosen microcomedones and exert bactericidal and anti-inflammatory effects on Cutibacterium acnes."
      ]
    },
    {
      id: "clinical-indications",
      title: "Clinical Indications: Matching the Acid to the Patient",
      paragraphs: [
        "Selecting the correct peeling agent requires precise clinical triaging of the primary presenting complaint, cutaneous hydration levels, and Fitzpatrick skin phototype.",
        "**When to Choose Salicylic Acid (BHA):**",
        "• Active acne vulgaris (papules, pustules, and closed comedones)",
        "• Excess sebum production and open, congested pores",
        "• Post-inflammatory hyperpigmentation (PIH) secondary to acne flares",
        "• Superficial pseudofolliculitis and ingrown hair inflammatory bumps",
        "• Patients with sensitive or reactive skin who cannot tolerate deep erythema, as salicylic acid is structurally related to acetylsalicylic acid (aspirin) and inhibits prostaglandin synthesis.",
        "**When to Choose Glycolic Acid (AHA):**",
        "• Actinic keratoses, solar lentigines, and chronic photo-damage",
        "• Fine periorbital and perioral rhytids",
        "• Rough, hyperkeratotic, or dry cutaneous texture",
        "• Loss of dermal firmness, where stimulated neocollagenesis and glycosaminoglycan synthesis are desired over multiple serial treatments."
      ]
    },
    {
      id: "application-and-neutralization",
      title: "Neutralization Mechanics: Self-Limiting vs Time-Dependent",
      paragraphs: [
        "The technical execution of these two peeling agents differs fundamentally in how the chemical reaction is terminated.",
        "**Glycolic Acid (Time-Dependent):** Glycolic acid continues to penetrate through the viable epidermis into the papillary dermis until it is physically neutralized by a clinician. It has no biological 'off switch'. The clinician must monitor the skin continuously with a timer, observing erythema and patient feedback. At the predetermined time (usually 2 to 5 minutes for introductory sessions), a neutralizing solution—typically 10% sodium bicarbonate or copious cool water—is applied, producing effervescence as the acid is converted into neutral salts and carbon dioxide.",
        "**Salicylic Acid (Self-Limiting / Vehicle Evaporation):** Salicylic acid is commonly dissolved in a volatile ethanol or acetone vehicle at concentrations of 20% to 30%. Once brushed onto the skin, the solvent evaporates over 3 to 5 minutes, leaving behind crystallized salicylic acid on the surface. This crystalline residue appears as a powdery white film, clinically termed 'pseudo-frosting'. Because the acid has precipitated out of solution, further penetration ceases automatically. The residue is simply wiped off with water or a mild cleanser."
      ]
    },
    {
      id: "safety-and-phototypes",
      title: "Safety Across Diverse Skin Phototypes (Fitzpatrick I–VI)",
      paragraphs: [
        "In patients with higher baseline melanin content (Fitzpatrick phototypes IV–VI), safety depends on avoiding non-uniform acid penetration and thermal/chemical hot spots.",
        "Because glycolic acid molecules are minute and hydrophilic, variations in epidermal hydration or compromised barrier patches can cause the acid to penetrate unpredictably deep in localized zones. If unneutralized in time, these micro-zones of focal injury heal with post-inflammatory hyperpigmentation. When glycolic acid is selected for darker skin types, it should always be pre-buffered, kept below 35%, and neutralized early.",
        "Salicylic acid, conversely, possesses one of the highest safety margins in melanin-rich skin. Its anti-inflammatory nature prevents cytokine surges, and its self-limiting crystallization prevents accidental deep dermal injury. Numerous clinical trials have validated 20–30% salicylic acid peels as a gold standard for treating acne and post-acne dyschromia in darker skin tones without inducing pigmentary complications."
      ]
    },
    {
      id: "post-peel-recovery",
      title: "Recovery Profiles and Downtime Compared",
      paragraphs: [
        "Both peeling agents are categorized as very superficial to superficial, but their recovery profiles present distinct physical characteristics.",
        "Following a **Salicylic Acid Peel**, the skin typically feels dry and tight for the initial 48 hours. By day 3, fine bran-like shedding occurs, especially around the mouth, chin, and nose. Because BHA temporarily strips lipids, intense barrier hydration with non-comedogenic squalane, hyaluronic acid, and ceramide creams is paramount. Flaking resolves fully within 5 to 6 days.",
        "Following a **Glycolic Acid Peel**, the skin often exhibits a luminous, immediate glass-like tightness. Erythema may last from several hours to 24 hours. Desquamation is typically micro-exfoliative (invisible cellular sloughing) rather than visible sheeting, provided low-to-medium concentrations were used. Broad-spectrum SPF 50+ is mandatory, as AHAs increase sensitivity to UV-induced erythema for up to one week post-peel."
      ]
    },
    {
      id: "warning-signs",
      title: "When to Consult Your Physician",
      paragraphs: [
        "Mild redness, transient warmth, and light flaking are normal clinical sequelae of both peels. However, specific adverse reactions require prompt physician intervention.",
        "Contact your doctor immediately if you develop persistent blistering, persistent open crusting, intense focal pain, or signs of secondary bacterial infection (pus pustules or honey-colored weeping crusts). Patients with a known allergy to aspirin or salicylates must never receive salicylic acid peels, as systemic absorption across inflamed skin can induce allergic or toxic reactions (salicylism).",
        "If you notice areas of dark brown or grey discoloration appearing 10 to 20 days post-procedure, schedule a clinical review to initiate early post-inflammatory hyperpigmentation triage before pigment deposits become chronic."
      ]
    },
    {
      id: "educational-resources",
      title: "Further Reading and Educational Resources",
      paragraphs: [
        "Choosing between alpha and beta hydroxy acid modalities begins with an accurate assessment of your skin's sebum profile and barrier health. Read our [chemical peel depths and safety](/articles/chemical-peels-depths-acids-guide), our protocol on [treating melasma with superficial peels](/articles/chemical-peels-for-melasma-pigment-protocol), and our guide to [TCA Cross for atrophic acne scars](/articles/tca-cross-ice-pick-acne-scars).",
        "Explore our index of [acne, texture, and pigmentation conditions](/conditions) or learn more about [Dr. Zoya Arshad's clinical dermatology credentials](/about)."
      ]
    },
    {
      id: "where-to-read-next",
      title: "Where to Read Next",
      paragraphs: [
        `If you are deciding between the two acids for home use rather than a clinic peel, start with the plain-English comparison of [glycolic acid versus salicylic acid](/articles/glycolic-acid-vs-salicylic-acid). It covers strength, skin type and how often to use each without guessing.

Then set your schedule with [how often you should exfoliate your face](/articles/how-often-should-you-exfoliate-your-face), and check whether a scrub belongs in your routine at all in [physical versus chemical exfoliation](/articles/physical-vs-chemical-exfoliation).`
      ]
    }
  ],
  faqs: [
    {
      question: "Can I combine salicylic acid and glycolic acid in the same peel session?",
      answer: "Yes, this is frequently done in layered medical peels or combination solutions such as modified Jessner's. The salicylic acid is applied first to dissolve sebum and clear follicular pathways, followed by glycolic or lactic acid to deliver deeper stratum corneum exfoliation. However, this must be performed strictly by an experienced clinician to prevent over-peeling."
    },
    {
      question: "Which acid peel is better for active, cystic acne?",
      answer: "Salicylic acid is markedly superior for active inflammatory acne. Its lipophilic nature allows it to penetrate deep into the lipid-rich pore to dissolve debris, suppress Cutibacterium acnes proliferation, and reduce acute swelling through its innate anti-inflammatory properties."
    },
    {
      question: "Is salicylic acid safe if I have an aspirin allergy?",
      answer: "No. Salicylic acid is a chemical derivative of salicin and is structurally related to acetylsalicylic acid (aspirin). Patients with true aspirin allergies, salicylate hypersensitivity, or aspirin-induced asthma must avoid salicylic acid peels entirely due to the risk of allergic contact dermatitis and cross-reactive bronchospasm."
    },
    {
      question: "How long after a peel can I resume active retinoids?",
      answer: "Retinoids should be withheld for 5 to 7 days post-peel, or until all visible peeling, dryness, and erythema have completely subsided and the stratum corneum barrier has regenerated. Introducing retinoids prematurely can cause severe barrier disruption and secondary hyperpigmentation."
    }
  ],
  references: [
    "Kligman D, Kligman AM. Salicylic acid as a peeling agent for the treatment of acne. Dermatol Surg. 1998;24(3):325-328. https://doi.org/10.1111/j.1524-4725.1998.tb04162.x",
    "Sharad J. Glycolic acid peel therapy – a current review. Clin Cosmet Investig Dermatol. 2013;6:281-288. https://doi.org/10.2147/CCID.S34029",
    "Bari AU. Peeling with salicylic acid in active acne and post-acne scarring in skin types IV-VI. J Coll Physicians Surg Pak. 2008;18(8):471-474 — https://pubmed.ncbi.nlm.nih.gov/?term=Bari%20AU.%20Peeling%20with%20salicylic%20acid%20in%20active%20acne%20and%20post-acne%20scarring%20in%20skin%20types%20IV-VI.%20J%20Coll%20Physicians%20Surg%20Pak.%202008%3B18(8)%3A471-474.",
    "Kornhauser A, Coelho SG, Hearing VJ. Applications of hydroxy acids: classification, mechanisms, and photoefficacy. Clin Cosmet Investig Dermatol. 2010;3:135-142. https://doi.org/10.2147/CCID.S9042"
  ]
};

export default article;