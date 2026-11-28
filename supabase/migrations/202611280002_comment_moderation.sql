-- Keep all comment content and private rows protected from the public roles.
GRANT UPDATE (status) ON public.blog_comments TO service_role;
