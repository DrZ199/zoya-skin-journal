import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { ArrowRight, Instagram } from "lucide-react";
import { PageIntro } from "@/components/editorial";
import { instagramUrl, medicalNotice } from "@/data/editorial";

export const Route = createFileRoute("/consultation")({
  validateSearch: (search: Record<string, unknown>): { concern?: "Aesthetic treatment guidance" | "Skin health or a condition"; fitzpatrick?: string } => ({
    ...(search["concern"] === "Aesthetic treatment guidance" || search["concern"] === "Skin health or a condition" ? { concern: search["concern"] } : {}),
    ...(typeof search["fitzpatrick"] === "string" && /^(I|II|III|IV|V|VI|I–II|III–IV|V–VI)$/.test(search["fitzpatrick"]) ? { fitzpatrick: search["fitzpatrick"] } : {}),
  }),
  head: ({ matches }) => matches.at(-1)?.routeId === "/consultation" ? {
    meta: [
      { title: "Consultation Enquiry | Dr. Zoya Skin & Aesthetics" },
      { name: "description", content: "Contact Dr. Zoya’s practice to ask about an online skin consultation." },
      { property: "og:title", content: "Consultation Enquiry | Dr. Zoya Skin & Aesthetics" },
      {
        property: "og:description",
        content: "Contact Dr. Zoya’s practice to ask about an online skin consultation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Consultation Enquiry | Dr. Zoya Skin & Aesthetics" },
      {
        name: "twitter:description",
        content: "Contact Dr. Zoya’s practice to ask about an online skin consultation.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.drzoyaskinaesthetics.com/consultation" }],
  } : {},
  component: ConsultationRoute,
});

function ConsultationRoute() {
  const pathname = useLocation({ select: (location) => location.pathname });
  return pathname.replace(/\/$/, "") === "/consultation" ? <ConsultationPage /> : <Outlet />;
}

function ConsultationPage() {
  return (
    <div className="consultation-page page-wrap v3-consultation">
      <PageIntro
        eyebrow="CONSULTATIONS"
        title="Request a skin consultation"
        description="Message Dr. Zoya’s practice on Instagram to ask about availability, fees and the next steps."
      />
      <section className="v3-consult-steps" aria-label="Consultation journey"><article><span>01</span><h2>Send an enquiry</h2><p>Contact the practice to discuss your concern.</p></article><article><span>02</span><h2>Confirm arrangements</h2><p>Ask about fees, availability and suitability for online care.</p></article><article><span>03</span><h2>Prepare for your visit</h2><p>Have your skincare and medication history available.</p></article></section>
      <div className="consultation-heading">
        <a className="button button-dark" href={instagramUrl} target="_blank" rel="noreferrer">
          <Instagram aria-hidden="true" /> Message the practice on Instagram
        </a>
        <p>Share your name and a brief reason for getting in touch. Ask how to share photos or medical details privately if they are needed.</p>
        <Link className="text-link" to="/consultation/process">
          How online consultations work <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <aside className="v3-library-note"><strong>Privacy and urgent care</strong><p>Do not send sensitive medical records or identifiable photographs in an initial social media message. Ask the practice about private communication options. For urgent or severe symptoms, seek local medical care rather than waiting for an online reply.</p></aside>
      <aside className="medical-note">{medicalNotice}</aside>
    </div>
  );
}
