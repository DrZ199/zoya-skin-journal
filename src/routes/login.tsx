import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Eyebrow } from "@/components/editorial";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Editorial Access | Dr. Zoya Skin & Aesthetics" },
      { name: "description", content: "Secure sign-in for the Dr. Zoya editorial team." },
      { property: "og:title", content: "Editorial Access | Dr. Zoya" },
      { property: "og:type", content: "website" },
      { property: "og:description", content: "Secure editorial workspace access." },
      { name: "robots", content: "noindex, nofollow" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EditorialLogin,
});

function EditorialLogin() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const result = await supabase.auth.signInWithPassword({
        email: String(data.get("email")).trim(),
        password: String(data.get("password")),
      });
      if (result.error) throw result.error;
      await navigate({ to: "/editorial" });
    } catch {
      setError("Sign-in failed. Check your staff email and password and try again.");
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="access-page">
      <div className="access-card">
        <div className="access-emblem">
          <LockKeyhole aria-hidden="true" />
        </div>
        <Eyebrow>PRIVATE WORKSPACE</Eyebrow>
        <h1>Editorial access</h1>
        <p className="access-intro">For the Dr. Zoya Skin & Aesthetics editorial team.</p>
        <form onSubmit={signIn}>
          <label className="form-field">
            Staff email
            <input name="email" type="email" autoComplete="username" required />
          </label>
          <label className="form-field">
            Password
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          {error && <p role="alert">{error}</p>}
          <button className="button button-dark" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <Link className="button button-dark access-back" to="/">
          <ArrowLeft aria-hidden="true" /> Return to the journal
        </Link>
        <p className="access-caption">Access is intended for authorised editorial staff only.</p>
      </div>
    </div>
  );
}
