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
    <div className="consultation-page page-wrap">
      <PageIntro
        eyebrow="CONSULTATIONS"
        title="Request a skin consultation"
        description="Message Dr. Zoya’s practice on Instagram to ask about availability, fees and the next steps."
      />
      <div className="consultation-heading">
        <a className="button button-dark" href={instagramUrl} target="_blank" rel="noreferrer">
          <Instagram aria-hidden="true" /> Message the practice on Instagram
        </a>
        <p>Share your name and a brief reason for getting in touch. Ask how to share photos or medical details privately if they are needed.</p>
        <Link className="text-link" to="/consultation/process">
          How online consultations work <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <aside className="medical-note">{medicalNotice}</aside>
    </div>
  );
}
