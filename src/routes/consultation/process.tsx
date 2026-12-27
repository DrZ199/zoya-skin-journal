import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/editorial";
import { medicalNotice } from "@/data/editorial";
import cluster0Css from "../../cluster0.css?url";

export const Route = createFileRoute("/consultation/process")({
  head: () => ({
    meta: [
      { title: "Online Consultation Process | Dr. Zoya Skin & Aesthetics" },
      { name: "description", content: "Learn how to request an online skin consultation and what to ask before confirming an appointment." },
      { property: "og:title", content: "Online Consultation Process | Dr. Zoya Skin & Aesthetics" },
      {
        property: "og:description",
        content: "Learn how to request an online skin consultation and what to ask before confirming an appointment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Online Consultation Process | Dr. Zoya Skin & Aesthetics" },
      {
        name: "twitter:description",
        content: "Learn how to request an online skin consultation and what to ask before confirming an appointment.",
      },
    ],
    links: [
      { rel: "stylesheet", href: cluster0Css },
      { rel: "canonical", href: "https://www.drzoyaskinaesthetics.com/consultation/process" },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <div className="page-wrap cluster0-page v3-consultation">
      <PageIntro eyebrow="CONSULTATIONS" title="How online consultations work" description="From your first message to preparing for your appointment." />
      <ol className="framework-list v3-process-steps">
        <li className="framework-pillar"><div className="framework-body">
          <h2>Send an enquiry</h2>
          <p>Message the practice on Instagram with your name and the concern you want to discuss. Keep the first message brief.</p>
        </div></li>
        <li className="framework-pillar"><div className="framework-body">
          <h2>Confirm the appointment details</h2>
          <p>Check your Instagram inbox and message requests for a reply. Ask about availability, fees and whether your concern can be assessed online before confirming a time.</p>
        </div></li>
        <li className="framework-pillar"><div className="framework-body">
          <h2>Prepare for the consultation</h2>
          <p>Have your current skincare and relevant medicines to hand. If photos are requested, ask the practice where to send them privately. An in-person assessment may be needed.</p>
        </div></li>
      </ol>
      <aside className="v3-library-note"><strong>Before confirming</strong><p>Ask about consultation fees, appointment format, privacy arrangements and whether an in-person assessment is needed. An enquiry is not a confirmed booking.</p></aside>
      <Link to="/consultation" className="button button-dark">
        Request a consultation <ArrowRight aria-hidden="true" />
      </Link>
      <aside className="medical-note">{medicalNotice}</aside>
    </div>
  );
}
