import type { Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

const article: Article = {
  author: authorName,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  authorCredentials: credentials,
  slug: "botox-for-gummy-smile-llsan-anatomy-dosage",
  title: "Botox for Gummy Smile (2026): LLSAN Anatomy, Injection Points & Dosage Guide",
  seoTitle: "Botox for Gummy Smile: LLSAN Anatomy & Doctor Dose Guide",
  excerpt: "An aesthetic physician's anatomical guide to treating excessive gingival display with botulinum toxin. Master the facial musculature (LLSAN, LLS…",
  topic: "Injectables & Neuromodulators",
  category: "Neuromodulators & Facial Aesthetics",
  image: "/images/journal/77-botox-for-gummy-smile-llsan-anatomy-dosage.jpeg",
  imageAlt: "Aesthetic medicine consultation setup with an anatomical facial musculature chart, sterile micro-syringe, and glass toxin vial on champagne marble.",
  imageWidth: 1376,
  imageHeight: 768,
  readMinutes: 14,
  date: "December 12, 2026",
  reviewedDate: "December 12, 2026",
  primaryKeyword: "botox for gummy smile",
  directAnswer: "A gummy smile (more than 3–4 mm of gingival display on full smiling) commonly reflects hyperactive upper lip elevators, particularly the levator labii superioris alaeque nasi (LLSAN). Ultra-low botulinum toxin doses (1–2 units per side) at the Yonsei point relax this pull, letting the upper lip drape naturally without impairing speech, eating, or smile symmetry.",
  keyTakeaways: [
    "A youthful, harmonious smile typically displays less than 2 mm of maxillary gingiva; display exceeding 3 to 4 mm is clinically classified as a 'gummy smile'.",
    "The primary anatomical culprit in muscular excessive gingival display is the Levator Labii Superioris Alaeque Nasi (LLSAN) muscle.",
    "The injection is performed at the 'Yonsei Point'—an anatomical triangle located approximately 1 cm lateral to the alar facial groove.",
    "Micro-dosing is mandatory: 1 to 2.5 units of onabotulinumtoxinA per side prevents upper lip elongation, ptosis, and functional oral incompetence (difficulty drinking through a straw or pronouncing plosive consonants)."
  ],
  clinicalWarning: "Never exceed 2.5 units of botulinum toxin per side during an initial gummy smile treatment. Over-dosing or placing the injection too low or too lateral can paralyze the adjacent Zygomaticus major muscle, resulting in catastrophic facial asymmetry, an inability to raise the oral commissure, or a 'joker-like' frozen snarl that persists for 3 to 4 months.",
  decisionRows: [
    {
      concern: "Anterior Gummy Smile (Excessive gum display concentrated strictly under the central upper incisors)",
      typicalPlan: "1.0 to 2.0 units of onabotulinumtoxinA injected bilaterally at the Yonsei point directly targeting the LLSAN muscle.",
      clinicalNote: "Selectively relaxes the alar and labial heads of the LLSAN, lowering the central cupid's bow by 2 to 4 mm without altering lateral oral commissure movement.",
      recoveryEstimate: "Initial onset at day 3; peak clinical effect at day 10 to 14",
      suitablePhototypes: "All anatomical candidates"
    },
    {
      concern: "Posterior or Lateral Gummy Smile (Gum display exposed predominantly over canine and premolar areas)",
      typicalPlan: "1.0 unit targeting the Levator Labii Superioris (LLS) and Zygomaticus minor muscles, placed slightly lower and lateral to the pyriform aperture.",
      clinicalNote: "Inhibits lateral lip retraction without freezing the main smiling vector governed by the Zygomaticus major.",
      recoveryEstimate: "Full correction established within 10 days",
      suitablePhototypes: "All candidates"
    },
    {
      concern: "Mixed High-Exposure Smile with Very Thin Upper Lip Inversion",
      typicalPlan: "Toxin gummy smile micro-dosing (1.5 units per side) combined with 0.5 ml of soft hyaluronic acid lip filler (vermilion border projection).",
      clinicalNote: "Toxin prevents dynamic curling of the orbicularis oris while subtle filler adds structural bulk, maintaining vermilion display throughout smile excursion.",
      recoveryEstimate: "Immediate volume with toxin settling at 14 days",
      suitablePhototypes: "Ideal for patients whose upper lip rolls inward upon smiling"
    },
    {
      concern: "Severe Skeletal Vertical Maxillary Excess (>7 mm gum display with retrognathia)",
      typicalPlan: "Medical deferral: refer for maxillofacial surgical evaluation (Le Fort I osteotomy) or periodontic crown lengthening; toxin only as mild adjunct.",
      clinicalNote: "Toxin cannot correct true structural maxillary bone overgrowth; attempting to mask skeletal deformity with heavy neuromodulator results in severe lip ptosis.",
      recoveryEstimate: "Requires surgical intervention for permanent bony repositioning",
      suitablePhototypes: "Skeletal classification"
    }
  ],
  sections: [
    {
      id: "the-clinical-etiology-of-excessive-gingival-display",
      title: "Anatomy of the Smile: Defining the Gummy Smile Threshold",
      paragraphs: [
        "In aesthetic facial medicine, a harmonious smile is evaluated by the dynamic interplay between three anatomical components: the maxillary teeth, the upper lip frame, and the visible gingival scaffold.",
        "Clinical Diagnostic Criteria: In aesthetic analysis, an ideal smile exhibits complete clinical crowns of the maxillary central incisors and reveals no more than 1 to 2 millimetres of pink marginal gingiva. When gingival exposure upon moderate or full spontaneous smiling exceeds 3 to 4 millimetres, it is classified clinically as excessive gingival display (EGD)—colloquially referred to as a 'gummy smile'.",
        "Etiological Triage: Successful treatment mandates identifying the precise anatomical cause. Excessive gingival display arises from four primary mechanisms:",
        "1. Muscular Hyperkinesis: Hyperactivity of the facial elevator musculature that lifts the upper lip too far superiorly upon smiling.",
        "2. Skeletal Vertical Maxillary Excess (VME): Overgrowth of the maxillary bone causing the entire upper dental arch to sit vertically too low relative to the cranial base.",
        "3. Altered Passive Eruption (APE): A periodontal condition where the gingiva fails to recede normally during tooth eruption, leaving healthy clinical crowns buried beneath excess gum tissue.",
        "4. Short Philtral Length: A congenitally deficient upper lip length (measured from the subnasale to the stomion).",
        "Neuromodulator therapy (Botox) is exceptionally effective, safe, and curative *exclusively* for patients whose etiology is driven by muscular hyperkinesis."
      ]
    },
    {
      id: "the-muscular-anatomy-llsan-and-its-allies",
      title: "The Muscular Network: LLSAN, LLS, and the Elevator Complex",
      paragraphs: [
        "The dynamic elevation of the human upper lip is not controlled by a single muscle, but by an intricate, interdigitating muscular complex located within the mid-facial superficial musculoaponeurotic system (SMAS).",
        "1. Levator Labii Superioris Alaeque Nasi (LLSAN): The primary target of gummy smile injections. The LLSAN originates on the upper frontal process of the maxilla near the medial orbital rim. It descends obliquely along the lateral aspect of the nose, splitting into two distinct slips: the medial slip inserts into the alar cartilage of the nostril (dilating the nasal aperture), while the lateral slip blends into the upper lip and orbicularis oris. When hyperactive, the LLSAN sharply pulls the central segment of the upper lip superiorly, producing deep nasolabial folds and exposing the maxillary incisor gingiva.",
        "2. Levator Labii Superioris (LLS): Originates just inferior to the infraorbital margin and inserts broadly into the lateral half of the upper lip, responsible for elevating the intermediate lip segment.",
        "3. Zygomaticus Minor: Originates from the malar bone and pulls the corner of the lip upward and laterally.",
        "4. Zygomaticus Major (The 'Do-Not-Touch' Muscle): Originates on the zygomatic arch and inserts into the modiolus. This is the primary smiling muscle that draws the oral commissure superolaterally. Accidental diffusion of botulinum toxin into the Zygomaticus major results in catastrophic unilateral or bilateral smile paralysis."
      ]
    },
    {
      id: "the-yonsei-point-and-injection-technique",
      title: "The Yonsei Point: Precision Needle Placement and Landmark Anatomy",
      paragraphs: [
        "Historically, blind mid-facial injections for gummy smiles frequently resulted in unpredictable side effects. In 2014, landmark anatomical research led by Hwang and colleagues at Yonsei University revolutionized the procedure by identifying a safe, reproducible anatomical landmark known universally as the 'Yonsei Point'.",
        "Defining the Yonsei Point: Anatomical dissection reveals that the LLSAN, Levator Labii Superioris, and Zygomaticus minor converge at a discrete muscular junction before fanning out into the lip. This intersection forms an anatomical triangle situated:",
        "• Approximately 10 millimetres (1 centimetre) lateral to the alar facial groove (the lateral crease of the nostril wing).",
        "• Approximately 30 millimetres lateral to the facial midline.",
        "• At the level of the horizontal line bisecting the nasal ala.",
        "Clinical Injection Technique: With the patient seated comfortably in a semi-reclined clinical examination chair, the clinician asks the patient to smile fully to identify the vector of maximum gingival retraction. The Yonsei point is marked bilaterally. Using a 30-gauge or 32-gauge ultra-fine syringe, the needle is inserted perpendicularly to the skin surface to a depth of approximately 2 to 3 millimetres (reaching the sub-dermal muscular plane). A gentle aspiration test is performed, followed by the slow, unpressured delivery of the micro-dose."
      ]
    },
    {
      id: "dosing-algorithms-and-the-golden-rule-of-micro-dosing",
      title: "Dosing Protocols: Why Conservative Micro-Dosing Is Mandatory",
      paragraphs: [
        "In aesthetic neuromodulation, more is not better—and in the mid-face, excessive dosing is unforgiving. Unlike the glabella or frontalis muscles, which can tolerate dosage variations of several units, the mid-facial elevator complex is extraordinarily delicate.",
        "The Golden Dosing Algorithm (OnabotulinumtoxinA / IncobotulinumtoxinA):",
        "• Mild Gummy Smile (3 to 4 mm exposure): 1.0 Allergan unit per side (total 2 units).",
        "• Moderate Gummy Smile (4 to 6 mm exposure): 1.5 to 2.0 Allergan units per side (total 3 to 4 units).",
        "• Severe Muscular Gummy Smile (>6 mm exposure): Maximum 2.5 units per side (total 5 units).",
        "Reconstitution and Diffusion Control: To prevent unwanted migration into the adjacent Zygomaticus major or buccinator muscles, the neuromodulator must be reconstituted in a concentrated ratio (e.g., 100 units of toxin in 1.0 ml or 2.0 ml of preserved sterile saline). Using higher-dilution volumes (such as 4.0 ml) increases the hydrostatic spread of the fluid droplet, vastly increasing the risk of collateral muscular paralysis.",
        "The Two-Week Review Rule: We maintain an absolute clinical rule in our aesthetics practice: never attempt to achieve 100% correction on day one. Under-treat initially, evaluate the patient at the 14-day mark when the toxin has reached maximum biological plateaus, and add a 0.5-unit micro-touchup only if necessary."
      ]
    },
    {
      id: "complications-and-how-to-avoid-lip-ptosis",
      title: "Clinical Complications: Ptosis, Asymmetry, and Speech Impairment",
      paragraphs: [
        "When performed by unskilled injectors unfamiliar with mid-facial anatomical planes, gummy smile toxin injections can induce distressing, socially debilitating side effects.",
        "1. Upper Lip Ptosis and 'Joker' Elongation: If an excessive dose is administered, the LLSAN and LLS are completely paralyzed. The upper lip loses all dynamic tension and falls flaccidly downward, significantly elongating the philtrum. The patient presents with a flat, lifeless upper lip that covers the entire upper dental arch upon smiling, giving the appearance of an aged, edentulous mouth.",
        "2. Asymmetrical Smile Vector: If the injector places the needle slightly deeper or more lateral on one side than the other, one side of the upper lip will remain elevated while the opposite side drops. This produces a noticeable, crooked sneer that is visible during every conversational smile.",
        "3. Oral Incompetence and Functional Impairment: The LLSAN contributes to lip competence. Severe over-dosing compromises the patient's ability to seal the lips tightly, making it difficult to drink through a straw, pronounce labial/plosive consonants ('B', 'P', 'M'), or rinse the mouth after brushing teeth without liquid leakage.",
        "Management: Because botulinum toxin cannot be dissolved or reversed with an enzyme (unlike hyaluronic acid fillers), these complications can only resolve as the neuromodulator naturally metabolises over an 8-to-12-week period. Prevention through precision anatomical marking is the only true safeguard."
      ]
    },
    {
      id: "longevity-and-adjunctive-treatments",
      title: "Longevity, Maintenance, and Combination Treatment Options",
      paragraphs: [
        "Duration of Action: Due to the micro-doses utilized (1 to 2 units per side) and the intense continuous muscular activity of the mouth during talking, eating, and facial expression, the clinical longevity of gummy smile Botox is typically shorter than upper-face treatments. Patients should expect full clinical correction for approximately 2.5 to 3.5 months, with gradual return of dynamic mobility by month 4.",
        "Combining with Lip Fillers: In patients whose gummy smile is accompanied by a very thin upper lip that 'disappears' (inverts) upon smiling, combining gummy smile toxin with 0.5 ml of soft, cohesive hyaluronic acid lip filler delivers exquisite results. The filler provides structural projection and volume, while the toxin prevents the lip from curling upward beneath the maxillary arch.",
        "Surgical and Periodontal Referrals: Aesthetic physicians must maintain the clinical discipline to say 'no' when toxin is contraindicated. If a patient presents with Altered Passive Eruption (short, square teeth covered by excess fibrous gum tissue), they require referral to a periodontist for surgical crown lengthening or gingivectomy. If the etiology is severe Vertical Maxillary Excess, orthognathic surgery (maxillary impaction) is the definitive anatomical solution."
      ]
    }
  ,
    {
      id: "further-clinical-reading",
      title: "Further clinical reading",
      paragraphs: [
        "- [Botox for Bunny Lines (2026): Nasalis Anatomy, Compensatory Wrinkling & Dosage](/articles/botox-for-bunny-lines-nasalis-anatomy-dosage-guide)\n- [Masseter Botox (2026) — Jawline Slimming, Dosing & Preventing Smile Asymmetry](/articles/masseter-botox-jawline-slimming-bruxism-protocol)\n- [Masseter Botox Smile Change (2026): Risorius Diffusion, Asymmetry & Recovery Timeline](/articles/masseter-botox-smile-change-risorius-diffusion-recovery)",
      ],
    },
  ],
  faqs: [
    {
      question: "How long does it take for gummy smile Botox to work, and how long does it last?",
      answer: "Initial relaxation of the upper lip elevator muscles begins within 3 to 5 days following injection, with the peak aesthetic result visible at day 10 to 14. Because very low micro-doses are utilized (1 to 2.5 units per side) and mid-facial muscles are constantly active, results typically last 3 to 4 months before a maintenance session is required."
    },
    {
      question: "Will gummy smile Botox change the way my smile looks or make me look frozen?",
      answer: "When administered accurately by an experienced physician using the Yonsei landmark point and conservative micro-dosing, your smile will look completely natural—only the excess gum exposure is reduced. However, if an injector uses excessive units or injects too close to the Zygomaticus major muscle, the smile can appear stiff, asymmetric, or elongated."
    },
    {
      question: "Does the gummy smile injection hurt?",
      answer: "Discomfort is minimal. The injection involves a single tiny puncture on each side of the nose using an ultra-fine 32-gauge needle (the thickness of an eyelash). The entire injection takes less than 15 seconds, and topical numbing cream or local ice application can be used beforehand."
    },
    {
      question: "Can gummy smile Botox be reversed if I don't like the result?",
      answer: "Unlike dermal fillers which can be instantly dissolved using hyaluronidase, botulinum toxin cannot be dissolved or reversed. If too much toxin is injected, you must wait for your nerve terminals to naturally regenerate new synaptic proteins, which typically takes 8 to 12 weeks. This is why our clinical philosophy insists upon conservative micro-dosing with a 2-week touchup review."
    }
  ],
  references: [
    "Hwang, W. S., et al. (2014). 'Surface anatomy of the lip elevator muscles for the treatment of gummy smile using botulinum toxin.' The Angle Orthodontist, 84(1), 70–74. PMID: 23805820; DOI: 10.2319/022813-170.1 — https://doi.org/10.2319/022813-170.1",
    "Mazzuco, R., & Hexsel, D. (2010). 'Gummy smile and botulinum toxin: A new approach based on the gingival exposure area.' Journal of the American Academy of Dermatology, 63(6), 1042–1051. PMID: 20864216; DOI: 10.1016/j.jaad.2010.02.053 — https://doi.org/10.1016/j.jaad.2010.02.053",
    "Polo, M. (2005). 'Botulinum toxin type A in the treatment of excessive gingival display.' American Journal of Orthodontics and Dentofacial Orthopedics, 127(2), 214–218. PMID: 15750541; DOI: 10.1016/j.ajodo.2004.09.013 — https://doi.org/10.1016/j.ajodo.2004.09.013",
    "Dinker, S., et al. (2014). 'Botulinum toxin type A for the treatment of excessive gingival display: a systematic review.' Journal of Clinical and Diagnostic Research, 8(10), ZE11–ZE14. PMID: 25478465; PMCID: PMC4253488 — https://pubmed.ncbi.nlm.nih.gov/25478465/"
  ]
};

export default article;
