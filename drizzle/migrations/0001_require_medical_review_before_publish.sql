ALTER TABLE public.articles
  ADD CONSTRAINT articles_published_requires_review
  CHECK (status <> 'published' OR (reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL));