-- Repair public store view invoker security.
ALTER VIEW public.public_stores SET (security_invoker = true, security_barrier = true);

GRANT SELECT (
  id, name, category, city, address, description, status, photo_path,
  business_type, instagram_url, whatsapp_phone, phone
) ON public.stores TO anon;
