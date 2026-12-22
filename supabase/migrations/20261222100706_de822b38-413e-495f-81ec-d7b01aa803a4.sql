-- Public, non-sensitive pricing values needed by the unauthenticated storefront.
CREATE OR REPLACE FUNCTION public.get_public_pricing_settings()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT jsonb_build_object(
    'fuel_surcharge', ps.fuel_surcharge,
    'delivery_markup_value', ps.delivery_markup_value,
    'delivery_markup_type', ps.delivery_markup_type
  )
  FROM public.payment_settings ps
  ORDER BY ps.created_at
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION public.get_public_pricing_settings() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_pricing_settings() TO anon, authenticated, service_role;

-- Remove unauthenticated access to the payment settings table (it holds Stripe secret keys).
DROP POLICY IF EXISTS "Anon can view payment settings" ON public.payment_settings;
REVOKE ALL ON public.payment_settings FROM anon;