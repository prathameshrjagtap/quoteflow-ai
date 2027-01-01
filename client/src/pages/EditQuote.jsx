import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useReactToPrint } from "react-to-print";
import { useAuth } from "../context/AuthContext";
import { fetchQuoteById, updateQuote, fetchSettings, fetchPlan } from "../lib/db";
import { normalizeSettings } from "../lib/normalizeSettings";
import QuotePreview from "../components/quote/QuotePreview";

export default function EditQuote() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const quoteRef = useRef(null);
  const nameRefs = useRef([]);
  const focusNewItemRef = useRef(false);

  const [original, setOriginal] = useState(null);
  const [settings, setSettings] = useState(null);
  const [gstRate, setGstRate] = useState(18);
  const [loadError, setLoadError] = useState("");
  const [loadingQuote, setLoadingQuote] = useState(true);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [items, setItems] = useState([]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [savedQuote, setSavedQuote] = useState(null);
  const [terms, setTerms] = useState("");
  const [validityDays, setValidityDays] = useState("");
  const [planInfo, setPlanInfo] = useState(null);

  const handlePrint = useReactToPrint({
    contentRef: quoteRef,
    documentTitle: savedQuote
      ? `Quotarc_${savedQuote.quote_number}_${savedQuote.customer_name}`
      : "Quotation",
  });

  // Load existing quote + business settings in parallel
  useEffect(() => {
    async function load() {
      try {
        const [quote, rawSettings, plan] = await Promise.all([
          fetchQuoteById(id),
          fetchSettings(user.id),
          fetchPlan(user.id).catch(() => null),
        ]);
        setPlanInfo(plan);
        const s = normalizeSettings(rawSettings);
        setOriginal(quote);
        setSettings(s);
        if (s) setGstRate(s.gstRate);
        setCustomerName(quote.customer_name);
        setCustomerEmail(quote.customer_email);
        setCustomerPhone(quote.customer_phone);
        setTerms(quote.terms || "");
        setValidityDays(quote.validity_days ?? "");
        setItems(
          quote.items && quote.items.length > 0
            ? quote.items
            : [{ itemName: "", quantity: 1, price: 0 }]
        );
      } catch {
        setLoadError("Quote not found.");
      } finally {
        setLoadingQuote(false);
      }
    }
    load();
  }, [id, user.id]);

  const addItem = () => {
    focusNewItemRef.current = true;
    setItems((prev) => [...prev, { itemName: "", quantity: 1, price: 0 }]);
  };
  // After adding a row, scroll it into view and focus its Name field
  useEffect(() => {
    if (!focusNewItemRef.current) return;
    focusNewItemRef.current = false;
    const el = nameRefs.current[items.length - 1];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus({ preventScroll: true });
    }
  }, [items.length]);

  const handlePriceKeyDown = (e, index) => {
    if (e.key === "Enter" && index === items.length - 1) {
      e.preventDefault();
      addItem();
    }
  };


  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const removeItem = (index) => {
    if (items.length === 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const subtotal = items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );
  const gst = subtotal * (gstRate / 100);
  const grandTotal = subtotal + gst;

  const handleSave = async () => {
    if (!customerName.trim()) {
      setSaveError("Customer name is required.");
      return;
    }
    if (items.length === 0 || items.every((item) => !item.itemName.trim())) {
      setSaveError("Add at least one item.");
      return;
    }
    if (items.some((item) => !item.itemName.trim())) {
      setSaveError("Remove blank item rows before saving.");
      return;
    }
    if (
      items.some((item) => !(Number(item.quantity) > 0) || !(Number(item.price) > 0))
    ) {
      setSaveError("Quantity and price must be greater than 0 for every item.");
      return;
    }

    setSaving(true);
    setSaveError("");

    try {
      const updated = await updateQuote(id, {
        customerName,
        customerEmail,
        customerPhone,
        items,
        subtotal,
        gst,
        grandTotal,
        terms: terms.trim() || settings?.terms || "",
        validityDays: validityDays || settings?.validityDays || 15,
      });
      setSavedQuote(updated);
      setShowPreview(true);
    } catch (err) {
      setSaveError(err.message || "Failed to save changes. Please try again.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors";

  if (loadingQuote) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (loadError || !original) {
    return (
      <div>
        <button
          onClick={() => navigate("/quotes")}
          className="mb-6 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
        >
          ← Back
        </button>
        <h2 className="text-3xl font-bold">Quote Not Found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl pb-24">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">Edit Quote</h2>
          <p className="text-slate-400 mt-1">
            {original.quote_number} &nbsp;·&nbsp; editing
          </p>
        </div>
        <button
          onClick={() => navigate(`/quotes/${id}`)}
          className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
        >
          ← Cancel
        </button>
      </div>

      {/* Customer Information */}
      <div className="surface-card bg-slate-900 p-6 rounded-xl border border-slate-800">
        <h3 className="text-xl font-semibold mb-6">Customer Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className={inputClass}
          />
          <input
            type="email"
            placeholder="Customer Email"
            value={customerEmail}
            onChange={(e) => setCustomerEmail(e.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Customer Phone"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Quote Items */}
      <div className="surface-card bg-slate-900 p-6 rounded-xl border border-slate-800 mt-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold">Quote Items ({items.length})</h3>
          <button
            onClick={addItem}
            className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg"
          >
            Add Item
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="grid md:grid-cols-5 gap-4">
              <div className="flex items-center gap-2">
                <span className="text-slate-500 text-sm w-6 shrink-0 text-right">
                  {index + 1}.
                </span>
                <input
                  ref={(el) => (nameRefs.current[index] = el)}
                  type="text"
                  placeholder="Item Name"
                  value={item.itemName}
                  onChange={(e) => updateItem(index, "itemName", e.target.value)}
                  className={inputClass + " w-full min-w-0"}
                />
              </div>
              <input
                type="number"
                placeholder="Quantity"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(index, "quantity", Number(e.target.value))
                }
                className={inputClass}
              />
              <input
                type="number"
                placeholder="Price"
                value={item.price}
                onChange={(e) =>
                  updateItem(index, "price", Number(e.target.value))
                }
                onKeyDown={(e) => handlePriceKeyDown(e, index)}
                className={inputClass}
              />
              <div className={`${inputClass} flex items-center`}>
                ₹{(item.quantity * item.price).toFixed(2)}
              </div>
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  title="Delete item"
                  aria-label={`Delete item ${index + 1}`}
                  className="item-delete-btn w-10 h-10 shrink-0 bg-red-950/60 hover:bg-red-900 border border-red-900 text-red-400 rounded-lg text-sm"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {/*
          Fixed add-item bar: position:sticky cannot work here because the
          app shell's <main> has overflow-y-auto but grows with content
          (min-h-screen), so the window scrolls and the sticky element is
          trapped inside that non-scrolling ancestor. Fixed positioning is
          immune to that. Page root has pb-24 so this bar never covers the
          summary / Generate / Save controls at the end of the form.
        */}
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 sm:left-auto md:right-8 justify-between sm:justify-start z-30 flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900/95 px-3 py-2 shadow-lg shadow-black/50 backdrop-blur print:hidden">
          <p className="text-slate-500 text-xs hidden lg:block">
            Tip: Enter in last Price adds a row.
          </p>
          <span className="text-slate-300 text-sm whitespace-nowrap">
            {items.length} {items.length === 1 ? "item" : "items"} · ₹
            {grandTotal.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <button
            type="button"
            onClick={addItem}
            className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg whitespace-nowrap"
          >
            + Add Item
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="surface-card bg-slate-900 p-6 rounded-xl border border-slate-800 mt-6">
        <h3 className="text-xl font-semibold mb-6">Quote Summary</h3>
        <div className="space-y-4 text-lg">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>GST ({gstRate}%)</span>
            <span>₹{gst.toFixed(2)}</span>
          </div>
          <div className="border-t border-slate-700 pt-4 flex justify-between font-bold text-2xl">
            <span>Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Terms override */}
      <div className="surface-card bg-slate-900 p-6 rounded-xl border border-slate-800 mt-6">
        <h3 className="text-xl font-semibold mb-1">Terms &amp; Validity <span className="text-slate-500 text-sm font-normal">(optional)</span></h3>
        <p className="text-slate-500 text-sm mb-4">Leave this blank to use your default terms and validity from Settings. Write here only if this quotation needs different terms.</p>
        <textarea placeholder="Special terms for this quotation — for example, 60% advance, balance on delivery..." value={terms}
          onChange={(e) => setTerms(e.target.value)} rows={4}
          className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 resize-y" />
        <div className="max-w-xs mt-4">
          <label className="block text-slate-400 text-sm mb-1">Validity (days)</label>
          <input type="number" min="1" max="365" placeholder={String(settings?.validityDays || 15)} value={validityDays}
            onChange={(e) => setValidityDays(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500" />
        </div>
      </div>

      {/* Save */}
      <div className="mt-6 flex items-center gap-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          {saving ? "Saving…" : "Save Changes"}
        </button>

        {savedQuote && !saving && (
          <button
            onClick={() => navigate(`/quotes/${id}`)}
            className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            View Quote
          </button>
        )}

        {saveError && (
          <p className="text-red-400 text-sm">{saveError}</p>
        )}

        {savedQuote && !saving && !saveError && (
          <span className="text-green-400 text-sm font-medium">
            ✓ Changes saved
          </span>
        )}
      </div>

      {/* PDF Preview after save */}
      {showPreview && savedQuote && (
        <>
          <div ref={quoteRef}>
            <QuotePreview
              settings={settings}
              quoteId={savedQuote.id}
              quoteNumber={savedQuote.quote_number}
              createdAt={savedQuote.created_at}
              customerName={savedQuote.customer_name}
              customerEmail={savedQuote.customer_email}
              customerPhone={savedQuote.customer_phone}
              items={savedQuote.items}
              subtotal={Number(savedQuote.subtotal)}
              gst={Number(savedQuote.gst)}
              grandTotal={Number(savedQuote.grand_total)}
              terms={savedQuote.terms ?? terms}
              validityDays={savedQuote.validity_days ?? validityDays}
              showBranding={!planInfo?.isPro}
              isPro={!!planInfo?.isPro}
            />
          </div>
          <button
            onClick={handlePrint}
            className="mt-4 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold"
          >
            Print / Save PDF
          </button>
        </>
      )}
    </div>
  );
}
