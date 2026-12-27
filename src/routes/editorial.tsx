import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { loadWorkspace, saveEditorialAction } from "@/features/editorial.functions";
import { supabase } from "@/integrations/supabase/client";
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
      { property: "og:type", content: "website" },
      {
        property: "og:description",
        content: "Restricted workspace for authorised editorial staff.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EditorialGate,
});

type Workspace = Awaited<ReturnType<typeof loadWorkspace>>;
type Story = Workspace["articles"][number];
type Action = Parameters<typeof saveEditorialAction>[0]["data"];

function DraftForm({
  story,
  save,
  pending,
}: {
  story?: Story;
  save: (action: Action) => Promise<boolean>;
  pending: boolean;
}) {
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "");
    const saved = await save({
      action: "draft",
      id: story?.id,
      version: story?.updated_at,
      slug: field("slug"),
      title: field("title"),
      topic: field("topic"),
      excerpt: field("excerpt"),
      cover_image: field("cover"),
      read_minutes: Number(field("minutes")),
      body_markdown: field("body"),
      source_references: field("references")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    });
    if (saved && !story) form.reset();
  }

  return (
    <form onSubmit={submit}>
      <fieldset disabled={pending} className="form-step">
        <label className="form-field">
          Title
          <input name="title" defaultValue={story?.title} required maxLength={160} />
        </label>
        <label className="form-field">
          Slug
          <input
            name="slug"
            defaultValue={story?.slug}
            required
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            maxLength={120}
          />
        </label>
        <label className="form-field">
          Topic
          <input
            name="topic"
            defaultValue={story?.topic ?? "Skin health"}
            required
            maxLength={80}
          />
        </label>
        <label className="form-field">
          Excerpt
          <textarea name="excerpt" defaultValue={story?.excerpt} maxLength={320} />
        </label>
        <label className="form-field">
          Cover image URL
          <input type="url" name="cover" defaultValue={story?.cover_image} placeholder="https://" />
        </label>
        <label className="form-field">
          Reading time in minutes
          <input
            type="number"
            name="minutes"
            defaultValue={story?.read_minutes ?? 6}
            min={1}
            max={60}
            required
          />
        </label>
        <label className="form-field">
          Article body
          <textarea name="body" defaultValue={story?.body_markdown} rows={9} maxLength={60000} />
        </label>
        <label className="form-field">
          References, one per line
          <textarea name="references" defaultValue={story?.source_references.join("\n")} rows={4} />
        </label>
        <button className="button button-dark">Save draft</button>
      </fieldset>
    </form>
  );
}

const enquiryStatuses = ["requested", "reviewing", "scheduled", "completed", "cancelled"] as const;

function EditorialGate() {
  const [workspace, setWorkspace] = useState<Workspace>();
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    async function open() {
      try {
        const { data } = await supabase.auth.getSession();
        if (!active) return;
        setSignedIn(Boolean(data.session));
        if (!data.session) return;
        const result = await loadWorkspace();
        if (active) setWorkspace(result);
      } catch {
        if (active)
          setError(
            "Editorial access could not be verified. Use an authorised staff account or try again.",
          );
      } finally {
        if (active) setLoading(false);
      }
    }
    void open();
    return () => {
      active = false;
    };
  }, []);

  async function signOut() {
    try {
      const { error: signOutError } = await supabase.auth.signOut({ scope: "local" });
      if (signOutError) throw signOutError;
      setWorkspace(undefined);
      await navigate({ to: "/login" });
    } catch {
      setError("Sign-out failed. Please try again.");
    }
  }

  async function save(action: Action) {
    setPending(true);
    setError("");
    setNotice("");
    try {
      await saveEditorialAction({ data: action });
    } catch {
      setError(
        "The change could not be saved. Check the form or reload the workspace and try again.",
      );
      setPending(false);
      return false;
    }
    try {
      setWorkspace(await loadWorkspace());
      setNotice("Change saved.");
    } catch {
      setWorkspace(undefined);
      setError("Change saved. Reload the page to reopen the workspace.");
    } finally {
      setPending(false);
    }
    return true;
  }

  if (!workspace)
    return (
      <div className="access-page">
        <div className="access-card">
          <Eyebrow>RESTRICTED AREA</Eyebrow>
          <h1>Editorial workspace</h1>
          {loading ? (
            <p role="status">Checking access…</p>
          ) : (
            <>
              {error && <p role="alert">{error}</p>}
              {signedIn ? (
                <button className="button button-dark" onClick={signOut}>
                  Sign out
                </button>
              ) : (
                <Link to="/login" className="button button-dark">
                  Editorial sign in
                </Link>
              )}
            </>
          )}
        </div>
      </div>
    );

  return (
    <div className="page-wrap editorial-workspace">
      <header>
        <Eyebrow>PRIVATE WORKSPACE</Eyebrow>
        <h1>Editorial workspace</h1>
        <button className="button button-dark" disabled={pending} onClick={signOut}>
          Sign out
        </button>
      </header>
      {error && <p role="alert">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      {workspace.admin && (
        <details>
          <summary>New article draft</summary>
          <DraftForm save={save} pending={pending} />
        </details>
      )}
      <section>
        <h2>Articles</h2>
        {!workspace.articles.length && <p>No articles yet.</p>}
        {workspace.articles.map((story) => {
          const editable = workspace.admin && ["draft", "changes_requested"].includes(story.status);
          const reviewable = story.status === "in_review";
          return (
            <details key={story.id}>
              <summary>
                {story.title} · {story.status.replaceAll("_", " ")}
              </summary>
              {editable ? (
                <DraftForm key={story.updated_at} story={story} save={save} pending={pending} />
              ) : (
                <>
                  <p>{story.excerpt}</p>
                  <p className="editorial-story-body">{story.body_markdown}</p>
                  <ul>
                    {story.source_references.map((reference, index) => (
                      <li key={index}>{reference}</li>
                    ))}
                  </ul>
                </>
              )}
              {editable && (
                <button
                  className="button button-dark"
                  disabled={pending}
                  onClick={() =>
                    save({ action: "submit", id: story.id, version: story.updated_at })
                  }
                >
                  Submit saved draft for review
                </button>
              )}
              {reviewable && (
                <form
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const fields = new FormData(event.currentTarget);
                    await save({
                      action: "review",
                      id: story.id,
                      decision:
                        fields.get("decision") === "approved" ? "approved" : "changes_requested",
                      notes: String(fields.get("notes") ?? ""),
                    });
                  }}
                >
                  <fieldset className="form-step" disabled={pending}>
                    <label className="form-field">
                      Medical review decision
                      <select name="decision" defaultValue="changes_requested">
                        <option value="changes_requested">Request changes</option>
                        <option value="approved">Approve</option>
                      </select>
                    </label>
                    <label className="form-field">
                      Review notes
                      <textarea name="notes" maxLength={4000} />
                    </label>
                    <button className="button button-dark">Record medical review</button>
                  </fieldset>
                </form>
              )}
              {workspace.admin && story.status === "approved" && (
                <button
                  className="button button-dark"
                  disabled={pending}
                  onClick={() =>
                    save({ action: "publish", id: story.id, version: story.updated_at })
                  }
                >
                  Publish approved article
                </button>
              )}
              {workspace.reviews
                .filter((review) => review.article_id === story.id)
                .map((review) => (
                  <p key={review.id}>
                    <strong>{review.decision.replaceAll("_", " ")}</strong> {review.notes}
                  </p>
                ))}
            </details>
          );
        })}
      </section>
      {workspace.admin && (
        <section>
          <h2>Consultation enquiries</h2>
          {!workspace.enquiries.length && <p>No enquiries yet.</p>}
          {workspace.enquiries.map((enquiry) => (
            <details key={enquiry.id}>
              <summary>
                {enquiry.contact_name} · {enquiry.status}
              </summary>
              <p>
                {enquiry.contact_email} {enquiry.contact_phone}
              </p>
              <p>
                {enquiry.consultation_type} · {enquiry.preferred_date} ·{" "}
                {enquiry.preferred_time_window}
              </p>
              <p className="editorial-story-body">{enquiry.note}</p>
              <form
                key={enquiry.status}
                onSubmit={async (event) => {
                  event.preventDefault();
                  const status = new FormData(event.currentTarget).get(
                    "status",
                  ) as typeof enquiry.status;
                  await save({
                    action: "enquiry",
                    id: enquiry.id,
                    current: enquiry.status,
                    status,
                  });
                }}
              >
                <label className="form-field">
                  Enquiry status
                  <select name="status" defaultValue={enquiry.status}>
                    {enquiryStatuses.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </label>
                <button className="button button-dark" disabled={pending}>
                  Update status
                </button>
              </form>
            </details>
          ))}
        </section>
      )}
    </div>
  );
}
