import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { fetchQuoteById, fetchSettings, fetchPayments, addPayment, deletePayment, fetchPlan } from "../lib/db";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";
import QuotePreview from "../components/quote/QuotePreview";
import { normalizeSettings } from "../lib/normalizeSettings";
import { quoteSummary, whatsappUrl, copyText, formatINR } from "../lib/share";

export default function QuoteDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const quoteRef = useRef(null);

  const [quote, setQuote] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [payments, setPayments] = useState([]);
  const [planInfo, setPlanInfo] = useState(null);
  const [payAmount, setPayAmount] = useState("");
  const [payDate, setPayDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [payMethod, setPayMethod] = useState("UPI");
  const [payNote, setPayNote] = useState("");
  const [paySaving, setPaySaving] = useState(false);
  const toast = useToast();

  useEffect(() => {
    async function load() {
      try {
        const [q, s, pays, plan] = await Promise.all([
          fetchQuoteById(id),
          fetchSettings(user.id),
          fetchPayments(id).catch(() => []),
          fetchPlan(user.id).catch(() => null),
        ]);
        setPlanInfo(plan);
        setQuote(q);
        setPayments(pays);
        setSettings(normalizeSettings(s));
      } catch {
        setError("Quote not found.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, user.id]);

  const totalPaid = payments.reduce((sum, x) => sum + Number(x.amount || 0), 0);
  const balance = quote ? Math.max(Number(quote.grand_total || 0) - totalPaid, 0) : 0;

  const handleAddPayment = async (e) => {
    e.preventDefault();
    if (paySaving) return;
    setPaySaving(true);
    try {
      const row = await addPayment(user.id, quote.id, {
        amount: payAmount, paidOn: payDate, method: payMethod, note: payNote,
      });
      const next = [...payments, row].sort((a, b) => String(a.paid_on).localeCompare(String(b.paid_on)));
      setPayments(next);
      const paid = next.reduce((sum, x) => sum + Number(x.amount || 0), 0);
      setQuote((q) => ({ ...q, status: paid >= Number(q.grand_total) ? "Paid" : "Partially Paid" }));
      setPayAmount(""); setPayNote("");
      toast(paid >= Number(quote.grand_total) ? "Paid in full ✓ Status: Paid" : "Payment saved. Status: Partially Paid");
    } catch (err) {
      toast(err.message || "Could not save the payment.", "error");
    } finally { setPaySaving(false); }
  };

  const handleDeletePayment = async (row) => {
    if (!window.confirm(`Delete this payment entry of ₹${Number(row.amount).toLocaleString("en-IN")}?`)) return;
    try {
      await deletePayment(row.id);
      setPayments((prev) => prev.filter((x) => x.id !== row.id));
      toast("Payment entry deleted.");
    } catch { toast("Could not delete.", "error"); }
  };

  const handlePrint = useReactToPrint({
    contentRef: quoteRef,
    documentTitle: (() => {
      if (!quote) return "Quote";
      const company = settings?.companyName || "Quotarc";
      const num = quote.quote_number || `#${quote.id}`;
      return `${company}_${num}_${quote.customer_name}`;
    })(),
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !quote) {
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
    <div className="max-w-7xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">Quote Details</h2>
          <p className="text-slate-400 mt-1">View complete quotation information.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => navigate(`/quotes/${quote.id}/edit`)}
            className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg text-sm"
          >
            Edit Quote
          </button>
          <button
            onClick={handlePrint}
            className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg text-sm"
          >
            Download PDF
          </button>
          <a
            href={whatsappUrl(
              quote.customer_phone,
              quoteSummary(quote, settings?.companyName)
            )}
            target="_blank"
            rel="noreferrer"
            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm"
          >
            Send on WhatsApp
          </a>
          <button
            onClick={async () => {
              const ok = await copyText(
                quoteSummary(quote, settings?.companyName)
              );
              setCopied(ok);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm"
          >
            {copied ? "Copied ✓" : "Copy summary"}
          </button>
          <button
            onClick={() => navigate("/quotes")}
            className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm"
          >
            ← Back
          </button>
        </div>
      </div>


      {/* Redesign R1b: A4 preview left, sticky actions right (spec 3.5) */}
      <div className="preview-grid mb-6">
        <div className="overflow-x-auto">
          <QuotePreview settings={settings} quoteId={quote.id}
            quoteNumber={quote.quote_number} createdAt={quote.created_at}
            customerName={quote.customer_name} customerEmail={quote.customer_email}
            customerPhone={quote.customer_phone} items={quote.items || []}
            subtotal={Number(quote.subtotal)} gst={Number(quote.gst)}
            grandTotal={Number(quote.grand_total)} terms={quote.terms}
            validityDays={quote.validity_days} payments={payments}
            showBranding={!planInfo?.isPro}
              isPro={!!planInfo?.isPro} />
        </div>
        <div className="preview-side">
          <div className="preview-card">
            <h3>Next Steps</h3>
            <p className="muted">Download the PDF and send it to your customer on WhatsApp.</p>
            <button onClick={handlePrint} className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 rounded-lg text-sm font-semibold">Download PDF</button>
            <a href={whatsappUrl(quote.customer_phone, quoteSummary(quote, settings?.companyName))} target="_blank" rel="noreferrer" className="mt-2 block text-center bg-green-600 hover:bg-green-700 px-4 py-2.5 rounded-lg text-sm font-semibold">Send on WhatsApp</a>
          </div>
          <div className="preview-card">
            <h3>Quote Summary</h3>
            <p className="muted">Status: <strong>{quote.status}</strong></p>
            <p className="muted">Items: {(quote.items || []).length}</p>
            <p className="muted">Total: <strong>₹{Number(quote.grand_total).toLocaleString("en-IN")}</strong></p>
            <p className="muted">Balance: ₹{balance.toLocaleString("en-IN")}</p>
            <p className="muted">Client: {quote.customer_name}</p>
          </div>
          <div className="preview-card">
            <h3>Quick Actions</h3>
            <button onClick={() => navigate(`/quotes/${quote.id}/edit`)} className="block text-sm font-medium text-emerald-600 hover:underline">Edit Quote</button>
            <button onClick={() => navigate("/quotes")} className="mt-2 block text-sm font-medium text-emerald-600 hover:underline">All quotations</button>
          </div>
        </div>
      </div>
      {/* Quote Info */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-slate-400 text-sm">Quote Number</p>
            <p className="font-medium">{quote.quote_number}</p>
          </div>
          <div>
            <p className="text-slate-400 text-sm">Created On</p>
            <p className="font-medium">
              {new Date(quote.created_at).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Customer Information */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
        <h3 className="text-xl font-semibold mb-5">Customer Information</h3>
        <div className="space-y-3">
          <p><strong>Name:</strong> {quote.customer_name}</p>
          <p><strong>Email:</strong> {quote.customer_email}</p>
          <p><strong>Phone:</strong> {quote.customer_phone}</p>
        </div>
      </div>

      {/* Quote Items */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mt-6">
        <h3 className="text-xl font-semibold mb-6">Quote Items</h3>

        {!quote.items || quote.items.length === 0 ? (
          <p className="text-slate-400">No items found.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px]">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-4 pr-4">Item</th>
                    <th className="text-left py-4 pr-4">Qty</th>
                    <th className="text-left py-4 pr-4">Price</th>
                    <th className="text-right py-4">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {quote.items.map((item, index) => (
                    <tr key={index} className="border-b border-slate-800">
                      <td className="py-4 pr-4">{item.itemName}</td>
                      <td className="py-4 pr-4 whitespace-nowrap">{item.quantity}</td>
                      <td className="py-4 pr-4 whitespace-nowrap">{formatINR(item.price)}</td>
                      <td className="py-4 font-medium text-right whitespace-nowrap">{formatINR(item.quantity * item.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 border-t border-slate-700 pt-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatINR(quote.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    GST (
                    {Number(quote.subtotal) > 0
                      ? Math.round((Number(quote.gst) / Number(quote.subtotal)) * 100)
                      : 0}
                    %)
                  </span>
                  <span>{formatINR(quote.gst)}</span>
                </div>
                <div className="border-t border-slate-700 pt-4 flex justify-between text-3xl font-bold">
                  <span>Total</span>
                  <span className="text-green-400">{formatINR(quote.grand_total)}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Payment tracking: advance + balance */}
      <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 mt-6">
        <h3 className="text-xl font-semibold mb-1">Payment Tracking</h3>
        <p className="text-slate-400 text-sm mb-5">
          Advance or balance — record every payment here and the balance updates automatically.
        </p>
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6 text-center">
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 sm:p-4 min-w-0">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-400">Quotation total</p>
            <p className="mt-1 font-bold text-sm sm:text-base whitespace-nowrap">{formatINR(quote.grand_total)}</p>
          </div>
          <div className="rounded-xl bg-emerald-950 border border-emerald-900 p-3 sm:p-4 min-w-0">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-emerald-300">Paid so far</p>
            <p className="mt-1 font-bold text-sm sm:text-base whitespace-nowrap text-emerald-300">{formatINR(totalPaid)}</p>
          </div>
          <div className={`rounded-xl border p-3 sm:p-4 min-w-0 ${balance > 0 ? "bg-amber-950 border-amber-900" : "bg-emerald-950 border-emerald-900"}`}>
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-300">Balance due</p>
            <p className={`mt-1 font-bold text-sm sm:text-base whitespace-nowrap ${balance > 0 ? "text-amber-300" : "text-emerald-300"}`}>
              {balance > 0 ? `₹${balance.toLocaleString("en-IN")}` : "₹0 ✓"}
            </p>
          </div>
        </div>

        {payments.length > 0 && (
          <div className="mb-6 space-y-2">
            {payments.map((row) => (
              <div key={row.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-950 border border-slate-800 px-4 py-3 text-sm">
                <span>
                  {new Date(row.paid_on).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  {" · "}{row.method}{row.note ? ` · ${row.note}` : ""}
                </span>
                <span className="flex items-center gap-3">
                  <strong className="text-emerald-300">₹{Number(row.amount).toLocaleString("en-IN")}</strong>
                  <button onClick={() => handleDeletePayment(row)} className="text-red-400 hover:text-red-300 text-xs">Delete</button>
                </span>
              </div>
            ))}
          </div>
        )}

        {balance > 0 ? (
          <form onSubmit={handleAddPayment} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input type="number" min="1" max={balance} step="0.01" required value={payAmount}
              onChange={(e) => setPayAmount(e.target.value)} placeholder={`Amount (max ₹${balance.toLocaleString("en-IN")})`}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500" />
            <input type="date" required value={payDate} onChange={(e) => setPayDate(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500" />
            <select value={payMethod} onChange={(e) => setPayMethod(e.target.value)}
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500">
              {["UPI", "Cash", "Bank Transfer", "Cheque", "Card", "Other"].map((m) => <option key={m}>{m}</option>)}
            </select>
            <input type="text" maxLength={200} value={payNote} onChange={(e) => setPayNote(e.target.value)}
              placeholder="Note (for example: Advance)"
              className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-emerald-500" />
            <button type="submit" disabled={paySaving}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 px-4 py-2.5 rounded-lg text-sm font-semibold">
              {paySaving ? "Saving…" : "+ Add payment"}
            </button>
          </form>
        ) : (
          <p className="rounded-lg bg-emerald-950 border border-emerald-900 px-4 py-3 text-sm font-medium text-emerald-200">
            ✓ Paid in full. Use Download PDF to send the PDF with the payment receipt.
          </p>
        )}
      </div>

      {/* Hidden Printable Version */}
      <div className="print-source" aria-hidden="true">
        <div ref={quoteRef}>
          <QuotePreview
            settings={settings}
            quoteId={quote.id}
            quoteNumber={quote.quote_number}
            createdAt={quote.created_at}
            customerName={quote.customer_name}
            customerEmail={quote.customer_email}
            customerPhone={quote.customer_phone}
            items={quote.items || []}
            subtotal={Number(quote.subtotal)}
            gst={Number(quote.gst)}
            grandTotal={Number(quote.grand_total)}
            terms={quote.terms}
            validityDays={quote.validity_days}
            payments={payments}
            showBranding={!planInfo?.isPro}
              isPro={!!planInfo?.isPro}
          />
        </div>
      </div>
    </div>
  );
}
