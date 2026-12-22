-- This rule's "WITH CHECK (true)" let anyone, signed in or not, insert any row into orders.
-- The service role bypasses row-level security on its own, so the rule is not needed.
DROP POLICY IF EXISTS "Service role can access all orders" ON public.orders;