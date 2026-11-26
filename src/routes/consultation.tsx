import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Instagram, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/editorial";
import { instagramUrl, medicalNotice } from "@/data/editorial";

type Inquiry = {
  name: string;
  email: string;
  phone: string;
  concern: string;
  skinType: string;
  treatments: string;
  contact: string;
  note: string;
};
const emptyInquiry: Inquiry = {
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
    ],
  }),
  component: ConsultationPage,
});

function ConsultationPage() {
  const [step, setStep] = useState(1);
  const [inquiry, setInquiry] = useState(emptyInquiry);
  const [ready, setReady] = useState(false);
  const update = (key: keyof Inquiry, value: string) =>
    setInquiry((current) => ({ ...current, [key]: value }));
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 1) setStep(2);
    else setReady(true);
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
              <Eyebrow>ENQUIRY PREPARED</Eyebrow>
              <h2>
                Your next step,
                <br />
                when you’re ready.
              </h2>
              <p>
                Your details have not been sent or saved. This preview isn’t connected to a secure
                booking service, so please contact the practice directly to continue.
              </p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-dark"
              >
                <Instagram aria-hidden="true" /> Contact @drzoyaaesthtics{" "}
                <ArrowRight aria-hidden="true" />
              </a>
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  setReady(false);
                  setStep(1);
                }}
              >
                Review my answers
              </button>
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
                {step === 1 ? (
                  <fieldset className="form-step">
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
                        onChange={(event) => update("concern", event.target.value)}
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
                  <fieldset className="form-step">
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
                        onChange={(event) => update("contact", event.target.value)}
                      >
                        <option>Email</option>
                        <option>Phone call</option>
                        <option>WhatsApp</option>
                      </select>
                    </label>
                    <p className="privacy-reminder">
                      <ShieldCheck aria-hidden="true" /> Please avoid sharing urgent or highly
                      sensitive medical details in this preview form.
                    </p>
                  </fieldset>
                )}
                <div className="form-actions">
                  {step === 2 && (
                    <button className="back-step" type="button" onClick={() => setStep(1)}>
                      <ArrowLeft aria-hidden="true" /> Back
                    </button>
                  )}
                  <button className="button button-dark" type="submit">
                    {step === 1 ? "Continue" : "Review next steps"}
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
