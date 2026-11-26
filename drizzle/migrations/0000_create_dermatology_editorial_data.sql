CREATE TYPE public.app_role AS ENUM ('admin', 'reviewer');
CREATE TYPE public.article_status AS ENUM ('draft', 'in_review', 'changes_requested', 'approved', 'published', 'archived');
CREATE TYPE public.review_decision AS ENUM ('approved', 'changes_requested');
CREATE TYPE public.consultation_status AS ENUM ('requested', 'reviewing', 'scheduled', 'completed', 'cancelled');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own role" ON public.user_roles
  FOR SELECT TO authenticated
  USING (user_id = (SELECT auth.uid()));

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  );
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

CREATE TABLE public.articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  topic text NOT NULL DEFAULT 'Skin health',
  cover_image text NOT NULL DEFAULT '',
  read_minutes integer NOT NULL DEFAULT 6 CHECK (read_minutes BETWEEN 1 AND 60),
  body_markdown text NOT NULL DEFAULT '',
  source_references text[] NOT NULL DEFAULT '{}',
  author_name text NOT NULL DEFAULT 'Dr. Zoya Arshad',
  author_credentials text NOT NULL DEFAULT 'MBBS, RMP · UK-certified aesthetic physician and laser specialist · Certified holistic nutrition (LUMS)',
  status public.article_status NOT NULL DEFAULT 'draft',
  submitted_at timestamptz,
  reviewed_by uuid,
  reviewed_at timestamptz,
  published_at timestamptz,
  created_by uuid,
  updated_by uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.articles TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.articles TO authenticated;
GRANT ALL ON public.articles TO service_role;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
CREATE INDEX articles_publication_order_idx ON public.articles (status, published_at DESC NULLS LAST);
CREATE POLICY "Public can read published articles" ON public.articles
  FOR SELECT TO anon
  USING (status = 'published');
CREATE POLICY "Signed-in readers can read published or assigned editorial content" ON public.articles
  FOR SELECT TO authenticated
  USING (
    status = 'published'
    OR (SELECT public.has_role((SELECT auth.uid()), 'admin'))
    OR (SELECT public.has_role((SELECT auth.uid()), 'reviewer'))
  );
CREATE POLICY "Administrators can create articles" ON public.articles
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Administrators can update articles" ON public.articles
  FOR UPDATE TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Administrators can remove articles" ON public.articles
  FOR DELETE TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE TABLE public.article_reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id uuid NOT NULL REFERENCES public.articles(id) ON DELETE CASCADE,
  reviewer_id uuid NOT NULL,
  decision public.review_decision NOT NULL,
  notes text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.article_reviews TO authenticated;
GRANT ALL ON public.article_reviews TO service_role;
ALTER TABLE public.article_reviews ENABLE ROW LEVEL SECURITY;
CREATE INDEX article_reviews_article_created_idx ON public.article_reviews (article_id, created_at DESC);
CREATE POLICY "Editorial reviewers can read review history" ON public.article_reviews
  FOR SELECT TO authenticated
  USING (
    (SELECT public.has_role((SELECT auth.uid()), 'admin'))
    OR (SELECT public.has_role((SELECT auth.uid()), 'reviewer'))
  );
CREATE POLICY "Editorial reviewers can add review decisions" ON public.article_reviews
  FOR INSERT TO authenticated
  WITH CHECK (
    reviewer_id = (SELECT auth.uid())
    AND (
      (SELECT public.has_role((SELECT auth.uid()), 'admin'))
      OR (SELECT public.has_role((SELECT auth.uid()), 'reviewer'))
    )
  );

CREATE TABLE public.consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL DEFAULT '',
  consultation_type text NOT NULL,
  preferred_date date NOT NULL,
  preferred_time_window text NOT NULL,
  note text NOT NULL DEFAULT '',
  status public.consultation_status NOT NULL DEFAULT 'requested',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.consultation_requests TO anon;
GRANT INSERT, SELECT, UPDATE ON public.consultation_requests TO authenticated;
GRANT ALL ON public.consultation_requests TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX consultation_requests_created_at_idx ON public.consultation_requests (created_at DESC);
CREATE POLICY "Visitors can request a consultation" ON public.consultation_requests
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'requested');
CREATE POLICY "Administrators can view consultation requests" ON public.consultation_requests
  FOR SELECT TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')));
CREATE POLICY "Administrators can update consultation requests" ON public.consultation_requests
  FOR UPDATE TO authenticated
  USING ((SELECT public.has_role((SELECT auth.uid()), 'admin')))
  WITH CHECK ((SELECT public.has_role((SELECT auth.uid()), 'admin')));

CREATE OR REPLACE FUNCTION public.review_article(
  p_article_id uuid,
  p_decision public.review_decision,
  p_notes text DEFAULT ''
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
BEGIN
  IF v_user_id IS NULL
     OR NOT (
       public.has_role(v_user_id, 'admin')
       OR public.has_role(v_user_id, 'reviewer')
     ) THEN
    RAISE EXCEPTION 'Not authorized to review articles' USING ERRCODE = '42501';
  END IF;

  UPDATE public.articles
  SET status = CASE p_decision
        WHEN 'approved' THEN 'approved'::public.article_status
        ELSE 'changes_requested'::public.article_status
      END,
      reviewed_by = v_user_id,
      reviewed_at = now(),
      updated_at = now()
  WHERE id = p_article_id AND status = 'in_review';

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Article is not awaiting review' USING ERRCODE = 'P0002';
  END IF;

  INSERT INTO public.article_reviews (article_id, reviewer_id, decision, notes)
  VALUES (p_article_id, v_user_id, p_decision, COALESCE(p_notes, ''));

  RETURN p_article_id;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.review_article(uuid, public.review_decision, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.review_article(uuid, public.review_decision, text) TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.assign_initial_admin_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF lower(COALESCE(NEW.email, '')) = lower('drzoyaarshad.99@gmail.com') THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.assign_initial_admin_role() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.assign_initial_admin_role() TO service_role;
CREATE TRIGGER assign_initial_admin_role_after_signup
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.assign_initial_admin_role();