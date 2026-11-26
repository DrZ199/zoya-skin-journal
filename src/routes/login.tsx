import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole, ShieldCheck } from "lucide-react";
import { Eyebrow } from "@/components/editorial";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Editorial Access | Dr. Zoya Skin & Aesthetics" },
      { name: "description", content: "Secure sign-in for the Dr. Zoya editorial team." },
      { property: "og:title", content: "Editorial Access | Dr. Zoya" },
      { property: "og:description", content: "Secure editorial workspace access." },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EditorialLogin,
});

function EditorialLogin() {
  return (
    <div className="access-page">
      <div className="access-card">
        <div className="access-emblem">
          <LockKeyhole aria-hidden="true" />
        </div>
        <Eyebrow>PRIVATE WORKSPACE</Eyebrow>
        <h1>Editorial access</h1>
        <p className="access-intro">For the Dr. Zoya Skin & Aesthetics editorial team.</p>
        <div className="access-notice">
          <ShieldCheck aria-hidden="true" />
          <p>
            Secure sign-in has not been configured for this preview. No credentials are collected
            here, and editorial records remain unavailable.
          </p>
        </div>
        <Link className="button button-dark access-back" to="/">
          <ArrowLeft aria-hidden="true" /> Return to the journal
        </Link>
        <p className="access-caption">Access is intended for authorised editorial staff only.</p>
      </div>
    </div>
  );
}
