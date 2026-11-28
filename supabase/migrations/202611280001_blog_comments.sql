BEGIN;

CREATE TABLE IF NOT EXISTS public.blog_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_path text NOT NULL CHECK (char_length(post_path) BETWEEN 1 AND 240),
  nickname text NOT NULL CHECK (char_length(nickname) BETWEEN 1 AND 32),
  body text NOT NULL CHECK (char_length(body) BETWEEN 2 AND 1000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'hidden')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS blog_comments_approved_by_post
  ON public.blog_comments (post_path, created_at DESC, id DESC)
  WHERE status = 'approved';

ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.blog_comments FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT ON public.blog_comments TO service_role;

COMMIT;
