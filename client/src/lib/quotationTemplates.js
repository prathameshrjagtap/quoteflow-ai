/**
 * Quotation templates + brand colours (Settings, saved once).
 * Free plan: Classic template in emerald only.
 * Pro plan: all templates and colours. Preview/PDF falls back to
 * Classic/emerald for Free even if settings say otherwise, so a
 * lapsed Pro account never prints a locked design.
 */
export const QUOTATION_TEMPLATES = [
  { key: "classic", label: "Classic", hint: "Clean and safe for everyone" },
  { key: "boxed", label: "Boxed", hint: "Bill-book style with colour bands" },
  { key: "minimal", label: "Minimal", hint: "Light, premium, lots of white space" },
];

export const BRAND_COLORS = [
  { key: "emerald", label: "Emerald", hex: "#047857", dark: "#064e3b", soft: "#ecfdf5", border: "#a7f3d0" },
  { key: "maroon", label: "Maroon", hex: "#8b1a1a", dark: "#5f1010", soft: "#fdf2f2", border: "#f3c2c2" },
  { key: "navy", label: "Navy", hex: "#1e3a5f", dark: "#12263f", soft: "#eff4fa", border: "#b9cde4" },
  { key: "charcoal", label: "Charcoal", hex: "#334155", dark: "#1e293b", soft: "#f1f5f9", border: "#cbd5e1" },
];

export function validTemplate(value) {
  return QUOTATION_TEMPLATES.some((t) => t.key === value) ? value : "classic";
}

export function validBrandColor(value) {
  return BRAND_COLORS.some((c) => c.key === value) ? value : "emerald";
}

export function resolveQuotationDesign(settings, isPro) {
  const template = isPro ? validTemplate(settings?.quotationTemplate) : "classic";
  const colorKey = isPro ? validBrandColor(settings?.brandColor) : "emerald";
  const brand = BRAND_COLORS.find((c) => c.key === colorKey) || BRAND_COLORS[0];
  return { template, brand };
}
