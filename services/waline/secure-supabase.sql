-- Run after applying the official Waline schema to the dedicated comment database.
BEGIN;

ALTER TABLE public.wl_comment ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wl_counter ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wl_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.wl_comment, public.wl_counter, public.wl_users
  FROM anon, authenticated;

REVOKE ALL ON SEQUENCE public.wl_comment_seq, public.wl_counter_seq, public.wl_users_seq
  FROM anon, authenticated;

COMMIT;
