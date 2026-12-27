import { ArticleInput as Article } from "@/data/editorial";
import { authorName, credentials } from "@/data/article-shared";

export const article: Article = {
  slug: "pulsed-dye-laser-bruising-purpura-healing-guide",
  title: "Pulsed Dye Laser Bruising & Purpura (2026): Healing Timeline, Phototype Safety & Red Flags",
  seoTitle: "PDL Bruising & Purpura Healing Guide | Dr. Zoya Arshad",
  excerpt:
    "Why 595 nm pulsed dye laser bruises: purpuric vs non-purpuric settings, a day-by-day purpura timeline, vitamin K and arnica evidence, and PIH risk in…",
  author: authorName,
  credentials: credentials,
  reviewedBy: "Dr. Zoya Arshad",
  reviewedByTitle: "MBBS, RMP | UK-Certified Aesthetic Physician",
  status: "published",
  category: "Medical Laser & Energy Devices",
  topic: "Vascular Laser Recovery & Purpura Management",
  image: "/images/journal/139-pulsed-dye-laser-bruising-purpura-healing-guide.jpeg",
  imageAlt:
    "Editorial clinical still life of cooling gel packs, arnica and vitamin K recovery creams, mineral SPF 50, and a hand mirror on a pale stone surface",
  imageWidth: 1376,
  imageHeight: 768,
  readMinutes: 21,
  date: "December 28, 2026",
  reviewedDate: "December 28, 2026",
  primaryKeyword: "pulsed dye laser bruising",
  directAnswer:
    "Pulsed dye laser (595 nm) treatments can produce flat, non-blanching purple bruising called purpura when the vessel-coagulating fluence deliberately ruptures superficial capillaries. Purpura usually appears within minutes, deepens over 24–48 hours, and fades through green-brown shades over 7–14 days. Non-purpuric settings produce transient redness instead, with far less downtime and lower pigment risk.",
  clinicalWarning:
    "Seek same-day review if post-PDL bruising becomes raised, hot, or painful, if the treated site develops blisters, honey-coloured crusting, or spreading redness, or if pigment turns darker than the surrounding skin rather than fading. Any sudden swelling of the eyelids, lips, or throat after facial laser needs emergency assessment. Patients on anticoagulants or with a bleeding disorder must disclose this before treatment.",
  keyTakeaways: [
    "**Purpura is a deliberate endpoint, not a complication** when PDL runs at purpuric fluences: high-energy 585–595 nm pulses rupture fragile papillary capillaries so the vessel seals by thrombosis rather than by gentle heat coagulation.",
    "**Purpuric settings** suit resistant papular rosacea, thin plaque psoriasis, hypertrophic or keloid scars, and mature port-wine stains; **sub-purpuric settings** (longer pulse widths, lower fluence, dynamic cooling) suit facial telangiectasia, post-inflammatory erythema, and darker phototypes.",
    "**Bruising peaks at 24–48 hours** and resolves over 7–14 days as macrophages clear extravasated haemoglobin through biliverdin (green) and haemosiderin (yellow-brown) stages.",
    "**Evidence for topical vitamin K and arnica is modest**: a small randomised trial showed faster resolution of laser-induced bruising with vitamin K oxide cream, while arnica data remain weak and inconsistent. Neither replaces sun protection.",
    "**Across Fitzpatrick phototypes IV–VI**, purpuric PDL carries measurable post-inflammatory hyperpigmentation and, rarely, punctate hypopigmentation risk — so sub-purpuric parameters, test patches, and pre-treatment tyrosinase inhibition are strongly preferred.",
  ],
  decisionRows: [
    {
      label: "Energy & Pulse Setting",
      valueA: "Purpuric PDL: 585–595 nm, fluence ~5–8 J/cm², pulse 0.45–1.5 ms",
      valueB: "Non-purpuric PDL: 595 nm, fluence ~3–6 J/cm², pulse 3–10 ms + cooling",
    },
    {
      label: "Clinical Endpoint",
      valueA: "Immediate grey-blue discolouration → flat purple purpura within minutes",
      valueB: "Transient perivascular erythema with mild oedema, no extravasation",
    },
    {
      label: "Best-Fit Indications",
      valueA: "Hypertrophic scars, keloids, thick papular rosacea, ossified port-wine stains",
      valueB: "Facial telangiectasia, post-inflammatory erythema, striae rubra, phototype IV–VI",
    },
    {
      label: "Downtime & Healing",
      valueA: "7–14 days of visible bruising; cosmetic camouflage advisable",
      valueB: "2–48 hours of pinkness; most patients return to work same day",
    },
    {
      label: "Phototype Caution (IV–VI)",
      valueA: "High PIH risk — reserve for test-patched, primed, low-density passes",
      valueB: "Preferred first-line; still requires conservative fluence and SPF 50+",
    },
  ],
  sections: [
    {
      heading: "1. Why 595 nm Pulsed Dye Laser Bruises: Chromophore Physics & Purpura Biology",
      content: `The pulsed dye laser (PDL) at **585–595 nm** sits precisely on an absorption peak of **oxyhaemoglobin**, and a secondary peak of methaemoglobin as blood heats inside a vessel. That selectivity is the whole point: light absorbed by blood converts to heat within milliseconds, the vessel wall coagulates, and the abnormal capillary is closed off without unnecessary damage to the surrounding dermis. This principle was established in the foundational work on selective photothermolysis by Anderson and Parrish, and it still underwrites modern vascular laser practice.

What changes from patient to patient — and from indication to indication — is **how violently that heat is delivered**. Two events can occur inside a treated vessel:

- **Coagulation (non-purpuric).** When the pulse duration is longer than the thermal relaxation time of the vessel, or fluence is moderate, blood heats enough to denature endothelium and induce thrombosis while the vessel wall stays intact. Clinically you see transient erythema, slight warmth, mild perivascular oedema, and perhaps a faint greyish streak that fades within minutes.
- **Rupture (purpuric).** When an intense, very short pulse deposits energy faster than the vessel wall can dissipate it, intraluminal pressure rises abruptly and the **capillary wall ruptures**, releasing erythrocytes into the papillary dermis. That extravasated blood is the flat, deep purple lesion we call **purpura**, and it appears grey-blue under the overlying epidermis within seconds to minutes.

Purpura is therefore a **dose-related physical endpoint**, not an infection, not a burn, and not a sign that something went wrong. It is, however, a genuine 1–2 week cosmetic event with real pigmentary consequences in melanin-rich skin — which is why modern practice separates purpuric from sub-purpuric protocols rather than treating PDL as a single intervention.

Patients often first meet PDL through treatment of **post-inflammatory erythema** after acne, thin superficial telangiectasias around the nose, rosacea, or a resolving scar. For the distinction between red post-acne marks and brown ones, our guide to [PIE versus PIH](/articles/pie-vs-pih-difference-treatment-guide) covers why vascular light only works on the red, haemoglobin-driven component.`,
    },
    {
      heading: "2. Purpuric vs Non-Purpuric Protocols: Choosing by Indication",
      content: `The decision between bruising and non-bruising parameters is one of the most consequential conversations to have *before* the first pulse. Patients who expect a lunchtime laser and wake up with a plum-coloured cheek are understandably distressed; patients who booked three days off for a deep purpuric scar session expecting no bruising are equally unsettled.

| Clinical Target | Preferred PDL Setting | Expected Endpoint | Typical Downtime |
| :--- | :--- | :--- | :--- |
| Facial telangiectasia & rosacea | Non-purpuric (3–10 ms, lower fluence, cooling) | Pink flush fading in minutes to hours | Same day to 24 hours |
| Post-inflammatory erythema (acne) | Non-purpuric or sub-purpuric | Mild diffuse redness | 1–2 days |
| Striae rubra (early red stretch marks) | Non-purpuric to mild purpuric | Pink → faint bruise | 2–5 days |
| Hypertrophic scars & keloids | Purpuric | Uniform purple bruising along the scar | 7–10 days |
| Plaque psoriasis (selected, refractory) | Purpuric | Deep uniform purpura across plaque | 7–14 days |
| Mature port-wine stain | Purpuric (often high fluence, older lesions) | Patchy or confluent purpura | 7–14 days |
| Warts, verrucae (vascular ablation rationale) | Mildly purpuric | Punctate purpura around lesion | 3–7 days |

The logic is straightforward. **Deeper, thicker, or more fibrotic vascular targets** — keloid collagen, thick psoriatic plaque, densely packed malformed vessels in an older port-wine stain — demand a larger haemoglobin-derived injury to the vessel bed, which usually means a purpuric endpoint. **Superficial, cosmetic, and high-visibility targets** on facial skin do better with gentler, longer pulses that coagulate without rupturing.

Two technical levers decide which side of the line you land on:

1. **Pulse duration relative to vessel diameter.** Small papillary capillaries (10–50 µm) rupture easily with sub-millisecond pulses; larger venules (100–300 µm) need longer pulse widths (3–40 ms) to be heated throughout, which also favours coagulation over rupture.
2. **Fluence and pass technique.** Stacked, overlapping 10 mm spots at high energy reliably produce confluent purpura; larger spot sizes with lower fluence, adequate epidermal cooling, and non-overlapping passes tend to yield erythema only.

For patients whose real complaint is melasma or epidermal pigment rather than vascular redness, PDL is the wrong instrument entirely — light-based pigment work in melanin-rich skin is better served by carefully chosen filters and wavelengths reviewed in our comparison of [BBL, IPL and photofacial safety in darker skin](/articles/bbl-vs-ipl-photofacial-dark-skin-safety).`,
    },
    {
      heading: "3. Day-by-Day Healing Timeline of PDL Purpura",
      content: `Knowing what "normal" looks like reduces both anxiety and unnecessary clinic calls. Purpura evolution is remarkably predictable, and the sequence below describes a typical facial or neck treatment at purpuric settings. Body sites and lower-extremity lesions clear more slowly.

### Day 0 — Minutes to Hours After Treatment
A grey-blue cast appears under the skin immediately, darkening to a flat, sharply purple patch within 30–60 minutes. The area feels **warm and slightly swollen**, similar to a mild sunburn. Cool gel packs (never bare ice directly against skin) or chilled saline compresses for 10 minutes several times over the first evening reduce throbbing. Sleep with the head slightly elevated.

### Day 1 — Peak Colour Intensity
Purpura reaches its darkest, most uniform purple-black, sometimes with a surrounding halo of pink erythema that is not bruising at all but the expected perivascular tissue response. **Mild to moderate swelling is normal**, particularly around the lower eyelid and malar area where dermis is thin. Note that bruising after injectable procedures — for example the needle-point haze described in our [Nefertiti lift guide](/articles/nefertiti-lift-botox-platysma-neck-jawline-contouring) — follows a different timeline and mechanism, because it comes from needle trauma rather than deliberate vessel rupture.

### Days 2–3 — Colour Transition Begins
Haemoglobin begins its enzymatic breakdown: macrophages degrade haeme to **biliverdin**, turning the lesion green at the periphery while the centre stays dark violet. The bruise starts to look patchy rather than solid, and tenderness is usually resolving. Any remaining sting or heat should be improving, not worsening.

### Days 4–6 — Dissolution Phase
Greens shift to **yellow-brown** as bilirubin and haemosiderin accumulate yet continue to be cleared. In Fitzpatrick I–III, this phase is typically over by day 6–8. In melanin-rich skin, the yellow-brown tinge can linger as subtle discolouration that looks superficially similar to early hyperpigmentation.

### Days 7–10 — Clearing and Re-evaluation
Most facial purpura clears by days 7–10. Scars, keloids, and body treatments may take 10–14 days. The newly revealed skin may be slightly pink; this fading erythema is expected and generally improves over 2–4 weeks.

### Days 10–14 — When Pigment Questions Begin
If a patch is *darker than the surrounding skin rather than lighter*, and it stays brown or grey after the yellow-green stage finishes, that is **post-inflammatory hyperpigmentation (PIH)** rather than residual bruising. It usually appears 10–14 days after treatment as a soft brown shadow matching the shape of the purpuric patch. Distinguishing it early matters, because prompt pigment-directed care is far more effective than waiting three months.

Recovery differs meaningfully by body site. Periorbital skin clears fast but swells most; lower-leg purpura clears slowest and can look striking for two weeks or more. If you are scheduling PDL alongside resurfacing, count recovery windows honestly — the layered timelines in our [Fraxel Dual recovery guide](/articles/fraxel-dual-laser-recovery-timeline-day-by-day) explain why fractional devices need their own separate planning before or after a vascular session.`,
    },
    {
      heading: "4. Vitamin K, Arnica & Topical Rescue: What the Evidence Supports",
      content: `Patients searching "how to fade laser bruises fast" enter a crowded market of arnica gels, vitamin K creams, bromelain tablets, and copper-containing sticks. It is worth separating the evidence from the marketing.

**Topical vitamin K oxide.** Small randomised work has examined vitamin K oxide 1% cream after laser treatment. In one double-blind study of patients undergoing pulsed dye laser, the vitamin K cream group had a statistically significant shortening of bruise resolution time compared with placebo. The mechanism is plausible — vitamin K is a cofactor in the gamma-carboxylation steps of the coagulation cascade — but the evidence base is a handful of small trials, some with industry sponsorship. A practical approach: gentle, fragrance-free vitamin K oxide creams are reasonable from **day 2** once the skin is intact, but they do not replace photoprotection and do not fix a poorly chosen fluence.

**Arnica montana.** Arnica is the most heavily marketed bruise remedy and the least convincing. A systematic review of placebo-controlled homeopathic arnica trials found methodological weakness and inconsistent effects. Some topical high-dose arnica preparations reduce visible swelling modestly, but topical arnica is a recognised cause of **allergic contact dermatitis**, with a well-documented pattern of vesicles and pruritic halos in sensitised individuals. Applying an allergen to freshly lasered skin is a poor trade.

**Bromelain, iron, and other extras.** Oral bromelain (a pineapple protease) is sometimes recommended to reduce post-procedural oedema; trial data are limited and formulation-dependent. Supplemental iron does not speed clearing of extravasated blood. Topical dimethicone, panthenol and bland petrolatum-based balms support barrier comfort without affecting resolution speed.

**What genuinely helps**, ranked by strength of rationale:

1. **Cool compresses for the first 6–12 hours.** Reduces swelling and pain, narrowing the dermal distance the purpuric patch appears to cover.
2. **Sleeping elevated and avoiding hot showers, saunas, alcohol and strenuous exertion for 48 hours.** Heat and vasodilation contribute to swelling and further extravasation.
3. **Strict broad-spectrum mineral SPF 50+ with iron oxide tint for exposed sites, from day 1 onwards.** UV-stimulated melanin synthesis converts a "harmless" purpura into stubborn PIH — the single most preventable complication in this entire timeline.
4. **Physical or mineral camouflage cosmetics**, applied after the first 24–48 hours to intact, non-crusted skin, makes the recovery phase socially manageable. Start on a small tested area first.
5. **Avoiding aspirin, NSAIDs (unless medically required) and fish-oil megadoses for 48–72 hours after treatment**, in consultation with your physician, if you bruise easily. Never stop prescribed anticoagulants without medical advice.

If you are treating dark-circled or thin periorbital skin instead of a vascular lesion, the same caution principle applies to a different problem set — see the [PDRN and polynucleotide under-eye overview](/articles/polynucleotides-under-eyes-pdrn-dark-circles-guide) for how periocular plans are staged.`,
    },
    {
      heading: "5. Phototype-Safe PDL in Fitzpatrick IV–VI",
      content: `Skin of colour has more melanin in the epidermis and a reactive melanocyte population that responds to injury with pigment deposition. Purpuric PDL is, mechanically, a controlled dermal bleed, and the associated inflammation is a genuine drive for **post-inflammatory hyperpigmentation**. Practically, the risk is not theoretical: case series of PDL in darker phototypes document both PIH and, less commonly, **punctate hypopigmentation** at the treated site.

Four safeguards, in descending order of importance:

**1. Select non-purpuric or minimally purpuric parameters.** Longer pulse widths (3–10 ms), lower fluences, larger spot sizes with modest overlap, and vigorous epidermal cooling (cryogen spray, forced cold air, or chilled gel contact) shift the endpoint from rupture to coagulation. The clinical response in telangiectasia and PIE is often just as good, with a fraction of the downtime.

**2. Test patch on a concealed or representative site.** Treat a 1 cm area, wait 4–6 weeks, and inspect for hyper- or hypopigmentation before committing to a full face or body protocol. This is standard practice, not excessive caution.

**3. Pretreat with tyrosinase-directed care.** Two to four weeks of azelaic acid, alpha-arbutin, or topical tranexamic acid — plus daily iron-oxide-tinted SPF 50+ — reduces post-procedure pigment response. Our [pre-peel and resurfacing priming protocol](/articles/pre-peel-priming-tyrosinase-inhibitors-protocol) sets out the timeline in detail.

**4. Plan the season.** Voluntary procedures fare best when UV exposure is lowest; the rationale and the caveats for scheduling energy-based treatments in cold months are set out in [laser treatments in winter: seasonal safety](/articles/laser-treatments-in-winter-resurfacing-safety).

When PIH does appear after a purpuric session, it is usually epidermal and responsive to a structured anti-inflammatory and pigment-blocking regimen over 8–16 weeks. Patients in high-AQI urban climates — Lahore, Karachi, Delhi, Lahore's winter smog season — should know that particulate exposure is an independent driver of barrier disruption and pigment reactivity; a resumed barrier programme makes the pigment phase shorter. If hypopigmentation rather than hyperpigmentation occurs, the conversation is different and should begin early: the mechanisms and reversal options for post-procedural pale spots are covered in [hypopigmentation after chemical peels](/articles/hypopigmentation-after-chemical-peel-causes-reversal).`,
    },
    {
      heading: "6. Urgent Red Flags: When Bruising Is Not Normal Purpura",
      content: `Purpura should be flat, tender for at most 48 hours, and progressively lighter. Contact your treating clinic the same day if any of the following occur:

- **Blisters, weeping, or open erosions** over the treated area — suggests epidermal injury from excessive fluence, inadequate cooling, or phototype mismatch. These need prompt assessment, wound care, and occasionally topical or systemic anti-inflammatory treatment.
- **Rapidly swelling, hot, painful, red streaks spreading beyond the treated patch** — possible bacterial cellulitis or, more rarely with facial treatments, erysipelas.
- **Pustules, honey-coloured crusts, or greasy scale appearing at days 3–5** — local infection, or reactivation of perioral herpes simplex, which requires antiviral therapy rather than antibiotic cream.
- **Itchy raised wheals rather than flat discolouration** — urticarial reaction or contact dermatitis, often to a post-care product rather than the laser itself.
- **Nodules, induration, or a firm lump developing beneath a treated scar or keloid at 2–6 weeks** — may indicate fibrotic response requiring adjusted future settings.
- **New dark grey-brown patches persisting beyond 3 weeks** — early PIH requiring a pigment plan.
- **Facial or periorbital swelling with breathing or swallowing difficulty, or lip/tongue swelling** — anaphylaxis management; emergency services immediately.
- **Bruising appearing spontaneously outside the treated field** — if you bruise elsewhere, or the treated patch does not lighten at all over two weeks, this warrants investigation of coagulation status or medication interaction.

Otherwise, "too much bruising" after a purpuric session usually means the fluence was high, passes overlapped, or cooling was insufficient. Speak to your clinician before booking a repeat series; the second session can almost always be dialled down.`,
    },
    {
      heading: "7. Practical Recovery Checklist: Clinic & Home", content: `The recovery plan below mirrors what is typically handed to patients after a purpuric PDL session. Yours will be personalised to site, phototype, and indication.

| Phase | Do | Avoid |
| :--- | :--- | :--- |
| **Hours 0–6** | Cool compresses 10 min on/off; take photographs for your clinician; rest | Hot showers, saunas, alcohol, strenuous exercise, direct sun |
| **Days 1–3** | Gentle cold-lukewarm rinse; bland petrolatum-based gel; mineral SPF 50+ outdoors; sleep elevated | Picking or scrubbing purpura, vitamin C serums, retinoids, AHAs/BHAs, arnica gels on fresh skin |
| **Days 4–8** | Continue sunscreen; resume gentle moisturiser; conceal with mineral camouflage if desired; review photographs | Aggressive exfoliation, facial massage, threading/waxing over the treated site, steam rooms |
| **Days 9–14** | Assess for residual brownness; resume tyrosinase inhibitors once skin is fully intact | Restarting retinoids early if you have darker phototypes — wait for clinician review |
| **Weeks 2–4** | Clinical photography review; adjust next session parameters | Booking a second purpuric session less than 3–4 weeks apart |

Most patients need **two to four sessions spaced four to six weeks apart** for telangiectasia or PIE, and more for scars or port-wine stains. Ask for a written summary of the settings and endpoint so the next clinician — if you are travelling between cities — can match the plan. If you need individual guidance on purpuric versus non-purpuric settings for your own skin, you can [book an online consultation](/consultation) and share your treatment history and clinical photographs.`,
    },
  ],
  faqs: [
    {
      question: "How long does bruising last after pulsed dye laser?",
      answer:
        "Facial purpura typically peaks at 24–48 hours and clears within 7–10 days. Scars, keloids, and body or leg treatments commonly take 10–14 days. The bruise transitions from deep purple to green, then yellow-brown before fading, which is normal haemoglobin breakdown rather than worsening injury.",
    },
    {
      question: "Why does pulsed dye laser cause bruising when other lasers do not?",
      answer:
        "At 595 nm the laser targets oxyhaemoglobin in blood vessels. Purpuric settings deliver energy so quickly that the capillary wall ruptures and red blood cells leak into the dermis. Non-purpuric settings use longer pulse widths and lower fluence, so vessels coagulate and close without rupture — producing redness instead of bruising.",
    },
    {
      question: "Does vitamin K cream or arnica help fade laser bruising faster?",
      answer:
        "Evidence is modest. A small randomised study found topical vitamin K oxide shortened bruise resolution after laser treatment, while arnica trials show inconsistent results and topical arnica can cause allergic contact dermatitis. Cool compresses, avoiding heat and alcohol for 48 hours, and daily broad-spectrum sunscreen reliably help more.",
    },
    {
      question: "Is pulsed dye laser safe for Fitzpatrick skin types IV–VI?",
      answer:
        "Yes, with the right parameters and safeguards. Purpuric settings carry a meaningful risk of post-inflammatory hyperpigmentation and occasional hypopigmentation in melanin-rich skin, so clinicians prefer sub-purpuric parameters with cooling, a test patch, two to four weeks of tyrosinase-inhibitor priming, and strict daily sunscreen.",
    },
    {
      question: "What should I do if my bruise is not fading or the skin becomes darker?",
      answer:
        "Flat bruising that lightens gradually between days 3 and 10 is normal. If the skin stays brown or grey beyond three weeks, or becomes darker rather than lighter, contact your treating clinic for a pigment assessment. Blisters, spreading redness, warmth, honey-coloured crusts, or increasing pain need same-day medical review.",
    },
  ],
  references: [
    {
      title: "Selective photothermolysis: precise microsurgery by selective absorption of pulsed radiation — https://pubmed.ncbi.nlm.nih.gov/?term=Selective%20photothermolysis%3A%20precise%20microsurgery%20by%20selective%20absorption%20of%20pulsed%20radiation",
      journal: "Science — https://pubmed.ncbi.nlm.nih.gov/?term=Science",
      year: "1983 — https://pubmed.ncbi.nlm.nih.gov/?term=1983",
      doi: "https://doi.org/10.1126/science.6836297",
    },
    {
      title: "The effects of topical vitamin K on bruising after laser treatment — https://pubmed.ncbi.nlm.nih.gov/?term=The%20effects%20of%20topical%20vitamin%20K%20on%20bruising%20after%20laser%20treatment",
      journal: "J Am Acad Dermatol — https://pubmed.ncbi.nlm.nih.gov/?term=J%20Am%20Acad%20Dermatol",
      year: "2002 — https://pubmed.ncbi.nlm.nih.gov/?term=2002",
      doi: "https://doi.org/10.1067/mjd.2002.120453",
    },
    {
      title: "Efficacy of homeopathic arnica: a systematic review of placebo-controlled clinical trials — https://pubmed.ncbi.nlm.nih.gov/?term=Efficacy%20of%20homeopathic%20arnica%3A%20a%20systematic%20review%20of%20placebo-controlled%20clinical%20trials",
      journal: "Arch Surg — https://pubmed.ncbi.nlm.nih.gov/?term=Arch%20Surg",
      year: "1998 — https://pubmed.ncbi.nlm.nih.gov/?term=1998",
      doi: "https://doi.org/10.1001/archsurg.133.11.1187",
    },
    {
      title: "Improvement of facial acne scars by the 585 nm flashlamp-pumped pulsed dye laser — https://pubmed.ncbi.nlm.nih.gov/?term=Improvement%20of%20facial%20acne%20scars%20by%20the%20585%20nm%20flashlamp-pumped%20pulsed%20dye%20laser",
      journal: "J Am Acad Dermatol — https://pubmed.ncbi.nlm.nih.gov/?term=J%20Am%20Acad%20Dermatol",
      year: "1996 — https://pubmed.ncbi.nlm.nih.gov/?term=1996",
      doi: "https://doi.org/10.1016/S0190-9622(96)90501-0",
    },
  ],
};

export default article;
