import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Instagram, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/editorial";
import { instagramUrl, medicalNotice } from "@/data/editorial";

import { submitConsultation } from "@/features/journal.functions";

type Inquiry = {
  date: string;
  time: "Morning" | "Afternoon" | "Evening" | "Any time";
  name: string;
  email: string;
  phone: string;
  concern: Parameters<typeof submitConsultation>[0]["data"]["concern"] | "";
  skinType: string;
  treatments: string;
  contact: Parameters<typeof submitConsultation>[0]["data"]["contact"];
  note: string;
};
const emptyInquiry: Inquiry = {
  date: "",
  time: "Any time",
  name: "",
  email: "",
  phone: "",
  concern: "",
  skinType: "",
  treatments: "",
  contact: "Email",
  note: "",
};

export const Route = createFileRoute("/consultation")({
  validateSearch: (search: Record<string, unknown>): { concern?: "Aesthetic treatment guidance" | "Skin health or a condition"; fitzpatrick?: string } => ({
    ...(search["concern"] === "Aesthetic treatment guidance" || search["concern"] === "Skin health or a condition" ? { concern: search["concern"] } : {}),
    ...(typeof search["fitzpatrick"] === "string" && /^(I|II|III|IV|V|VI|I–II|III–IV|V–VI)$/.test(search["fitzpatrick"]) ? { fitzpatrick: search["fitzpatrick"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Consultation Enquiry | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content:
          "Share your skin concerns and the guidance you are seeking with Dr. Zoya's practice.",
      },
      { property: "og:title", content: "Begin a conversation | Dr. Zoya" },
      {
        property: "og:description",
        content: "A thoughtful first step towards individual skin guidance.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: ConsultationPage,
});

function ConsultationPage() {
  const [step, setStep] = useState(1);
  const search = Route.useSearch();
  const [inquiry, setInquiry] = useState<Inquiry>(() => ({ ...emptyInquiry, concern: search.concern ?? "", note: search.fitzpatrick ? `Educational quiz estimate: Fitzpatrick ${search.fitzpatrick} (not clinically confirmed).` : "" }));
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const requestId = useRef<string>(null);
  const busy = useRef(false);
  const update = <K extends keyof Inquiry>(key: K, value: Inquiry[K]) =>
    setInquiry((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    if (step === 1) {
      setStep(2);
      return;
    }
    if (busy.current || !inquiry.concern) return;
    if (inquiry.contact !== "Email" && inquiry.phone.replace(/\D/g, "").length < 7) {
      setFeedback("Add a valid phone number on the previous step or choose email.");
      return;
    }
    if (
      !inquiry.date ||
      inquiry.date < new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Karachi" }).format()
    ) {
      setFeedback("Choose today or a future date.");
      return;
    }
    busy.current = true;
    setPending(true);
    try {
      requestId.current ??= crypto.randomUUID();
      await submitConsultation({
        data: { ...inquiry, concern: inquiry.concern, id: requestId.current },
      });
      setInquiry(emptyInquiry);
      setReady(true);
    } catch {
      setFeedback("We couldn’t save your enquiry. Check your answers and try again.");
    } finally {
      busy.current = false;
      setPending(false);
    }
  }
  return (
    <div className="consultation-page page-wrap">
      <div className="consultation-heading">
        <Eyebrow>A THOUGHTFUL FIRST STEP</Eyebrow>
        <h1>
          Let’s start with
          <br />
          <em>a conversation.</em>
        </h1>
        <p>
          Tell us a little about what brings you here. Your answers help shape a more considered
          conversation.
        </p>
      </div>
      <div className="consultation-layout">
        <aside className="consultation-aside">
          <div className="consultation-aside-mark">Z</div>
          <h2>
            Care begins
            <br />
            with listening.
          </h2>
          <p>
            Share only what feels comfortable. Your enquiry details are sensitive personal
            information.
          </p>
          <div className="privacy-note">
            <ShieldCheck aria-hidden="true" />
            <span>
              <strong>Your privacy matters</strong>
              <small>Only share details you are comfortable including in an enquiry.</small>
            </span>
          </div>
          <div className="consultation-aside-bottom">
            <p>Not sure where to begin?</p>
            <a href={instagramUrl} target="_blank" rel="noreferrer">
              <Instagram aria-hidden="true" /> Send a message on Instagram
            </a>
          </div>
        </aside>
        <div className="consultation-form-panel">
          {ready ? (
            <div className="inquiry-ready" role="status">
              <span className="confirmation-mark">
                <Check aria-hidden="true" />
              </span>
              <Eyebrow>ENQUIRY RECEIVED</Eyebrow>
              <h2>Thank you for getting in touch.</h2>
              <p>
                The practice has received your request and will contact you about availability. Your
                appointment is confirmed once the practice agrees a time with you.
              </p>
              <Link to="/articles" className="button button-dark">
                Back to the journal
              </Link>
            </div>
          ) : (
            <>
              <div className="form-progress">
                <span>YOUR ENQUIRY</span>
                <span>
                  0{step} <i /> 02
                </span>
              </div>
              <div className="progress-track">
                <span style={{ width: step === 1 ? "50%" : "100%" }} />
              </div>
              <form onSubmit={handleSubmit}>
                {search.fitzpatrick && <p className="form-hint">Your educational quiz estimate: Fitzpatrick {search.fitzpatrick}. You may edit or remove this information in your enquiry notes.</p>}
                {step === 1 ? (
                  <fieldset className="form-step" disabled={pending}>
                    <legend>First, a little about you</legend>
                    <p className="form-hint">
                      We’ll start with the basics and what brings you here.
                    </p>
                    <label className="form-field">
                      Your name
                      <input
                        autoComplete="name"
                        required
                        value={inquiry.name}
                        onChange={(event) => update("name", event.target.value)}
                      />
                    </label>
                    <div className="form-two-col">
                      <label className="form-field">
                        Email address
                        <input
                          type="email"
                          autoComplete="email"
                          required
                          value={inquiry.email}
                          onChange={(event) => update("email", event.target.value)}
                        />
                      </label>
                      <label className="form-field">
                        Phone number <span>(optional)</span>
                        <input
                          type="tel"
                          autoComplete="tel"
                          value={inquiry.phone}
                          onChange={(event) => update("phone", event.target.value)}
                        />
                      </label>
                    </div>
                    <label className="form-field">
                      What would you like guidance on?
                      <select
                        required
                        value={inquiry.concern}
                        onChange={(event) =>
                          update("concern", event.target.value as Inquiry["concern"])
                        }
                      >
                        <option value="" disabled>
                          Select a concern
                        </option>
                        <option>Skin health or a condition</option>
                        <option>Aesthetic treatment guidance</option>
                        <option>Laser consultation</option>
                        <option>Holistic skin and nutrition</option>
                        <option>Something else</option>
                      </select>
                    </label>
                    <label className="form-field">
                      How would you describe your skin? <span>(optional)</span>
                      <select
                        value={inquiry.skinType}
                        onChange={(event) => update("skinType", event.target.value)}
                      >
                        <option value="">Choose if you know</option>
                        <option>Dry or easily dehydrated</option>
                        <option>Oily</option>
                        <option>Combination</option>
                        <option>Sensitive or reactive</option>
                        <option>Not sure</option>
                      </select>
                    </label>
                  </fieldset>
                ) : (
                  <fieldset className="form-step" disabled={pending}>
                    <legend>Help us understand a little more</legend>
                    <p className="form-hint">Only share what feels useful to your enquiry.</p>
                    <label className="form-field">
                      Previous treatments or products <span>(optional)</span>
                      <textarea
                        rows={3}
                        value={inquiry.treatments}
                        onChange={(event) => update("treatments", event.target.value)}
                        placeholder="Anything you'd like the clinician to know…"
                      />
                    </label>
                    <label className="form-field">
                      Anything else you’d like to share? <span>(optional)</span>
                      <textarea
                        rows={4}
                        value={inquiry.note}
                        onChange={(event) => update("note", event.target.value)}
                        placeholder="Your questions, priorities or preferences…"
                      />
                    </label>
                    <label className="form-field">
                      Preferred way to continue
                      <select
                        value={inquiry.contact}
                        onChange={(event) =>
                          update("contact", event.target.value as Inquiry["contact"])
                        }
                      >
                        <option>Email</option>
                        <option>Phone call</option>
                        <option>WhatsApp</option>
                      </select>
                    </label>
                    <div className="form-two-col">
                      <label className="form-field">
                        Preferred date
                        <input
                          type="date"
                          required
                          value={inquiry.date}
                          onChange={(event) => update("date", event.target.value)}
                        />
                      </label>
                      <label className="form-field">
                        Preferred time (Pakistan time)
                        <select
                          value={inquiry.time}
                          onChange={(event) =>
                            update("time", event.target.value as Inquiry["time"])
                          }
                        >
                          <option>Any time</option>
                          <option>Morning</option>
                          <option>Afternoon</option>
                          <option>Evening</option>
                        </select>
                      </label>
                    </div>
                    <p className="privacy-reminder">
                      <ShieldCheck aria-hidden="true" /> Please avoid sharing urgent or highly
                      sensitive medical details in this enquiry.
                    </p>
                  </fieldset>
                )}
                {feedback && <p role="alert">{feedback}</p>}
                <div className="form-actions">
                  {step === 2 && (
                    <button
                      className="back-step"
                      disabled={pending}
                      type="button"
                      onClick={() => setStep(1)}
                    >
                      <ArrowLeft aria-hidden="true" /> Back
                    </button>
                  )}
                  <button className="button button-dark" disabled={pending} type="submit">
                    {step === 1 ? "Continue" : pending ? "Sending…" : "Send enquiry"}
                    <ArrowRight aria-hidden="true" />
                  </button>
                </div>
              </form>
            </>
          )}
          <p className="consultation-disclaimer">{medicalNotice}</p>
        </div>
      </div>
      <p className="consultation-footnote">
        By continuing, you acknowledge this is a visual enquiry preview only. No information is
        transmitted or stored.
      </p>
    </div>
  );
}
