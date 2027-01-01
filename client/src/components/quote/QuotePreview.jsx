import { resolveTerms, resolveValidityDays, validityDate } from "../../lib/terms";
import { resolveQuotationDesign } from "../../lib/quotationTemplates";

const inr = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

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
  payments,
  showBranding = true,
  isPro = false,
}) {
  const s = settings || {};
  const displayTerms = resolveTerms(terms, s.terms);
  const displayValidityDays = resolveValidityDays(validityDays, s.validityDays);
  const validTill = validityDate(createdAt, displayValidityDays);
  const displayRate = gstRate != null
    ? gstRate
    : subtotal > 0
      ? Math.round((gst / subtotal) * 100)
      : 0;
  const quoteDate = createdAt ? new Date(createdAt) : new Date();
  const paymentRows = [
    ["Account holder", s.bankAccountHolder],
    ["Bank", s.bankName],
    ["Account number", s.bankAccountNumber],
    ["IFSC", s.bankIfsc],
    ["Branch", s.bankBranch],
    ["UPI ID", s.upiId],
    ["PAN", s.panNumber],
  ].filter(([, v]) => String(v || "").trim());
  const showPaymentDetails = s.showBankDetails !== false && paymentRows.length > 0;
  // Free plan always prints Classic/emerald, whatever settings say.
  const { template, brand } = resolveQuotationDesign(s, isPro);
  const boxed = template === "boxed";
  const minimal = template === "minimal";
  const accent = { color: brand.hex };
  const paymentBlock = (
    <>
      {/* Payment details (bank / UPI / PAN from Settings) */}
      {showPaymentDetails && (
        <div
          className={
            boxed
              ? "quote-payment min-w-[240px] flex-1 border-2 p-4"
              : minimal
                ? "quote-payment mt-8 max-w-md"
                : "quote-payment mt-8 max-w-md rounded-lg border border-slate-200 p-4"
          }
          style={boxed ? { borderColor: brand.hex } : undefined}
        >
          <h3 className="text-sm font-bold uppercase tracking-widest" style={accent}>
            {boxed ? "Bank Details" : "Payment Details"}
          </h3>
          <dl className="mt-2 space-y-1 text-sm">
            {paymentRows.map(([label, value]) => (
              <div key={label} className="flex flex-wrap gap-x-2">
                <dt className="font-medium text-slate-500">{label}:</dt>
                <dd className="break-all font-medium text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </>
  );

  return (
    <div
      className={`quote-document quote-${template} mt-6 bg-white text-slate-900 ${
        boxed
          ? "border-2 p-4 shadow-sm sm:p-6"
          : minimal
            ? "rounded-xl border border-slate-100 p-6 shadow-sm sm:p-12"
            : "rounded-xl border border-slate-200 p-6 shadow-sm sm:p-10"
      }`}
      style={boxed ? { borderColor: brand.hex } : undefined}
    >
      {/* Company header + document title */}
      <div
        className={`flex flex-wrap items-start justify-between gap-6 pb-6 ${
          boxed ? "border-b-2" : minimal ? "border-b" : "border-b-2"
        }`}
        style={{ borderColor: brand.hex }}
      >
        <div className="flex min-w-0 items-start gap-4">
          {s.logoBase64 && (
            <img
              src={s.logoBase64}
              alt="Company logo"
              className="h-16 w-16 shrink-0 rounded-lg object-contain"
            />
          )}
          <div className="min-w-0">
            <h1
              className={`break-words text-3xl font-bold tracking-tight ${minimal ? "uppercase" : ""}`}
              style={boxed || minimal ? accent : undefined}
            >
              {s.companyName || "Your Company Name"}
            </h1>
            <div className="mt-2 space-y-0.5 text-sm leading-relaxed text-slate-600">
              {s.address && <p className="whitespace-pre-line">{s.address}</p>}
              {s.companyEmail && <p>{s.companyEmail}</p>}
              {s.companyPhone && <p>{s.companyPhone}</p>}
              {s.gstNumber && <p>GSTIN: {s.gstNumber}</p>}
            </div>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <h2
            className={`text-3xl tracking-tight ${minimal ? "font-light" : "font-extrabold"}`}
            style={minimal ? undefined : accent}
          >
            {minimal ? "Quotation" : "QUOTATION"}
          </h2>
          <p className="mt-1 font-medium text-slate-600">
            {quoteNumber || `#${quoteId}`}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Date:{" "}
            <span className="font-medium text-slate-800">
              {quoteDate.toLocaleDateString("en-IN")}
            </span>
          </p>
          {validTill && (
            <p className="mt-1 text-sm text-slate-500">
              Valid till:{" "}
              <span className="font-medium text-slate-800">
                {validTill.toLocaleDateString("en-IN")}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* Customer + validity */}
      <div
        className={
          boxed
            ? "mt-6 flex flex-wrap justify-between border-2"
            : "mt-8 flex flex-wrap justify-between gap-6"
        }
        style={boxed ? { borderColor: brand.hex } : undefined}
      >
        <div className={boxed ? "min-w-[220px] flex-1" : undefined}>
          <h3
            className={
              boxed
                ? "px-4 py-2 text-xs font-bold uppercase tracking-widest"
                : "text-xs font-bold uppercase tracking-widest"
            }
            style={boxed ? { backgroundColor: brand.hex, color: "#ffffff" } : accent}
          >
            {boxed ? "Quotation To" : minimal ? "Prepared for" : "Bill To"}
          </h3>
          <div className={boxed ? "px-4 pb-4" : undefined}>
          <p className="mt-2 text-lg font-semibold text-slate-900">{customerName}</p>
          {customerEmail && <p className="mt-0.5 text-sm text-slate-600">{customerEmail}</p>}
          {customerPhone && <p className="mt-0.5 text-sm text-slate-600">{customerPhone}</p>}
          </div>
        </div>
        {validTill && (
          <div className={boxed ? "min-w-[180px] flex-1 border-l-2 text-left" : "text-left sm:text-right"} style={boxed ? { borderColor: brand.hex } : undefined}>
            <h3
              className={
                boxed
                  ? "px-4 py-2 text-xs font-bold uppercase tracking-widest"
                  : "text-xs font-bold uppercase tracking-widest"
              }
              style={boxed ? { backgroundColor: brand.hex, color: "#ffffff" } : accent}
            >
              {boxed ? "Valid Till" : "Valid for"}
            </h3>
            <div className={boxed ? "px-4 pb-4" : undefined}>
            <p className="mt-2 font-semibold text-slate-900">
              {displayValidityDays} days
            </p>
            <p className="mt-0.5 text-sm text-slate-600">
              Till {validTill.toLocaleDateString("en-IN")}
            </p>
            </div>
          </div>
        )}
      </div>

      {/* Items */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr
              className="text-left text-xs uppercase tracking-wider"
              style={
                boxed
                  ? { backgroundColor: brand.hex, color: "#ffffff" }
                  : minimal
                    ? { borderBottom: `1px solid ${brand.border}`, color: "#64748b" }
                    : { backgroundColor: brand.soft, color: brand.dark }
              }
            >
              <th className="px-4 py-3 font-bold">Item</th>
              <th className="px-4 py-3 text-center font-bold">Qty</th>
              <th className="px-4 py-3 text-right font-bold">Rate</th>
              <th className="px-4 py-3 text-right font-bold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {(items || []).map((item, index) => (
              <tr key={index} className="border-b border-slate-200">
                <td className="px-4 py-3.5 font-medium text-slate-900">{item.itemName}</td>
                <td className="px-4 py-3.5 text-center text-slate-700">{item.quantity}</td>
                <td className="px-4 py-3.5 text-right tabular-nums text-slate-700">
                  {inr(item.price)}
                </td>
                <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-slate-900">
                  {inr(Number(item.quantity || 0) * Number(item.price || 0))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals (+ bank details beside them in Boxed) */}
      <div className={boxed ? "mt-6 flex flex-wrap items-start gap-6" : undefined}>
        {boxed && paymentBlock}
      <div className={boxed ? "ml-auto w-full max-w-xs space-y-2.5 text-sm" : "mt-6 ml-auto w-full max-w-xs space-y-2.5 text-sm"}>
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span>
          <span className="tabular-nums">{inr(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>{Number(gst) > 0 ? `GST (${displayRate}%)` : "GST (0% — Exempt)"}</span>
          <span className="tabular-nums">{inr(gst)}</span>
        </div>
        <div className="flex items-baseline justify-between border-t-2 pt-3" style={{ borderColor: minimal ? brand.hex : "#0f172a" }}>
          <span className="text-base font-bold text-slate-900">Grand Total</span>
          <span className="text-2xl font-extrabold tabular-nums" style={accent}>
            {inr(grandTotal)}
          </span>
        </div>
      </div>
      </div>
      {!boxed && paymentBlock}

      {payments && payments.length > 0 && (() => {
        const paid = payments.reduce((sum, x) => sum + Number(x.amount || 0), 0);
        const balance = Math.max(Number(grandTotal || 0) - paid, 0);
        return (
          <div className="mt-8 rounded-lg border p-4" style={{ borderColor: brand.border, backgroundColor: brand.soft }}>
            <h3 className="text-sm font-bold uppercase tracking-widest" style={{ color: brand.dark }}>Payment Receipt</h3>
            <div className="mt-2 space-y-1 text-sm text-slate-700">
              {payments.map((x, i) => (
                <div key={x.id || i} className="flex justify-between">
                  <span>{new Date(x.paid_on).toLocaleDateString("en-IN")} · {x.method}{x.note ? ` · ${x.note}` : ""}</span>
                  <span className="tabular-nums font-medium">{inr(x.amount)}</span>
                </div>
              ))}
              <div className="flex justify-between border-t pt-2 font-semibold text-slate-900" style={{ borderColor: brand.border }}>
                <span>Total paid</span><span className="tabular-nums">{inr(paid)}</span>
              </div>
              <div className="flex justify-between font-bold" style={{ color: brand.dark }}>
                <span>{balance > 0 ? "Balance due" : "Paid in full ✓"}</span>
                <span className="tabular-nums">{inr(balance)}</span>
              </div>
            </div>
          </div>
        );
      })()}

      {aiSummary && (
        <div className="mt-8 rounded-lg border-l-4 p-4" style={{ borderColor: brand.hex, backgroundColor: brand.soft }}>
          <h3 className="text-sm font-bold" style={{ color: brand.dark }}>Quote Summary</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">{aiSummary}</p>
        </div>
      )}

      {/* Terms */}
      <div className="quote-terms mt-10 border-t border-slate-200 pt-6">
        <h3 className="text-sm font-bold uppercase tracking-widest" style={accent}>
          Terms &amp; Conditions
        </h3>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {displayTerms}
        </p>
        {validTill && (
          <p className="mt-3 text-sm text-slate-500">
            This quotation is valid until {validTill.toLocaleDateString("en-IN")} (
            {displayValidityDays} days).
          </p>
        )}
      </div>

      {/* Signature block (opt-in from Settings) */}
      {s.showSignature === true && (
        <div
          className={`quote-signature mt-12 flex flex-wrap items-end justify-between gap-8 text-sm text-slate-600 ${
            boxed ? "border-t-2 pt-6" : ""
          }`}
          style={boxed ? { borderColor: brand.hex } : undefined}
        >
          <div>
            <div className="h-12" />
            <p className="border-t border-slate-300 pt-2">Customer Signature</p>
          </div>
          <div className="text-right">
            {s.signatureBase64 ? (
              <img
                src={s.signatureBase64}
                alt="Signature"
                className="ml-auto h-12 max-w-[180px] object-contain"
              />
            ) : (
              <div className="h-12" />
            )}
            <p className="border-t border-slate-300 pt-2">
              Authorised Signatory
              {s.companyName && (
                <span className="block font-semibold text-slate-800">
                  For {s.companyName}
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-5 text-sm text-slate-500">
        <p>Thank you for your business.</p>
        {showBranding && (
          <p>
            Generated with <span className="font-semibold" style={accent}>Quotarc</span>
          </p>
        )}
      </div>
    </div>
  );
}
