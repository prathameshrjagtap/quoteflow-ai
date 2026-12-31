# 05 — Database Schema (Supabase Postgres)

Source of truth: `supabase_schema.sql` repo me. Har table par RLS on.

## Tables
### quotes
id (uuid), user_id → auth.users, quote_number (QT-####), customer_name/email/phone, items (jsonb), subtotal, gst, grand_total, gst_rate, status, terms, validity_days, created_at
- Status check: Draft/Sent/Approved/Partially Paid/Paid
- Money bounds: sab ≥ 0, grand_total ≤ 10 crore, customer_name ≤ 120 chars
- 🟡 Unique (user_id, quote_number) schema me hai, live DB par run confirm baki

### customers
id, user_id, name, email, phone, address, created_at. Quote banate waqt auto-save (blank email par merge skip).

### settings (ek row per user)
user_id, company_name, address, gstin, logo (base64 data-URL, 2 MB cap), gst_rate (default 18), terms (default ''), validity_days (default 15, 1–365)

### subscriptions
user_id (PK), plan free/pro, pro_until, updated_at. User sirf apni row **padh** sakta hai — browser se Pro banana namumkin.

### payments
id, user_id, quote_id → quotes, amount > 0, paid_on, method (UPI/Cash/Bank Transfer/Cheque/Card/Other), note ≤ 200 chars, created_at. Index quote_id + user_id par.

## RLS policies
- quotes/customers/settings/payments: own-row all operations (`auth.uid() = user_id`); payments me quote bhi apna hona chahiye
- subscriptions: own-row SELECT only
- Natija: dusre ka quote URL (UUID) se bhi nahi khulta

## Triggers (business rules DB me)
1. **enforce_free_quote_limit** (quotes insert se pehle): active Pro pass; warna Asia/Kolkata calendar month me ≥5 quotes ho to `FREE_LIMIT_REACHED` error. Browser bypass namumkin.
2. **sync_quote_payment_status** (payments insert/update/delete ke baad): paid ≥ total → Paid; paid > 0 → Partially Paid; payment hate to Approved par wapas; overpayment par `OVERPAYMENT` error.

## Admin RPCs (security definer, owner email check)
- `admin_list_users()` — email, effective plan, pro_until, is mahine quotes, joined
- `admin_activate_pro(p_email, p_months)` — 1–120 mahine, renewal max(pro_until, now) se aage
- `admin_revoke_pro(p_email)` — Free, data surakshit
- Grants: public/anon revoke, sirf authenticated; andar owner-email check, warna `ADMIN_ONLY`

## Migration niyam
- SQL patch se **pehle** chalao, idempotent rakho (dobara chalane par surakshit)
- Destructive-operation warning aaye to pehle samjho, phir Run
- Naye column par client graceful fallback rakho taaki SQL late ho to bhi save na ruke
