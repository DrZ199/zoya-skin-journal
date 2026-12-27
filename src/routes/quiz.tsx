// ─────────────────────────────────────────────────────────────────────────
// /quiz — Fitzpatrick Skin Type & PIH Risk Assessment
//
// A 5-question, multi-step interactive quiz that maps responses to a
// Fitzpatrick phototype and a post-inflammatory hyperpigmentation (PIH)
// risk tier, then renders personalised, melanin-aware guidance and a
// consultation CTA.
//
// Scoring: each of the 5 questions has 5 options scored 1–5 (index + 1).
//   5–12  → Fitzpatrick I–II  (Low PIH Risk)
//   13–19 → Fitzpatrick III–IV (Moderate PIH Risk)
//   20–25 → Fitzpatrick V–VI  (High PIH Risk)
// ─────────────────────────────────────────────────────────────────────────

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Shield, AlertTriangle, Sparkles } from "lucide-react";
import quizCss from "../quiz.css?url";
import editorialSystemCss from "../editorial-system.css?url";

// ─────────────────────────────────── Data ───────────────────────────────────

interface QuizQuestion {
  id: string;
  question: string;
  options: string[]; // exactly 5; points = index + 1
}

const QUESTIONS: ReadonlyArray<QuizQuestion> = [
  {
    id: "eye-color",
    question: "What is your natural eye color?",
    options: ["Light blue / green", "Blue / grey / green", "Brown", "Dark brown", "Black"],
  },
  {
    id: "hair-color",
    question: "What is your natural hair color?",
    options: ["Red / blonde", "Blonde / light brown", "Brown", "Dark brown", "Black"],
  },
  {
    id: "skin-tone",
    question: "What is your natural skin tone (unexposed areas)?",
    options: ["Very fair", "Fair", "Olive / light brown", "Brown", "Dark brown / black"],
  },
  {
    id: "sun-reaction",
    question: "How does your skin react to 30 minutes of strong summer sun?",
    options: [
      "Always burns, peels, no tan",
      "Burns then tans lightly",
      "Tans mildly",
      "Tans easily",
      "Tans deeply, never burns",
    ],
  },
  {
    id: "pih-tendency",
    question:
      "Do you develop dark marks after pimples, insect bites, or skin irritation?",
    options: ["Never", "Rarely", "Sometimes", "Often", "Always"],
  },
];

type RiskTier = "low" | "moderate" | "high";

interface QuizResult {
  tier: RiskTier;
  score: number;
  fitzpatrick: string;
  fitzpatrickDescription: string;
  riskLabel: string;
  riskSummary: string;
  recommendations: string[];
}

function getResult(score: number): QuizResult {
  if (score <= 12) {
    return {
      tier: "low",
      score,
      fitzpatrick: "Fitzpatrick Type I–II",
      fitzpatrickDescription:
        "Your skin is fair, usually burns before tanning, and carries less melanin. Baseline post-inflammatory hyperpigmentation risk is low, though sun protection and individual assessment remain essential.",
      riskLabel: "Low PIH Risk",
      riskSummary:
        "Most treatments are well tolerated. Standard sun protection and parameters apply.",
      recommendations: [
        "Most in-clinic treatments — chemical peels, energy devices and microneedling — are well tolerated with standard parameters.",
        "Daily broad-spectrum SPF 30+ is recommended year-round, even on overcast days.",
        "Baseline PIH risk is low, but patch-testing and a full medical history still guide the final plan.",
        "Share any history of keloids, active breakouts or photosensitising medications at your consultation.",
      ],
    };
  }

  if (score <= 19) {
    return {
      tier: "moderate",
      score,
      fitzpatrick: "Fitzpatrick Type III–IV",
      fitzpatrickDescription:
        "Your skin is olive to light brown, tans gradually and may burn. Moderate melanin content means a measured, test-spot approach lowers the chance of post-treatment pigmentation.",
      riskLabel: "Moderate PIH Risk",
      riskSummary:
        "A cautious, graduated approach with mineral SPF 50+ and test spots is advised.",
      recommendations: [
        "A cautious, graduated approach is advised — request a test spot before treating larger areas.",
        "Mineral SPF 50+ (zinc oxide or titanium dioxide), reapplied every two hours outdoors.",
        "Avoid aggressive high-fluence peels; favour mandelic, lactic or salicylic acid sequences.",
        "Pre-treat pigmentation with tyrosinase inhibitors (azelaic, kojic, hydroquinone) where clinically indicated.",
      ],
    };
  }

  return {
    tier: "high",
    score,
    fitzpatrick: "Fitzpatrick Type V–VI",
    fitzpatrickDescription:
      "Your skin is brown to deeply pigmented, tans easily and rarely burns. High melanin content raises the risk of post-inflammatory hyperpigmentation (PIH) from heat, injury and certain light devices.",
    riskLabel: "High PIH Risk",
    riskSummary:
      "Mechanical treatments and 1064 nm Nd:YAG are preferred; ablative lasers are avoided.",
    recommendations: [
      "Mechanical treatments such as microneedling (collagen induction therapy) are generally preferred over ablative light-based devices.",
      "When lasers are indicated, 1064 nm Nd:YAG is the safest wavelength; avoid shorter wavelengths and ablative settings.",
      "Tinted mineral SPF with iron oxides blocks visible light that drives melasma and PIH — reapply every two hours.",
      "Strictly avoid ablative and many fractional lasers, which carry significant PIH risk in deeply melanated skin.",
    ],
  };
}

const QUIZ_DISCLAIMER =
  "This quiz offers general guidance based on the Fitzpatrick phototype scale and post-inflammatory hyperpigmentation risk patterns. It is educational, is not a diagnosis, and does not replace an individual consultation with a qualified physician. Your actual treatment plan depends on a full clinical assessment.";

// ─────────────────────────────────── Route ──────────────────────────────────

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Fitzpatrick Skin Type & PIH Risk Quiz | Dr. Zoya Skin" },
      {
        name: "description",
        content:
          "A 5-question Fitzpatrick skin type and post-inflammatory hyperpigmentation (PIH) risk quiz, with melanin-aware guidance for diverse skin phototypes.",
      },
      { property: "og:title", content: "Fitzpatrick Skin Type & PIH Risk Quiz | Dr. Zoya Skin" },
      { property: "og:type", content: "website" },
      {
        property: "og:description",
        content:
          "Discover your Fitzpatrick phototype and PIH risk profile in under two minutes — with personalised, melanin-aware guidance.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: quizCss },
      { rel: "stylesheet", href: editorialSystemCss },
    ],
  }),
  component: QuizPage,
});

// ─────────────────────────────────── Page ───────────────────────────────────

type Phase = "intro" | "quiz" | "results";

function QuizPage() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array.from({ length: QUESTIONS.length }, () => null),
  );

  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultsHeadingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the active heading whenever the step changes so screen
  // readers and keyboard users follow the flow.
  useEffect(() => {
    if (phase === "quiz") {
      const id = window.setTimeout(() => {
        questionHeadingRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(id);
    }
    if (phase === "results") {
      const id = window.setTimeout(() => {
        resultsHeadingRef.current?.focus();
      }, 80);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [phase, current]);

  const totalQuestions = QUESTIONS.length;
  const activeQuestion = QUESTIONS[current];
  const selectedForCurrent = answers[current];
  const isLastQuestion = current === totalQuestions - 1;

  const answeredCount = answers.filter((a) => a !== null).length;
  const allAnswered = answeredCount === totalQuestions;

  const score = answers.reduce<number>(
    (sum, answer) => sum + (answer === null ? 0 : answer + 1),
    0,
  );
  const result = phase === "results" ? getResult(score) : null;

  function handleSelect(optionIndex: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[current] = optionIndex;
      return next;
    });
  }

  function handleNext() {
    if (selectedForCurrent === null) return;
    if (isLastQuestion) {
      setPhase("results");
      return;
    }
    setCurrent((c) => Math.min(c + 1, totalQuestions - 1));
  }

  function handleBack() {
    if (current === 0) {
      setPhase("intro");
      return;
    }
    setCurrent((c) => Math.max(c - 1, 0));
  }

  function handleStart() {
    setPhase("quiz");
    setCurrent(0);
  }

  function handleRetake() {
    setAnswers(Array.from({ length: totalQuestions }, () => null));
    setCurrent(0);
    setPhase("intro");
  }

  // ── Intro ──
  if (phase === "intro") {
    return (
      <div className="page-wrap quiz-wrap v3-patient-tool">
        <section className="quiz-intro" aria-labelledby="quiz-intro-title">
          <p className="eyebrow">SKIN TYPE ASSESSMENT</p>
          <h1 id="quiz-intro-title" className="quiz-intro__title">
            Find your Fitzpatrick type &amp; PIH risk
          </h1>
          <p className="quiz-intro__lede">
            Five quick questions map your skin to a Fitzpatrick phototype and a
            post-inflammatory hyperpigmentation (PIH) risk profile — then offer
            melanin-aware guidance tailored to melanin-rich skin.
          </p>

          <ul className="quiz-intro__meta">
            <li>
              <Check size={16} aria-hidden="true" /> 5 questions · under 2 minutes
            </li>
            <li>
              <Check size={16} aria-hidden="true" /> Nothing is stored or sent
            </li>
            <li>
              <Check size={16} aria-hidden="true" /> Reviewed for Fitzpatrick III–VI safety
            </li>
          </ul>

          <button
            type="button"
            className="quiz-button quiz-button--primary quiz-start"
            onClick={handleStart}
          >
            <Sparkles size={18} aria-hidden="true" /> Begin the assessment
          </button>

          <p className="quiz-intro__note">
            Educational only — not a diagnosis. Always confirm with an in-person
            consultation.
          </p>
        </section>
      </div>
    );
  }

  // ── Results ──
  if (phase === "results" && result) {
    return (
      <div className="page-wrap quiz-wrap v3-patient-tool">
        <section
          className="quiz-results"
          aria-labelledby="quiz-results-title"
          aria-live="polite"
        >
          <p className="eyebrow">YOUR ASSESSMENT</p>
          <h1
            id="quiz-results-title"
            ref={resultsHeadingRef}
            tabIndex={-1}
            className="quiz-results__title"
          >
            {result.fitzpatrick}
          </h1>

          <div
            className={`quiz-risk-badge quiz-risk-badge--${result.tier}`}
            role="status"
          >
            <span className="quiz-risk-badge__icon" aria-hidden="true">
              {result.tier === "high" ? <AlertTriangle size={18} /> : <Shield size={18} />}
            </span>
            <span className="quiz-risk-badge__label">{result.riskLabel}</span>
            <span className="quiz-risk-badge__score">Score {result.score} / 25</span>
          </div>

          <p className="quiz-results__desc">{result.fitzpatrickDescription}</p>
          <p className="quiz-results__summary">{result.riskSummary}</p>
          <aside className="v3-library-note"><strong>Understanding your result</strong><p>This self-reported assessment estimates sun-response phototype. It does not diagnose a skin condition or establish suitability for laser treatment.</p><Link to="/conditions" className="text-link">Explore the skin conditions library</Link></aside>

          <div className="quiz-recommendations">
            <h2 className="quiz-recommendations__title">
              Personalised recommendations
            </h2>
            <ul className="quiz-recommendations__list">
              {result.recommendations.map((rec) => (
                <li key={rec}>
                  <span className="quiz-recommendations__mark" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="quiz-results__actions">
            <Link to="/consultation" search={{ concern: "Aesthetic treatment guidance", fitzpatrick: result.fitzpatrick.replace("Fitzpatrick Type ", "") }} className="quiz-button quiz-button--primary">
              Book a consultation with Dr. Zoya for {result.fitzpatrick} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="quiz-button quiz-button--ghost"
              onClick={handleRetake}
            >
              <ArrowLeft size={16} aria-hidden="true" /> Retake the quiz
            </button>
          </div>

          <p className="quiz-disclaimer">
            <AlertTriangle size={14} aria-hidden="true" />
            <span>{QUIZ_DISCLAIMER}</span>
          </p>
        </section>
      </div>
    );
  }

  if (!activeQuestion) {
    return (
      <div className="page-wrap quiz-wrap v3-patient-tool">
        <p role="status">The assessment is temporarily unavailable.</p>
      </div>
    );
  }

  // ── Quiz (active question) ──
  const progressPercent = ((current + 1) / totalQuestions) * 100;

  return (
    <div className="page-wrap quiz-wrap v3-patient-tool">
      <section className="quiz-step" aria-labelledby="quiz-question-title">
        <div
          className="quiz-progress"
          role="progressbar"
          aria-valuenow={current + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`Question ${current + 1} of ${totalQuestions}`}
        >
          <div className="quiz-progress__track">
            <div
              className="quiz-progress__fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="quiz-progress__count" aria-hidden="true">
            Question {current + 1} of {totalQuestions}
          </span>
        </div>

        <div
          className="quiz-fieldset"
          key={activeQuestion.id}
          role="group"
          aria-labelledby="quiz-question-title"
        >
          <h2
            id="quiz-question-title"
            ref={questionHeadingRef}
            tabIndex={-1}
            className="quiz-question__title"
          >
            {activeQuestion.question}
          </h2>

          <div className="quiz-options" role="radiogroup">
            {activeQuestion.options.map((option, idx) => {
              const isSelected = selectedForCurrent === idx;
              const inputId = `quiz-${activeQuestion.id}-${idx}`;
              return (
                <label
                  key={option}
                  htmlFor={inputId}
                  className={`quiz-option${isSelected ? " is-selected" : ""}`}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name={`quiz-q-${activeQuestion.id}`}
                    value={idx}
                    checked={isSelected}
                    onChange={() => handleSelect(idx)}
                    className="quiz-option__input"
                  />
                  <span className="quiz-option__mark" aria-hidden="true">
                    {isSelected ? <Check size={14} /> : null}
                  </span>
                  <span className="quiz-option__label">{option}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="quiz-nav">
          <button
            type="button"
            className="quiz-button quiz-button--ghost"
            onClick={handleBack}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {current === 0 ? "Back to intro" : "Back"}
          </button>

          <button
            type="button"
            className="quiz-button quiz-button--primary"
            onClick={handleNext}
            disabled={selectedForCurrent === null}
          >
            {isLastQuestion ? (
              <>
                See my results <Check size={16} aria-hidden="true" />
              </>
            ) : (
              <>
                Next <ArrowRight size={16} aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <p className="quiz-step__hint" aria-live="polite">
          {selectedForCurrent === null
            ? "Select an option to continue."
            : allAnswered
              ? "You're ready to see your results."
              : "Selection saved — continue when you're ready."}
        </p>
      </section>
    </div>
  );
}

export default QuizPage;
