// Helpers for sharing a quotation summary on WhatsApp / clipboard.
// Pure client-side: no server, no cost.

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function quoteSummary(quote, companyName) {
  const lines = [
    `Namaste ${quote.customer_name || ""},`.trim(),
    "",
    `Aapka quotation taiyaar hai${companyName ? ` — ${companyName}` : ""}.`,
    `Quotation No: ${quote.quote_number || quote.id}`,
    `Total: ${formatINR(quote.grand_total)} (GST included)`,
    "",
    "PDF main alag se bhej raha hoon. Koi sawaal ho to yahin reply kar dijiye.",
  ];
  return lines.join("\n");
}

// Normalise an Indian mobile number for wa.me (needs country code, digits only).
export function whatsappUrl(phone, message) {
  let digits = String(phone || "").replace(/\D/g, "");
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  const text = encodeURIComponent(message);
  return digits.length >= 12
    ? `https://wa.me/${digits}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
