-- The cashier now uses preview_membership_discount and confirm_membership_discount.
-- Disable the old one-step RPC so clients cannot bypass the amount/confirmation flow.
revoke all on function public.redeem_membership_discount(uuid) from public, anon, authenticated;
