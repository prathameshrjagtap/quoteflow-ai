export const DEFAULT_VALIDITY_DAYS = 15;

export const DEFAULT_TERMS = [
  "1. Payment: 50% advance order confirmation par, baaki payment delivery / kaam pura hone par.",
  "2. Upar diye gaye rates aur total is quotation ki validity tak hi lagu rahenge.",
  "3. Kaam shuru hone ke baad design, size ya material me badlav ho to revised quotation banega.",
  "4. Delivery / completion ki date advance payment milne ke baad confirm ki jayegi.",
].join("\n");

export function resolveTerms(quoteTerms, settingsTerms) {
  return (quoteTerms || "").trim() || (settingsTerms || "").trim() || DEFAULT_TERMS;
}

export function resolveValidityDays(quoteDays, settingsDays) {
  const q = Number(quoteDays);
  if (Number.isFinite(q) && q > 0) return Math.round(q);
  const s = Number(settingsDays);
  if (Number.isFinite(s) && s > 0) return Math.round(s);
  return DEFAULT_VALIDITY_DAYS;
}

export function validityDate(createdAt, days) {
  const base = createdAt ? new Date(createdAt) : new Date();
  if (Number.isNaN(base.getTime())) return null;
  const d = new Date(base);
  d.setDate(d.getDate() + Number(days || DEFAULT_VALIDITY_DAYS));
  return d;
}
