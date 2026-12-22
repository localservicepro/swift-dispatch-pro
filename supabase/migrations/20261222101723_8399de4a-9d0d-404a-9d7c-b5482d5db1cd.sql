-- 1. Pin the lookup path of the role-protection trigger function
CREATE OR REPLACE FUNCTION public.prevent_role_self_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  -- If user is not an admin and trying to change their own role
  IF OLD.role IS DISTINCT FROM NEW.role AND
     OLD.id = auth.uid() AND
     NOT public.is_current_user_admin() THEN
    RAISE EXCEPTION 'Users cannot change their own role';
  END IF;
  RETURN NEW;
END;
$$;

-- 2. Remove "any signed-in user can read everything" rules.
--    Remaining rules: admins read all; drivers read their own status updates;
--    everyone else reads only active suburbs and categories.
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON public.delivery_status_updates;
DROP POLICY IF EXISTS "Authenticated users can view categories" ON public.product_categories;
DROP POLICY IF EXISTS "Authenticated users can view pricing tiers" ON public.pricing_tiers;
DROP POLICY IF EXISTS "Authenticated users can view suburbs" ON public.suburbs;

-- 3. Product images: only admins may add, replace, delete or list files.
--    The bucket stays public, so image links keep working for everyone.
DROP POLICY IF EXISTS "Allow authenticated uploads to product-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated updates to product-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated deletes from product-images" ON storage.objects;
DROP POLICY IF EXISTS "Allow public read access to product-images" ON storage.objects;

CREATE POLICY "Admins can upload product images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'product-images'
    AND EXISTS (SELECT 1 FROM public.user_roles ur
                WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('admin','super_admin'))
  );

CREATE POLICY "Admins can update product images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'product-images'
    AND EXISTS (SELECT 1 FROM public.user_roles ur
                WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('admin','super_admin'))
  )
  WITH CHECK (
    bucket_id = 'product-images'
    AND EXISTS (SELECT 1 FROM public.user_roles ur
                WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('admin','super_admin'))
  );

CREATE POLICY "Admins can delete product images" ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'product-images'
    AND EXISTS (SELECT 1 FROM public.user_roles ur
                WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('admin','super_admin'))
  );

CREATE POLICY "Admins can list product images" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'product-images'
    AND EXISTS (SELECT 1 FROM public.user_roles ur
                WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('admin','super_admin'))
  );

-- 4. Delivery photos: uploads only into the uploader's own folder (existing rule
--    "Drivers can upload delivery photos" stays); listing limited to owner and admins.
DROP POLICY IF EXISTS "Allow authenticated uploads to delivery-photos" ON storage.objects;
DROP POLICY IF EXISTS "Allow public read access to delivery-photos" ON storage.objects;
DROP POLICY IF EXISTS "Users can view delivery photos" ON storage.objects;

CREATE POLICY "Owners and admins can list delivery photos" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'delivery-photos'
    AND (
      (SELECT auth.uid())::text = (storage.foldername(name))[1]
      OR EXISTS (SELECT 1 FROM public.user_roles ur
                 WHERE ur.user_id = (SELECT auth.uid()) AND ur.role IN ('admin','super_admin'))
    )
  );