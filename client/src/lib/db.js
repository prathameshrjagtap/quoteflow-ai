/**
 * Quotarc — Supabase data service
 * All database operations live here. Pages import from this file, never call supabase directly.
 */
import { supabase } from "./supabase";

function isMissingTermsColumn(error) {
  const msg = String(error?.message || error?.details || "");
  return error?.code === "PGRST204" || /terms|validity_days/.test(msg) && /column|schema cache/.test(msg);
}
function stripTerms(payload) {
  const { terms, validity_days, ...rest } = payload;
  return rest;
}
const BANK_COLUMNS = [
  "bank_account_holder", "bank_name", "bank_account_number", "bank_ifsc",
  "bank_branch", "upi_id", "pan_number", "show_bank_details", "show_signature", "signature_base64",
];
function isMissingBankColumn(error) {
  const msg = String(error?.message || error?.details || "");
  return BANK_COLUMNS.some((c) => msg.includes(c)) && /column|schema cache/.test(msg);
}
function stripBank(payload) {
  const rest = { ...payload };
  for (const c of BANK_COLUMNS) delete rest[c];
  return rest;
}
const TEMPLATE_COLUMNS = ["quotation_template", "brand_color"];
function isMissingTemplateColumn(error) {
  const msg = String(error?.message || error?.details || "");
  return TEMPLATE_COLUMNS.some((c) => msg.includes(c)) && /column|schema cache/.test(msg);
}
function stripTemplate(payload) {
  const rest = { ...payload };
  for (const c of TEMPLATE_COLUMNS) delete rest[c];
  return rest;
}
function cleanValidity(days) {
  const n = Number(days);
  return Number.isFinite(n) && n > 0 ? Math.min(365, Math.round(n)) : null;
}

// Length caps + control-char strip: oversized/script payloads never reach DB.
// (React escapes output = XSS-safe; Supabase queries are parameterised = no SQL injection.)
export function cleanText(value, max = 200) {
  return String(value ?? "").replace(/[\u0000-\u001F\u007F]/g, "").trim().slice(0, max);
}
function validateImage(value, label) {
  if (!value) return "";
  const ok = /^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/.test(value);
  if (!ok || value.length > 700000) throw new Error(`The ${label} must be a PNG, JPG or WebP image smaller than 500KB.`);
  return value;
}
function validateLogo(logo) { return validateImage(logo, "logo"); }

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Add at least one item.");
  }
  for (const item of items) {
    if (!cleanText(item.itemName, 200)) {
      throw new Error("Remove blank item rows before saving.");
    }
    if (!(Number(item.quantity) > 0) || !(Number(item.price) > 0)) {
      throw new Error("Quantity and price must be greater than 0 for every item.");
    }
  }
}

// ─── QUOTES ──────────────────────────────────────────────────────────────────

export async function fetchQuotes(userId) {
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function fetchQuoteById(id) {
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function createQuote(userId, quoteData) {
  validateItems(quoteData.items);
  // Count existing quotes for this user to generate sequential number
  const { count, error: countError } = await supabase
    .from("quotes")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId);

  if (countError) throw countError;

  const nextNumber = (count ?? 0) + 1;
  const quoteNumber = `QT-${String(nextNumber).padStart(4, "0")}`;

  const payload = {
    user_id: userId,
    quote_number: quoteNumber,
    customer_name: cleanText(quoteData.customerName, 120),
    customer_email: cleanText(quoteData.customerEmail, 160).toLowerCase(),
    customer_phone: cleanText(quoteData.customerPhone, 20),
    items: quoteData.items,
    subtotal: quoteData.subtotal,
    gst: quoteData.gst,
    grand_total: quoteData.grandTotal,
    terms: (quoteData.terms || "").trim() || null,
    validity_days: cleanValidity(quoteData.validityDays),
    status: "Draft",
  };
  let { data, error } = await supabase.from("quotes").insert(payload).select().single();
  if (error && isMissingTermsColumn(error)) {
    // Batch-12 SQL not run yet: save the quote anyway, PDF uses default terms.
    ({ data, error } = await supabase.from("quotes").insert(stripTerms(payload)).select().single());
  }
  if (error) throw error;
  return data;
}

export async function updateQuoteStatus(id, status) {
  const { error } = await supabase
    .from("quotes")
    .update({ status })
    .eq("id", id);

  if (error) throw error;
}

export async function updateQuote(id, quoteData) {
  validateItems(quoteData.items);
  const payload = {
    customer_name: cleanText(quoteData.customerName, 120),
    customer_email: cleanText(quoteData.customerEmail, 160).toLowerCase(),
    customer_phone: cleanText(quoteData.customerPhone, 20),
    items: quoteData.items,
    subtotal: quoteData.subtotal,
    gst: quoteData.gst,
    grand_total: quoteData.grandTotal,
    terms: (quoteData.terms || "").trim() || null,
    validity_days: cleanValidity(quoteData.validityDays),
  };
  let { data, error } = await supabase.from("quotes").update(payload).eq("id", id).select().single();
  if (error && isMissingTermsColumn(error)) {
    ({ data, error } = await supabase.from("quotes").update(stripTerms(payload)).eq("id", id).select().single());
  }
  if (error) throw error;
  return data;
}

export async function deleteQuote(id) {
  const { error } = await supabase
    .from("quotes")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

// ─── CUSTOMERS ───────────────────────────────────────────────────────────────

export async function fetchCustomers(userId) {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function fetchCustomerById(id) {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

export async function upsertCustomer(userId, { name, email, phone }) {
  const normalizedEmail = (email || "").trim().toLowerCase();
  // Customers are keyed by email; without one, skip instead of merging
  // every blank-email customer into a single record.
  if (!normalizedEmail) return;

  // Try to increment existing customer's quote count
  // Check if customer already exists
  const { data: existing, error: fetchError } = await supabase
    .from("customers")
    .select("id, total_quotes")
    .eq("user_id", userId)
    .eq("email", normalizedEmail)
    .maybeSingle();

  if (fetchError) throw fetchError;

  if (existing) {
    // Existing customer → increment quote count
    const { error } = await supabase
      .from("customers")
      .update({
        total_quotes: existing.total_quotes + 1,
      })
      .eq("id", existing.id);

    if (error) throw error;
  } else {
    // New customer → create customer
    const { error } = await supabase
      .from("customers")
      .insert({
        user_id: userId,
        name: (name || "").trim(),
        email: normalizedEmail,
        phone: (phone || "").trim(),
        total_quotes: 1,
      });

    if (error) throw error;
  }
}

export async function deleteCustomer(id) {
  const { error } = await supabase
    .from("customers")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

export async function fetchQuotesByCustomerEmail(userId, email) {
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .eq("user_id", userId)
    .eq("customer_email", email.toLowerCase())
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
}

// ─── SETTINGS ────────────────────────────────────────────────────────────────

export async function fetchSettings(userId) {
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();

  // No row yet is not an error — just return null
  //if (error && error.code === "PGRST116") return null;
  if (error) throw error;
  return data;
}

export async function saveSettings(userId, settings) {
  const payload = {
    user_id: userId,
    company_name: cleanText(settings.companyName, 120),
    company_email: cleanText(settings.companyEmail, 160).toLowerCase(),
    company_phone: cleanText(settings.companyPhone, 20),
    gst_number: cleanText(settings.gstNumber, 20).toUpperCase(),
    gst_rate: settings.gstRate,
    address: cleanText(settings.address, 400),
    logo_base64: validateLogo(settings.logoBase64),
    terms: (settings.terms || "").trim(),
    validity_days: cleanValidity(settings.validityDays) ?? 15,
    bank_account_holder: cleanText(settings.bankAccountHolder, 120),
    bank_name: cleanText(settings.bankName, 120),
    bank_account_number: cleanText(settings.bankAccountNumber, 34),
    bank_ifsc: cleanText(settings.bankIfsc, 11).toUpperCase(),
    bank_branch: cleanText(settings.bankBranch, 120),
    upi_id: cleanText(settings.upiId, 80),
    pan_number: cleanText(settings.panNumber, 10).toUpperCase(),
    show_bank_details: settings.showBankDetails !== false,
    show_signature: settings.showSignature === true,
    signature_base64: validateImage(settings.signatureBase64, "signature"),
    quotation_template: ["classic","boxed","minimal"].includes(settings.quotationTemplate) ? settings.quotationTemplate : "classic",
    brand_color: ["emerald","maroon","navy","charcoal"].includes(settings.brandColor) ? settings.brandColor : "emerald",
    updated_at: new Date().toISOString(),
  };
  // Try the full payload first. If the database rejects the newest
  // columns for ANY reason (SQL not run yet, stale PostgREST schema
  // cache, or a check constraint that does not match), retry with
  // progressively older column sets so the rest of Settings still
  // saves, and report exactly what was dropped instead of failing
  // the whole save with a generic message.
  const attempts = [
    { body: payload, dropped: [] },
    { body: stripTemplate(payload), dropped: ["template"] },
    { body: stripTemplate(stripBank(payload)), dropped: ["template", "bank"] },
    { body: stripTemplate(stripBank(stripTerms(payload))), dropped: ["template", "bank", "terms"] },
  ];
  let lastError = null;
  for (const attempt of attempts) {
    const { error } = await supabase.from("settings").upsert(attempt.body, { onConflict: "user_id" });
    if (!error) {
      return {
        dropped: attempt.dropped,
        warning: attempt.dropped.length
          ? `Saved, but ${attempt.dropped.join(" + ")} could not be saved yet. Please run the latest Quotarc SQL in Supabase, then save again. (${lastError?.code || "DB"}: ${lastError?.message || "unknown error"})`
          : "",
      };
    }
    lastError = error;
    // Only keep stripping for schema/constraint-type rejections.
    // Auth/network/RLS errors will fail every attempt the same way.
    const msg = String(error?.message || "");
    const strippable =
      error?.code === "PGRST204" || error?.code === "23514" || error?.code === "42703" ||
      /column|schema cache|check constraint/i.test(msg) ||
      isMissingTemplateColumn(error) || isMissingBankColumn(error) || isMissingTermsColumn(error);
    if (!strippable) break;
  }
  throw lastError;
}

// ─── PLAN (Free / Pro) ───────────────────────────────────────────────────────

export const FREE_MONTHLY_LIMIT = 5;

function istMonthStartISO() {
  // Midnight on the 1st of the current month in Asia/Kolkata (UTC+5:30).
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  const startUtcMs =
    Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), 1) - 5.5 * 60 * 60 * 1000;
  return new Date(startUtcMs).toISOString();
}

export async function fetchPlan(userId) {
  const [{ data: sub }, { count }] = await Promise.all([
    supabase
      .from("subscriptions")
      .select("plan, pro_until")
      .eq("user_id", userId)
      .maybeSingle(),
    supabase
      .from("quotes")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId)
      .gte("created_at", istMonthStartISO()),
  ]);

  const isPro =
    sub?.plan === "pro" &&
    (!sub.pro_until || new Date(sub.pro_until) > new Date());

  const daysLeft = sub?.pro_until
    ? Math.ceil((new Date(sub.pro_until) - new Date()) / 86400000)
    : null;
  return {
    plan: isPro ? "pro" : "free",
    daysLeft,
    expiringSoon: isPro && daysLeft !== null && daysLeft <= 7,
    expired: sub?.plan === "pro" && daysLeft !== null && daysLeft <= 0,
    isPro,
    proUntil: sub?.pro_until ?? null,
    usedThisMonth: count ?? 0,
    limit: FREE_MONTHLY_LIMIT,
    limitReached: !isPro && (count ?? 0) >= FREE_MONTHLY_LIMIT,
  };
}

// ─── ADMIN (owner only) ──────────────────────────────────────────────────────
// Real security is in the database: each admin_* RPC checks the caller's
// JWT email is the owner and raises otherwise. Hiding the UI is only UX.

export const OWNER_EMAIL = "prathameshjagtap07@gmail.com";

export function isOwner(user) {
  return user?.email?.toLowerCase() === OWNER_EMAIL;
}

export async function adminListUsers() {
  const { data, error } = await supabase.rpc("admin_list_users");
  if (error) throw error;
  return data ?? [];
}

export async function adminActivatePro(email, months) {
  const { data, error } = await supabase.rpc("admin_activate_pro", {
    p_email: email,
    p_months: months,
  });
  if (error) throw error;
  return data?.[0] ?? null;
}

export async function adminRevokePro(email) {
  const { data, error } = await supabase.rpc("admin_revoke_pro", {
    p_email: email,
  });
  if (error) throw error;
  return data?.[0] ?? null;
}

// ─── PAYMENTS (partial payment tracking) ─────────────────────────────────────
// Example: ₹2,000 quotation, ₹500 advance, ₹1,500 on completion.
// Each payment is a row; paid = sum, balance = grand_total - paid.
// DB trigger keeps quotes.status in sync (Partially Paid / Paid) and
// blocks overpayment, so the browser cannot fake the numbers.

export async function fetchPayments(quoteId) {
  const { data, error } = await supabase
    .from("payments")
    .select("*")
    .eq("quote_id", quoteId)
    .order("paid_on", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchAllPayments(userId) {
  const { data, error } = await supabase
    .from("payments")
    .select("quote_id, amount")
    .eq("user_id", userId);
  if (error) return []; // table not migrated yet: dashboard still loads
  return data ?? [];
}

export async function addPayment(userId, quoteId, { amount, paidOn, method, note }) {
  const amt = Number(amount);
  if (!(amt > 0) || amt > 100000000) throw new Error("Please enter a valid amount (greater than 0).");
  const { data, error } = await supabase
    .from("payments")
    .insert({
      user_id: userId,
      quote_id: quoteId,
      amount: Math.round(amt * 100) / 100,
      paid_on: paidOn || new Date().toISOString().slice(0, 10),
      method: ["UPI", "Cash", "Bank Transfer", "Cheque", "Card", "Other"].includes(method) ? method : "UPI",
      note: cleanText(note, 200),
    })
    .select()
    .single();
  if (error) {
    if (String(error.message || "").includes("OVERPAYMENT"))
      throw new Error("This amount is more than the balance due.");
    throw error;
  }
  return data;
}

export async function deletePayment(id) {
  const { error } = await supabase.from("payments").delete().eq("id", id);
  if (error) throw error;
}
