import { resolveTerms, resolveValidityDays, validityDate } from "../../lib/terms";

export default function QuotePreview({
  settings,
  quoteId,
  quoteNumber,
  createdAt,
  customerName,
  customerEmail,
  customerPhone,
  items,
  subtotal,
  gst,
  grandTotal,
  gstRate,
  terms,
  validityDays,
  aiSummary,
}) {
  const s = settings || {};
  const displayTerms = resolveTerms(terms, s.terms);
  const displayValidityDays = resolveValidityDays(validityDays, s.validityDays);
  const validTill = validityDate(createdAt, displayValidityDays);
  // gstRate may come as a prop (for new quotes) or be derived from stored gst/subtotal
  const displayRate = gstRate != null
    ? gstRate
    : subtotal > 0
      ? Math.round((gst / subtotal) * 100)
      : 0;

  return (
    <div className="bg-slate-900 text-white p-8 rounded-xl border border-slate-800 mt-6">

      {/* Company Header */}
      <div className="border-b border-slate-700 pb-6 mb-6">
        <div className="flex items-start gap-4">
          {s.logoBase64 && (
            <img src={s.logoBase64} alt="Company logo"
              className="w-16 h-16 object-contain rounded shrink-0" />
          )}
          <div>
            <h1 className="text-4xl font-bold">
              {s.companyName || "Your Company Name"}
            </h1>
            <div className="mt-2 space-y-0.5 text-slate-300 text-sm">
              {s.companyEmail && <p>{s.companyEmail}</p>}
              {s.companyPhone && <p>{s.companyPhone}</p>}
              {s.gstNumber    && <p>GSTIN: {s.gstNumber}</p>}
              {s.address      && <p>{s.address}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Quote Header */}
      <div className="flex justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">QUOTATION</h2>
          <p className="text-slate-400 mt-2">
            {quoteNumber || `#${quoteId}`}
          </p>
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-sm">Date</p>
          <p>
            {createdAt
              ? new Date(createdAt).toLocaleDateString("en-IN")
              : new Date().toLocaleDateString("en-IN")}
          </p>
          {validTill && (
            <p className="text-slate-400 text-sm mt-2">
              Valid till: <span className="text-white">{validTill.toLocaleDateString("en-IN")}</span>
            </p>
          )}
        </div>
      </div>

      {/* Customer Details */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-3">Bill To</h3>
        <div className="space-y-1">
          <p className="font-medium">{customerName}</p>
          {customerEmail && <p className="text-slate-300">{customerEmail}</p>}
          {customerPhone && <p className="text-slate-300">{customerPhone}</p>}
        </div>
      </div>

      {/* Items Table */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-slate-700">
            <th className="text-left py-3 font-semibold">Item</th>
            <th className="text-left py-3 font-semibold">Qty</th>
            <th className="text-left py-3 font-semibold">Unit Price</th>
            <th className="text-right py-3 font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="border-b border-slate-800">
              <td className="py-3">{item.itemName}</td>
              <td className="py-3">{item.quantity}</td>
              <td className="py-3">₹{Number(item.price).toFixed(2)}</td>
              <td className="py-3 text-right font-medium">
                ₹{(item.quantity * item.price).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="mt-8 ml-auto max-w-xs space-y-3">
        <div className="flex justify-between text-slate-300">
          <span>Subtotal</span>
          <span>₹{Number(subtotal).toFixed(2)}</span>
        </div>
        {Number(gst) > 0 && (
          <div className="flex justify-between text-slate-300">
            <span>GST ({displayRate}%)</span>
            <span>₹{Number(gst).toFixed(2)}</span>
          </div>
        )}
        {Number(gst) === 0 && displayRate === 0 && (
          <div className="flex justify-between text-slate-500 text-sm">
            <span>GST (0% — Exempt)</span>
            <span>₹0.00</span>
          </div>
        )}
        <div className="border-t border-slate-700 pt-3 flex justify-between text-2xl font-bold">
          <span>Grand Total</span>
          <span className="text-green-400">₹{Number(grandTotal).toFixed(2)}</span>
        </div>
      </div>

      {/* AI Summary */}
      {aiSummary && (
        <div className="mt-8 pt-6 border-t border-slate-700">
          <h3 className="text-base font-semibold mb-2">Quote Summary</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{aiSummary}</p>
        </div>
      )}

      {/* Terms & Conditions */}
      <div className="mt-10 pt-6 border-t border-slate-700">
        <h3 className="text-base font-semibold mb-2">Terms &amp; Conditions</h3>
        <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">{displayTerms}</p>
        {validTill && (
          <p className="text-slate-400 text-sm mt-3">
            Ye quotation {validTill.toLocaleDateString("en-IN")} tak valid hai ({displayValidityDays} din).
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-slate-700 mt-10 pt-6 text-center text-slate-400">
        <p>Thank you for your business.</p>
        <p className="mt-1 text-sm">Generated with QuoteFlow</p>
      </div>
    </div>
  );
}
