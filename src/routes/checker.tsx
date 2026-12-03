import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Beaker, CheckCircle, AlertTriangle, XCircle, RotateCcw } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { PageIntro } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";
import checkerCss from "../checker.css?url";

export const Route = createFileRoute("/checker")({
  head: () => ({
    meta: [
      { title: "Ingredient Compatibility Checker | Dr. Zoya Skin" },
      {
        name: "description",
        content:
          "Check whether two skincare actives can be safely combined — with Fitzpatrick-aware clinical guidance from Dr. Zoya Arshad.",
      },
      { property: "og:title", content: "Ingredient Compatibility Checker | Dr. Zoya Skin" },
      {
        property: "og:description",
        content:
          "Instantly check if retinol, vitamin C, acids, niacinamide and more can be used together safely.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: checkerCss }],
  }),
  component: CheckerPage,
});

// ───────────────────── Ingredient definitions ─────────────────────

type IngredientId =
  | "retinoid"
  | "vitamin-c"
  | "aha-bha"
  | "niacinamide"
  | "azelaic"
  | "benzoyl-peroxide"
  | "peptides"
  | "hyaluronic"
  | "spf"
  | "ceramides";

interface Ingredient {
  id: IngredientId;
  name: string;
  shortName: string;
  category: string;
  description: string;
}

const INGREDIENTS: ReadonlyArray<Ingredient> = [
  {
    id: "retinoid",
    name: "Retinoids (Retinol / Tretinoin)",
    shortName: "Retinol",
    category: "Cell turnover",
    description: "Vitamin A derivatives that accelerate cell turnover and collagen production.",
  },
  {
    id: "vitamin-c",
    name: "Vitamin C (L-Ascorbic Acid)",
    shortName: "Vitamin C",
    category: "Antioxidant",
    description: "Powerful antioxidant that brightens, protects against UV damage, and supports collagen.",
  },
  {
    id: "aha-bha",
    name: "AHA / BHA (Glycolic, Salicylic Acid)",
    shortName: "AHA / BHA",
    category: "Exfoliant",
    description: "Chemical exfoliants that remove dead skin cells and unclog pores.",
  },
  {
    id: "niacinamide",
    name: "Niacinamide (Vitamin B3)",
    shortName: "Niacinamide",
    category: "Barrier support",
    description: "Reduces inflammation, regulates sebum, and strengthens the skin barrier.",
  },
  {
    id: "azelaic",
    name: "Azelaic Acid",
    shortName: "Azelaic Acid",
    category: "Brightening",
    description: "Treats pigmentation, rosacea, and acne — safe for long-term use in melanin-rich skin.",
  },
  {
    id: "benzoyl-peroxide",
    name: "Benzoyl Peroxide",
    shortName: "Benzoyl Peroxide",
    category: "Acne treatment",
    description: "Antibacterial acne treatment that kills acne-causing bacteria.",
  },
  {
    id: "peptides",
    name: "Peptides",
    shortName: "Peptides",
    category: "Collagen support",
    description: "Short chains of amino acids that signal collagen production and support skin firmness.",
  },
  {
    id: "hyaluronic",
    name: "Hyaluronic Acid",
    shortName: "Hyaluronic Acid",
    category: "Hydration",
    description: "Humectant that binds water into the skin for plump, hydrated texture.",
  },
  {
    id: "spf",
    name: "Sunscreen (SPF 50+)",
    shortName: "Sunscreen",
    category: "Protection",
    description: "Non-negotiable daily protection — mineral SPF preferred for Fitzpatrick III–VI.",
  },
  {
    id: "ceramides",
    name: "Ceramides",
    shortName: "Ceramides",
    category: "Barrier repair",
    description: "Lipids that rebuild the stratum corneum barrier and prevent moisture loss.",
  },
];

// ───────────────────── Compatibility matrix ─────────────────────

type CompatibilityStatus = "safe" | "caution" | "risk";

interface CompatibilityResult {
  status: CompatibilityStatus;
  label: string;
  icon: "check" | "alert" | "x";
  rationale: string;
  applicationTip: string;
}

// Key for the matrix: sorted pair "a|b"
const COMPATIBILITY: Record<string, CompatibilityResult> = {
  // Retinoid + Vitamin C → caution
  "retinoid|vitamin-c": {
    status: "caution",
    label: "Caution — Alternate AM/PM",
    icon: "alert",
    rationale:
      "L-ascorbic acid (vitamin C) is most effective at a low pH (~3.5), while retinoids prefer a neutral to slightly acidic environment. Using them together can destabilise both and increase irritation, especially in Fitzpatrick III–VI skin where irritation leads to PIH.",
    applicationTip:
      "Use vitamin C in the morning (AM) and retinol at night (PM). This also gives you vitamin C's antioxidant protection during the day.",
  },
  // Retinoid + AHA/BHA → risk
  "aha-bha|retinoid": {
    status: "risk",
    label: "High Barrier Risk",
    icon: "x",
    rationale:
      "Combining retinoids with exfoliating acids (glycolic, salicylic) in the same session overloads the barrier, causing severe irritation, flaking, and post-inflammatory hyperpigmentation — especially dangerous in Fitzpatrick IV–VI skin.",
    applicationTip:
      "Alternate nights: retinol one night, AHA/BHA the next, with a recovery night in between. Never layer them in the same application.",
  },
  // Retinoid + Niacinamide → safe
  "niacinamide|retinoid": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Niacinamide and retinoids work beautifully together. Niacinamide actually reduces the irritation and barrier disruption that retinoids can cause, making the combination gentler and more effective — particularly valuable in melanin-rich skin.",
    applicationTip:
      "Apply niacinamide first, let it absorb for 1–2 minutes, then layer retinol on top. Both can be used in the PM.",
  },
  // Retinoid + Azelaic → safe
  "azelaic|retinoid": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Azelaic acid and retinoids complement each other well — azelaic addresses pigmentation and inflammation while retinoid handles turnover. Both are safe for long-term use in Fitzpatrick III–VI.",
    applicationTip:
      "Azelaic acid in the AM, retinol in the PM. Or layer azelaic first, then retinol at night if your skin tolerates it.",
  },
  // Retinoid + Benzoyl Peroxide → risk
  "benzoyl-peroxide|retinoid": {
    status: "risk",
    label: "High Degradation Risk",
    icon: "x",
    rationale:
      "Benzoyl peroxide oxidises retinoids, rendering them ineffective. Together they also cause excessive dryness and irritation. This combination wastes your retinoid investment and risks barrier damage.",
    applicationTip:
      "Use benzoyl peroxide in the AM and retinol in the PM — and only if your skin is already accustomed to both. Adapalene (a retinoid) is more stable with BP if you must combine.",
  },
  // Retinoid + Peptides → safe
  "peptides|retinoid": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Peptides and retinoids are a powerful anti-ageing combination. Retinoids stimulate collagen production; peptides provide the building blocks. They don't interfere with each other.",
    applicationTip:
      "Layer peptide serum first, then retinol. Both in the PM is ideal.",
  },
  // Retinoid + Hyaluronic → safe
  "hyaluronic|retinoid": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Hyaluronic acid buffers retinol's drying effects by drawing moisture into the skin. This is one of the best pairings for reducing retinol irritation in melanin-rich skin.",
    applicationTip:
      "Apply hyaluronic acid to damp skin first, then retinol, then a ceramide moisturiser to lock it in.",
  },
  // Retinoid + SPF → safe
  "retinoid|spf": {
    status: "safe",
    label: "Essential Combination",
    icon: "check",
    rationale:
      "SPF is non-negotiable when using retinoids. Retinoids increase cell turnover, bringing fresh, UV-sensitive skin to the surface. Without SPF, retinoid use will worsen pigmentation in Fitzpatrick III–VI skin.",
    applicationTip:
      "Retinol at night, mineral SPF 50+ every morning without fail. Tinted SPF with iron oxides is ideal for melanin-rich skin.",
  },
  // Retinoid + Ceramides → safe
  "ceramides|retinoid": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Ceramides repair the barrier disruption that retinoids cause. This pairing reduces irritation, flaking, and PIH risk — essential for melanin-rich skin using retinoids.",
    applicationTip:
      "Apply retinol first, then seal with a ceramide-rich moisturiser. This 'sandwich method' is ideal for sensitive or melanin-rich skin.",
  },
  // Vitamin C + AHA/BHA → caution
  "aha-bha|vitamin-c": {
    status: "caution",
    label: "Caution — Both Exfoliate",
    icon: "alert",
    rationale:
      "Vitamin C (L-ascorbic) and AHAs both have exfoliating properties and low pH. Together they can over-exfoliate and irritate melanin-rich skin, triggering PIH.",
    applicationTip:
      "Use vitamin C in the AM and AHA/BHA in the PM, or alternate days. Listen to your skin — if stinging occurs, separate further.",
  },
  // Vitamin C + Niacinamide → safe (myth busted)
  "niacinamide|vitamin-c": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "The old myth that niacinamide and vitamin C cancel each other out has been debunked. Modern formulations are stable together. They actually complement each other — vitamin C brightens while niacinamide calms and regulates.",
    applicationTip:
      "Can be used in the same routine. If you have very sensitive skin, use vitamin C in the AM and niacinamide in the PM as a precaution.",
  },
  // Vitamin C + Azelaic → safe
  "azelaic|vitamin-c": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Vitamin C and azelaic acid are a powerful brightening duo for pigmentation in melanin-rich skin. They work via different pathways — vitamin C inhibits melanin transfer, azelaic inhibits tyrosinase.",
    applicationTip:
      "Both in the AM under SPF, or vitamin C AM and azelaic PM if your skin is sensitive.",
  },
  // Vitamin C + Benzoyl Peroxide → risk
  "benzoyl-peroxide|vitamin-c": {
    status: "risk",
    label: "High Degradation Risk",
    icon: "x",
    rationale:
      "Benzoyl peroxide oxidises vitamin C, making it ineffective. You're wasting your vitamin C serum if you layer it with BP.",
    applicationTip:
      "Vitamin C in the AM, benzoyl peroxide in the PM. Never in the same application.",
  },
  // Vitamin C + Peptides → safe
  "peptides|vitamin-c": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Vitamin C and peptides work well together for collagen support and antioxidant protection. No known negative interaction.",
    applicationTip:
      "Both in the AM under SPF. Apply vitamin C first, then peptide serum.",
  },
  // Vitamin C + Hyaluronic → safe
  "hyaluronic|vitamin-c": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Hyaluronic acid hydrates and plumps while vitamin C brightens and protects. A classic morning pairing.",
    applicationTip:
      "Apply vitamin C to clean skin, then hyaluronic acid, then moisturiser and SPF.",
  },
  // Vitamin C + SPF → safe
  "spf|vitamin-c": {
    status: "safe",
    label: "Essential Combination",
    icon: "check",
    rationale:
      "Vitamin C boosts SPF's UV protection by neutralising free radicals that sunscreen doesn't fully block. This is the gold-standard morning combination.",
    applicationTip:
      "Vitamin C first, then moisturiser, then mineral SPF 50+ as the final step every morning.",
  },
  // Vitamin C + Ceramides → safe
  "ceramides|vitamin-c": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "No negative interaction. Ceramides help buffer any potential irritation from acidic vitamin C formulations.",
    applicationTip:
      "Vitamin C first, then ceramide moisturiser, then SPF.",
  },
  // AHA/BHA + Niacinamide → safe
  "aha-bha|niacinamide": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Niacinamide soothes the irritation that AHAs/BHAs can cause and helps restore the barrier after exfoliation. An excellent pairing for melanin-rich skin.",
    applicationTip:
      "Use AHA/BHA in the PM, then apply niacinamide after it absorbs, followed by moisturiser.",
  },
  // AHA/BHA + Azelaic → caution
  "aha-bha|azelaic": {
    status: "caution",
    label: "Caution — Both Exfoliate",
    icon: "alert",
    rationale:
      "Azelaic acid has mild exfoliating properties. Combined with AHAs/BHAs, the cumulative exfoliation can irritate melanin-rich skin and trigger PIH.",
    applicationTip:
      "AHA/BHA in the PM, azelaic acid in the AM. Or alternate nights if your skin is sensitive.",
  },
  // AHA/BHA + Benzoyl Peroxide → caution
  "aha-bha|benzoyl-peroxide": {
    status: "caution",
    label: "Caution — Double Drying",
    icon: "alert",
    rationale:
      "Both are drying and irritating. Together they can severely compromise the barrier, especially in melanin-rich skin where dryness leads to PIH.",
    applicationTip:
      "AHA/BHA one night, benzoyl peroxide the next. Use a ceramide moisturiser with both.",
  },
  // AHA/BHA + Peptides → caution
  "aha-bha|peptides": {
    status: "caution",
    label: "Caution — Acid Degrades Peptides",
    icon: "alert",
    rationale:
      "Low-pH AHA/BHA environments can degrade some peptide formulations, reducing their effectiveness. The acid may also alter the peptide structure.",
    applicationTip:
      "AHA/BHA in the PM, peptides in the AM. If you must use both at night, wait 20–30 minutes after the acid before applying peptides.",
  },
  // AHA/BHA + Hyaluronic → safe
  "aha-bha|hyaluronic": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Hyaluronic acid rehydrates after exfoliation, reducing the dryness and tightness that AHAs/BHAs cause.",
    applicationTip:
      "Apply AHA/BHA to clean skin, wait 2–3 minutes, then hyaluronic acid to damp skin, then moisturiser.",
  },
  // AHA/BHA + SPF → safe
  "aha-bha|spf": {
    status: "safe",
    label: "Essential Combination",
    icon: "check",
    rationale:
      "SPF is non-negotiable when using exfoliating acids. AHAs increase photosensitivity — without SPF, you'll develop more pigmentation, not less.",
    applicationTip:
      "AHA/BHA at night only. Mineral SPF 50+ every morning, reapplied midday. Never use AHAs during the day.",
  },
  // AHA/BHA + Ceramides → safe
  "aha-bha|ceramides": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Ceramides repair the barrier after acid exfoliation. Essential for preventing PIH in melanin-rich skin after AHA/BHA use.",
    applicationTip:
      "Apply AHA/BHA, wait 2–3 minutes, then a ceramide-rich moisturiser to seal and repair.",
  },
  // Niacinamide + Azelaic → safe
  "azelaic|niacinamide": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "A powerhouse brightening and calming duo for melanin-rich skin. Both reduce pigmentation via different pathways and both are anti-inflammatory.",
    applicationTip:
      "Both in the AM, or niacinamide AM and azelaic PM. Layer in order of thinnest to thickest.",
  },
  // Niacinamide + Benzoyl Peroxide → safe
  "benzoyl-peroxide|niacinamide": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Niacinamide reduces the dryness and irritation that benzoyl peroxide causes. A great acne-fighting combination for melanin-rich skin.",
    applicationTip:
      "Benzoyl peroxide as a spot treatment, niacinamide as a full-face serum. Both in the PM.",
  },
  // Niacinamide + Peptides → safe
  "niacinamide|peptides": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Both support the skin barrier and collagen. A gentle, effective anti-ageing combination.",
    applicationTip:
      "Layer in the same routine — niacinamide first, then peptides, then moisturiser.",
  },
  // Niacinamide + Hyaluronic → safe
  "hyaluronic|niacinamide": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "A gentle hydration and barrier-support pairing. No interactions — both are well-tolerated even in sensitive skin.",
    applicationTip:
      "Hyaluronic acid to damp skin first, then niacinamide, then moisturiser.",
  },
  // Niacinamide + SPF → safe
  "niacinamide|spf": {
    status: "safe",
    label: "Essential Combination",
    icon: "check",
    rationale:
      "Niacinamide enhances the skin's natural defense and pairs perfectly with daily SPF.",
    applicationTip:
      "Niacinamide in the morning routine, then SPF as the final step.",
  },
  // Niacinamide + Ceramides → safe
  "ceramides|niacinamide": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Both rebuild the skin barrier. A foundational pairing for sensitive, over-treated, or melanin-rich skin.",
    applicationTip:
      "Niacinamide serum first, then ceramide moisturiser. Use AM and/or PM.",
  },
  // Azelaic + Benzoyl Peroxide → caution
  "azelaic|benzoyl-peroxide": {
    status: "caution",
    label: "Caution — Both Drying",
    icon: "alert",
    rationale:
      "Both can be drying. Together they may over-stripe the barrier in melanin-rich skin, risking PIH.",
    applicationTip:
      "Azelaic in the AM, benzoyl peroxide in the PM. Use a ceramide moisturiser with both.",
  },
  // Azelaic + Peptides → safe
  "azelaic|peptides": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "No negative interaction. Azelaic brightens while peptides support collagen.",
    applicationTip:
      "Azelaic first, then peptide serum, then moisturiser. AM or PM.",
  },
  // Azelaic + Hyaluronic → safe
  "azelaic|hyaluronic": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Hyaluronic acid buffers azelaic's potential dryness. A good pairing for sensitive skin.",
    applicationTip:
      "Hyaluronic to damp skin, then azelaic acid, then moisturiser.",
  },
  // Azelaic + SPF → safe
  "azelaic|spf": {
    status: "safe",
    label: "Essential Combination",
    icon: "check",
    rationale:
      "SPF is essential when treating pigmentation with azelaic acid — UV reverses the brightening effect.",
    applicationTip:
      "Azelaic in the AM, then mineral SPF 50+ as the final step. Reapply SPF midday.",
  },
  // Azelaic + Ceramides → safe
  "azelaic|ceramides": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Ceramides buffer any irritation from azelaic acid. A gentle, restorative combination.",
    applicationTip:
      "Azelaic first, then ceramide moisturiser. AM and/or PM.",
  },
  // Benzoyl Peroxide + Peptides → safe
  "benzoyl-peroxide|peptides": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "No negative interaction. Peptides can help soothe skin treated with benzoyl peroxide.",
    applicationTip:
      "Benzoyl peroxide as spot treatment, peptides as full-face serum in the PM.",
  },
  // Benzoyl Peroxide + Hyaluronic → safe
  "benzoyl-peroxide|hyaluronic": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Hyaluronic acid rehydrates skin dried out by benzoyl peroxide. An important buffer for melanin-rich skin.",
    applicationTip:
      "Apply BP to clean skin, then hyaluronic acid, then moisturiser.",
  },
  // Benzoyl Peroxide + SPF → safe
  "benzoyl-peroxide|spf": {
    status: "safe",
    label: "Essential Combination",
    icon: "check",
    rationale:
      "SPF is essential with benzoyl peroxide — it can increase photosensitivity and the treated skin needs UV protection.",
    applicationTip:
      "BP at night, SPF every morning. Tinted mineral SPF for melanin-rich skin.",
  },
  // Benzoyl Peroxide + Ceramides → safe
  "benzoyl-peroxide|ceramides": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Ceramides repair the barrier damage that benzoyl peroxide causes. Essential pairing.",
    applicationTip:
      "BP first, then a generous layer of ceramide moisturiser.",
  },
  // Peptides + Hyaluronic → safe
  "hyaluronic|peptides": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "A gentle hydration and collagen-support pairing. No interactions.",
    applicationTip:
      "Hyaluronic to damp skin first, then peptide serum, then moisturiser.",
  },
  // Peptides + SPF → safe
  "peptides|spf": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "No negative interaction. Peptides support collagen while SPF prevents photoaging.",
    applicationTip:
      "Peptide serum in the AM, then moisturiser, then SPF.",
  },
  // Peptides + Ceramides → safe
  "ceramides|peptides": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "Both support the skin barrier and structure. A restorative anti-ageing combination.",
    applicationTip:
      "Peptide serum first, then ceramide moisturiser. AM and/or PM.",
  },
  // Hyaluronic + SPF → safe
  "hyaluronic|spf": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "Hyaluronic acid hydrates and SPF protects. A good morning combination.",
    applicationTip:
      "Hyaluronic to damp skin, then moisturiser, then SPF as the final step.",
  },
  // Hyaluronic + Ceramides → safe
  "ceramides|hyaluronic": {
    status: "safe",
    label: "Safe & Synergistic",
    icon: "check",
    rationale:
      "The ultimate hydration duo — hyaluronic draws water in, ceramides seal it in. Foundational for dehydrated skin.",
    applicationTip:
      "Hyaluronic to damp skin, then ceramide moisturiser to lock it in.",
  },
  // SPF + Ceramides → safe
  "ceramides|spf": {
    status: "safe",
    label: "Safe Together",
    icon: "check",
    rationale:
      "Ceramide moisturiser under SPF is a perfect morning routine — barrier repair plus UV protection.",
    applicationTip:
      "Ceramide moisturiser first, then mineral SPF 50+ as the final morning step.",
  },
};

function pairKey(a: IngredientId, b: IngredientId): string {
  return [a, b].sort().join("|");
}

function getCompatibility(a: IngredientId, b: IngredientId): CompatibilityResult | null {
  if (a === b) return null;
  return COMPATIBILITY[pairKey(a, b)] ?? null;
}

// ───────────────────── Component ─────────────────────

function CheckerPage() {
  const [first, setFirst] = useState<IngredientId | "">("");
  const [second, setSecond] = useState<IngredientId | "">("");

  const result = useMemo(() => {
    if (!first || !second || first === second) return null;
    return getCompatibility(first, second);
  }, [first, second]);

  const canCheck = first && second && first !== second;

  function handleReset() {
    setFirst("");
    setSecond("");
  }

  return (
    <div className="page-wrap checker-page">
      <PageIntro
        eyebrow="CLINICAL TOOL · SKIN ROUTINE"
        title="Ingredient Compatibility Checker"
        description="Select two skincare actives to instantly see whether they can be safely combined — with Fitzpatrick-aware clinical guidance from Dr. Zoya Arshad on how to use them together."
      />

      <section className="checker-tool" aria-label="Ingredient compatibility selector">
        <div className="checker-selectors">
          <IngredientSelector
            label="First ingredient"
            value={first}
            onChange={setFirst}
            {...(second ? { excludeId: second } : {})}
          />
          <div className="checker-plus" aria-hidden="true">
            +
          </div>
          <IngredientSelector
            label="Second ingredient"
            value={second}
            onChange={setSecond}
            {...(first ? { excludeId: first } : {})}
          />
        </div>

        {first && second && first === second && (
          <p className="checker-hint" role="status">
            Select two different ingredients to check compatibility.
          </p>
        )}

        {canCheck && result && (
          <CompatibilityResultCard result={result} onReset={handleReset} />
        )}

        {canCheck && !result && (
          <div className="checker-result checker-result--unknown">
            <Beaker aria-hidden="true" size={24} />
            <h2>No specific data yet</h2>
            <p>
              This combination hasn't been documented in our clinical matrix. As a general rule,
              introduce one active at a time, patch-test, and consult Dr. Zoya for a personalised
              routine.
            </p>
            <Link to="/consultation" className="button button-dark">
              Book a routine consultation <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        )}
      </section>

      <section className="checker-legend" aria-label="Compatibility status legend">
        <h2>How to read the results</h2>
        <div className="legend-grid">
          <LegendItem
            icon={<CheckCircle aria-hidden="true" />}
            color="safe"
            title="Safe & Synergistic"
            description="These ingredients work well together and can be used in the same routine."
          />
          <LegendItem
            icon={<AlertTriangle aria-hidden="true" />}
            color="caution"
            title="Caution — Alternate AM/PM"
            description="Use at different times of day or on alternate days to avoid irritation."
          />
          <LegendItem
            icon={<XCircle aria-hidden="true" />}
            color="risk"
            title="High PIH / Barrier Risk"
            description="Do not combine. Risk of barrier damage, degradation, or post-inflammatory hyperpigmentation."
          />
        </div>
      </section>

      <section className="checker-ingredients" aria-label="Ingredient glossary">
        <h2>Ingredient glossary</h2>
        <div className="ingredient-glossary">
          {INGREDIENTS.map((ing) => (
            <article key={ing.id} className="ingredient-card">
              <p className="eyebrow">{ing.category}</p>
              <h3>{ing.name}</h3>
              <p>{ing.description}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="medical-note">
        <strong>Educational guidance only</strong>
        <p>{medicalNotice}</p>
      </aside>
    </div>
  );
}

// ───────────────────── Sub-components ─────────────────────

function IngredientSelector({
  label,
  value,
  onChange,
  excludeId,
}: {
  label: string;
  value: IngredientId | "";
  onChange: (value: IngredientId) => void;
  excludeId?: IngredientId;
}) {
  return (
    <label className="checker-field">
      <span className="checker-field-label">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as IngredientId)}
        aria-label={label}
      >
        <option value="" disabled>
          Choose an ingredient…
        </option>
        {INGREDIENTS.filter((ing) => ing.id !== excludeId).map((ing) => (
          <option key={ing.id} value={ing.id}>
            {ing.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function CompatibilityResultCard({
  result,
  onReset,
}: {
  result: CompatibilityResult;
  onReset: () => void;
}) {
  const statusClass = `checker-result--${result.status}`;
  const icon = getIcon(result.icon);

  return (
    <div className={`checker-result ${statusClass}`} role="status" aria-live="polite">
      <div className="checker-result-header">
        <span className="checker-result-icon" aria-hidden="true">
          {icon}
        </span>
        <h2 className="checker-result-label">{result.label}</h2>
      </div>

      <div className="checker-result-body">
        <div className="checker-result-section">
          <h3>Clinical rationale</h3>
          <p>{result.rationale}</p>
        </div>
        <div className="checker-result-section">
          <h3>How to use them</h3>
          <p>{result.applicationTip}</p>
        </div>
      </div>

      {result.status !== "safe" && <aside className="medical-note"><strong>Have complex active concerns?</strong><p>Discuss a personalised medical regimen with Dr. Zoya.</p><Link to="/consultation" search={{ concern: "Skin health or a condition" }} className="button button-dark">Book a consultation</Link></aside>}
      <div className="checker-result-actions">
        <Link to="/consultation" className="button button-dark">
          Book a personalised routine <ArrowRight aria-hidden="true" size={16} />
        </Link>
        <button type="button" className="checker-reset" onClick={onReset}>
          <RotateCcw aria-hidden="true" size={15} /> Check another pair
        </button>
      </div>
    </div>
  );
}

function LegendItem({
  icon,
  color,
  title,
  description,
}: {
  icon: ReactNode;
  color: CompatibilityStatus;
  title: string;
  description: string;
}) {
  return (
    <div className={`legend-item legend-item--${color}`}>
      <span className="legend-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function getIcon(name: "check" | "alert" | "x"): ReactNode {
  if (name === "check") return <CheckCircle aria-hidden="true" size={28} />;
  if (name === "alert") return <AlertTriangle aria-hidden="true" size={28} />;
  return <XCircle aria-hidden="true" size={28} />;
}