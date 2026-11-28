-- Destructive. Use only to remove the integration from its dedicated database
-- after exporting comments, user accounts, and counters.
BEGIN;

DROP TABLE IF EXISTS public.wl_comment, public.wl_counter, public.wl_users;
DROP SEQUENCE IF EXISTS public.wl_comment_seq, public.wl_counter_seq, public.wl_users_seq;

COMMIT;
