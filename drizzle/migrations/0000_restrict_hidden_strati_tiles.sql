DROP POLICY "public read overrides" ON public.strati_overrides;
CREATE POLICY "public read overrides"
  ON public.strati_overrides
  FOR SELECT
  TO anon, authenticated
  USING (
    hidden = false
    OR (select app_private.has_role((select auth.uid()), 'admin'::app_role))
  );

DROP POLICY "public read custom tiles" ON public.strati_custom_tiles;
CREATE POLICY "public read custom tiles"
  ON public.strati_custom_tiles
  FOR SELECT
  TO anon, authenticated
  USING (
    hidden = false
    OR (select app_private.has_role((select auth.uid()), 'admin'::app_role))
  );