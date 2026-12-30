/**
 * QuoteFlow — Supabase data service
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
function cleanValidity(days) {
  const n = Number(days);
  return Number.isFinite(n) && n > 0 ? Math.min(365, Math.round(n)) : null;
}

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Add at least one item.");
  }
  for (const item of items) {
    if (!item.itemName?.trim()) {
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
    customer_name: quoteData.customerName,
    customer_email: quoteData.customerEmail,
    customer_phone: quoteData.customerPhone,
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
    customer_name: quoteData.customerName,
    customer_email: quoteData.customerEmail,
    customer_phone: quoteData.customerPhone,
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
    company_name: settings.companyName,
    company_email: settings.companyEmail,
    company_phone: settings.companyPhone,
    gst_number: settings.gstNumber,
    gst_rate: settings.gstRate,
    address: settings.address,
    logo_base64: settings.logoBase64,
    terms: (settings.terms || "").trim(),
    validity_days: cleanValidity(settings.validityDays) ?? 15,
    updated_at: new Date().toISOString(),
  };
  let { error } = await supabase.from("settings").upsert(payload, { onConflict: "user_id" });
  if (error && isMissingTermsColumn(error)) {
    ({ error } = await supabase.from("settings").upsert(stripTerms(payload), { onConflict: "user_id" }));
  }
  if (error) throw error;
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

  return {
    plan: isPro ? "pro" : "free",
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
