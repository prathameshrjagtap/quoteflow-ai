export const DEFAULT_VALIDITY_DAYS = 15;

export const DEFAULT_TERMS = [
  "1. Payment: 50% advance on order confirmation, and the balance on delivery / completion of work.",
  "2. The rates and total above are valid until the validity date of this quotation.",
  "3. If the design, size or material changes after work starts, a revised quotation will be issued.",
  "4. The delivery / completion date will be confirmed after the advance payment is received.",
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
