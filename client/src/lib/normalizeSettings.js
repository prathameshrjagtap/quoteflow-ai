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
    bankAccountHolder: raw.bank_account_holder ?? raw.bankAccountHolder ?? "",
    bankName:          raw.bank_name           ?? raw.bankName           ?? "",
    bankAccountNumber: raw.bank_account_number ?? raw.bankAccountNumber  ?? "",
    bankIfsc:          raw.bank_ifsc           ?? raw.bankIfsc           ?? "",
    bankBranch:        raw.bank_branch         ?? raw.bankBranch         ?? "",
    upiId:             raw.upi_id              ?? raw.upiId              ?? "",
    panNumber:         raw.pan_number          ?? raw.panNumber          ?? "",
    // Bank details show by default once filled; signature block is opt-in.
    showBankDetails:   raw.show_bank_details   ?? raw.showBankDetails    ?? true,
    showSignature:     raw.show_signature      ?? raw.showSignature      ?? false,
    signatureBase64:   raw.signature_base64    ?? raw.signatureBase64    ?? "",
    quotationTemplate: ["classic","boxed","minimal"].includes(raw.quotation_template ?? raw.quotationTemplate)
      ? (raw.quotation_template ?? raw.quotationTemplate) : "classic",
    brandColor: ["emerald","maroon","navy","charcoal"].includes(raw.brand_color ?? raw.brandColor)
      ? (raw.brand_color ?? raw.brandColor) : "emerald",
  };
}
