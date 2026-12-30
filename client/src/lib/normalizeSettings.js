/**
 * Normalize a Supabase settings row (snake_case) into the camelCase
 * shape used throughout the UI and QuotePreview.
 *
 * Also handles the case where settings is already camelCase (localStorage cache).
 */
export function normalizeSettings(raw) {
  if (!raw) return null;

  return {
    companyName:  raw.company_name  ?? raw.companyName  ?? "",
    companyEmail: raw.company_email ?? raw.companyEmail ?? "",
    companyPhone: raw.company_phone ?? raw.companyPhone ?? "",
    gstNumber:    raw.gst_number    ?? raw.gstNumber    ?? "",
    gstRate:      raw.gst_rate      != null ? Number(raw.gst_rate)
                : raw.gstRate       != null ? Number(raw.gstRate)
                : 18,
    address:      raw.address       ?? "",
    logoBase64:   raw.logo_base64   ?? raw.logoBase64   ?? "",
    terms:        raw.terms         ?? "",
    validityDays: raw.validity_days != null ? Number(raw.validity_days)
                : raw.validityDays  != null ? Number(raw.validityDays)
                : 15,
  };
}
