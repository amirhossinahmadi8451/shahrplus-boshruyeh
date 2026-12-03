-- ShahrPlus: create public store photo bucket
-- Safe, repeatable setup. Does NOT modify payment-receipts.
-- Public can view approved store images by URL.
-- Upload permissions are intentionally NOT added yet; they will be
-- restricted after the seller account flow and ownership checks are implemented.

INSERT INTO storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
VALUES (
  'store-photos',
  'store-photos',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'store_photos_public_read'
  ) THEN
    CREATE POLICY store_photos_public_read
    ON storage.objects
    FOR SELECT
    TO public
    USING (bucket_id = 'store-photos');
  END IF;
END
$$;

-- Verify the bucket settings
SELECT id, name, public, file_size_limit, allowed_mime_types
FROM storage.buckets
WHERE id = 'store-photos';
