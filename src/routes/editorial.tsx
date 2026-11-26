import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole, ShieldAlert } from "lucide-react";
import { Eyebrow } from "@/components/editorial";

export const Route = createFileRoute("/editorial")({
  head: () => ({
    meta: [
      { title: "Editorial Workspace | Dr. Zoya Skin & Aesthetics" },
      {
        name: "description",
        content: "Restricted editorial workspace for authorised reviewers and administrators.",
      },
      { property: "og:title", content: "Editorial Workspace | Dr. Zoya" },
      {
        property: "og:description",
        content: "Restricted workspace for authorised editorial staff.",
      },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EditorialGate,
});

function EditorialGate() {
  return (
    <div className="access-page">
      <div className="access-card">
        <div className="access-emblem">
          <LockKeyhole aria-hidden="true" />
        </div>
        <Eyebrow>RESTRICTED AREA</Eyebrow>
        <h1>Editorial workspace</h1>
        <div className="access-notice access-warning">
          <ShieldAlert aria-hidden="true" />
          <p>
            Access is unavailable. This preview has no configured authentication or protected
            editorial connection, so consultation records and unpublished articles are not loaded
            here.
          </p>
        </div>
        <p className="editorial-gate-copy">
          The editorial workspace is reserved for authorised staff. Drafts, review decisions and
          patient enquiries should only appear after server-enforced access has been configured.
        </p>
        <Link to="/login" className="button button-dark">
          Editorial sign in
        </Link>
      </div>
    </div>
  );
}
