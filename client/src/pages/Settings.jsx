import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchSettings, saveSettings, fetchPlan } from "../lib/db";
import { QUOTATION_TEMPLATES, BRAND_COLORS } from "../lib/quotationTemplates";
import { normalizeSettings } from "../lib/normalizeSettings";
import { DEFAULT_TERMS } from "../lib/terms";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const GST_REGEX   = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}Z[A-Z0-9]{1}$/;
const GST_RATE_OPTIONS = [0, 5, 12, 18, 28];
// Format hints only — unusual but valid values are never hard-blocked.
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const UPI_REGEX = /^[\w.\-]{2,}@[a-zA-Z]{2,}$/;

export default function Settings() {
  const { user } = useAuth();

  const [companyName, setCompanyName] = useState("");
  const [companyEmail, setCompanyEmail] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [gstRate, setGstRate] = useState(18);
  const [address, setAddress] = useState("");
  const [logoBase64, setLogoBase64] = useState("");
  const [terms, setTerms] = useState("");
  const [validityDays, setValidityDays] = useState(15);
  const [bankAccountHolder, setBankAccountHolder] = useState("");
  const [bankName, setBankName] = useState("");
  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [bankIfsc, setBankIfsc] = useState("");
  const [bankBranch, setBankBranch] = useState("");
  const [upiId, setUpiId] = useState("");
  const [panNumber, setPanNumber] = useState("");
  const [showBankDetails, setShowBankDetails] = useState(true);
  const [showSignature, setShowSignature] = useState(false);
  const [signatureBase64, setSignatureBase64] = useState("");
  const [quotationTemplate, setQuotationTemplate] = useState("classic");
  const [brandColor, setBrandColor] = useState("emerald");
  const [isPro, setIsPro] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");

  const fileInputRef = useRef(null);
  const signatureInputRef = useRef(null);

  useEffect(() => {
    async function load() {
      try {
        const [raw, plan] = await Promise.all([
          fetchSettings(user.id),
          fetchPlan(user.id).catch(() => null),
        ]);
        setIsPro(!!plan?.isPro);
        if (raw) {
          const s = normalizeSettings(raw);
          setCompanyName(s.companyName);
          setCompanyEmail(s.companyEmail);
          setCompanyPhone(s.companyPhone);
          setGstNumber(s.gstNumber);
          setGstRate(s.gstRate);
          setAddress(s.address);
          setLogoBase64(s.logoBase64);
          setTerms(s.terms || "");
          setValidityDays(s.validityDays || 15);
          setBankAccountHolder(s.bankAccountHolder || "");
          setBankName(s.bankName || "");
          setBankAccountNumber(s.bankAccountNumber || "");
          setBankIfsc(s.bankIfsc || "");
          setBankBranch(s.bankBranch || "");
          setUpiId(s.upiId || "");
          setPanNumber(s.panNumber || "");
          setShowBankDetails(s.showBankDetails !== false);
          setShowSignature(s.showSignature === true);
          setSignatureBase64(s.signatureBase64 || "");
          setQuotationTemplate(s.quotationTemplate || "classic");
          setBrandColor(s.brandColor || "emerald");
          cacheToLocalStorage(s);
        }
      } catch (err) {
        console.error("Failed to load settings:", err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [user.id]);

  const cacheToLocalStorage = (s) => {
    localStorage.setItem("businessSettings", JSON.stringify(s));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => setLogoBase64(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      alert("Please upload a PNG, JPG or WebP image of your signature.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setSignatureBase64(ev.target.result);
      setShowSignature(true);
    };
    reader.readAsDataURL(file);
  };

  const removeSignature = () => {
    setSignatureBase64("");
    if (signatureInputRef.current) signatureInputRef.current.value = "";
  };

  const removeLogo = () => {
    setLogoBase64("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validate = () => {
    const errors = {};
    if (companyEmail.trim() && !EMAIL_REGEX.test(companyEmail.trim()))
      errors.companyEmail = "Enter a valid email address.";
    if (companyPhone.trim() && !PHONE_REGEX.test(companyPhone.trim()))
      errors.companyPhone = "Enter a valid 10-digit Indian mobile number.";
    if (gstNumber.trim() && !GST_REGEX.test(gstNumber.trim().toUpperCase()))
      errors.gstNumber = "Enter a valid 15-character GSTIN (e.g. 22AAAAA0000A1Z5).";
    if (!(Number(validityDays) >= 1 && Number(validityDays) <= 365))
      errors.validityDays = "Validity must be between 1 and 365 days.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSaving(true);
    setSaveError("");

    const settings = {
      companyName,
      companyEmail,
      companyPhone,
      gstNumber: gstNumber.trim().toUpperCase(),
      gstRate: Number(gstRate),
      address,
      logoBase64,
      terms,
      validityDays: Number(validityDays) || 15,
      bankAccountHolder: bankAccountHolder.trim(),
      bankName: bankName.trim(),
      bankAccountNumber: bankAccountNumber.trim(),
      bankIfsc: bankIfsc.trim().toUpperCase(),
      bankBranch: bankBranch.trim(),
      upiId: upiId.trim(),
      panNumber: panNumber.trim().toUpperCase(),
      showBankDetails,
      showSignature,
      signatureBase64,
      quotationTemplate,
      brandColor,
    };

    try {
      const result = await saveSettings(user.id, settings);
      cacheToLocalStorage(settings);
      if (result?.warning) {
        setSaveError(result.warning);
      } else {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (err) {
      setSaveError(`Failed to save settings. ${err?.code ? `(${err.code}) ` : ""}${err?.message || "Please try again."}`);
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors";
  const inputErrorClass =
    "w-full bg-slate-950 border border-red-500 rounded-lg px-4 py-3 focus:outline-none focus:border-red-400 transition-colors";

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">Business Settings</h2>
        <p className="text-slate-400 mt-2">
          Your company details appear on every generated PDF.
        </p>
      </div>

      <div className="space-y-6">

        {/* Logo */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Company Logo</h3>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-xl border border-slate-700 bg-slate-950 flex items-center justify-center shrink-0 overflow-hidden">
              {logoBase64 ? (
                <img src={logoBase64} alt="Company logo" className="w-full h-full object-contain" />
              ) : (
                <span className="text-slate-600 text-xs text-center px-2">No logo</span>
              )}
            </div>
            <div className="space-y-2">
              <input ref={fileInputRef} type="file" accept="image/*"
                onChange={handleLogoUpload} className="hidden" id="logo-upload" />
              <label htmlFor="logo-upload"
                className="inline-block bg-emerald-600 hover:bg-emerald-700 transition-colors px-4 py-2 rounded-lg text-sm font-medium cursor-pointer">
                {logoBase64 ? "Change Logo" : "Upload Logo"}
              </label>
              {logoBase64 && (
                <button onClick={removeLogo}
                  className="block text-red-400 hover:text-red-300 text-sm transition-colors">
                  Remove logo
                </button>
              )}
              <p className="text-slate-500 text-xs">PNG, JPG or SVG — max 2 MB</p>
            </div>
          </div>
        </div>

        {/* Company Details */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-4">Company Details</h3>
          <div className="space-y-4">

            <div>
              <label className="block text-slate-400 text-sm mb-1">Company Name</label>
              <input type="text" placeholder="Acme Pvt. Ltd." value={companyName}
                onChange={(e) => setCompanyName(e.target.value)} className={inputClass} />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">Email</label>
                <input type="email" placeholder="hello@acme.com" value={companyEmail}
                  onChange={(e) => {
                    setCompanyEmail(e.target.value);
                    if (fieldErrors.companyEmail)
                      setFieldErrors((p) => ({ ...p, companyEmail: "" }));
                  }}
                  className={fieldErrors.companyEmail ? inputErrorClass : inputClass} />
                {fieldErrors.companyEmail && (
                  <p className="text-red-400 text-xs mt-1">{fieldErrors.companyEmail}</p>
                )}
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">Phone</label>
                <input type="tel" placeholder="9876543210" maxLength={10} value={companyPhone}
                  onChange={(e) => {
                    setCompanyPhone(e.target.value.replace(/\D/g, ""));
                    if (fieldErrors.companyPhone)
                      setFieldErrors((p) => ({ ...p, companyPhone: "" }));
                  }}
                  className={fieldErrors.companyPhone ? inputErrorClass : inputClass} />
                {fieldErrors.companyPhone && (
                  <p className="text-red-400 text-xs mt-1">{fieldErrors.companyPhone}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">
                  GST Number <span className="text-slate-600">(15 characters)</span>
                </label>
                <input type="text" placeholder="22AAAAA0000A1Z5" maxLength={15}
                  value={gstNumber}
                  onChange={(e) => {
                    setGstNumber(e.target.value.toUpperCase());
                    if (fieldErrors.gstNumber)
                      setFieldErrors((p) => ({ ...p, gstNumber: "" }));
                  }}
                  className={fieldErrors.gstNumber ? inputErrorClass : inputClass} />
                {fieldErrors.gstNumber && (
                  <p className="text-red-400 text-xs mt-1">{fieldErrors.gstNumber}</p>
                )}
              </div>

              <div>
                <label className="block text-slate-400 text-sm mb-1">
                  GST Rate
                  <span className="text-slate-600 ml-1">(applied to all quotes)</span>
                </label>
                <select
                  value={gstRate}
                  onChange={(e) => setGstRate(Number(e.target.value))}
                  className={inputClass}
                >
                  {GST_RATE_OPTIONS.map((rate) => (
                    <option key={rate} value={rate}>
                      {rate}% {rate === 0 ? "(Exempt / Nil)" : rate === 5 ? "(Essential goods)" : rate === 12 ? "(Standard goods)" : rate === 18 ? "(Standard services)" : "(Luxury goods)"}
                    </option>
                  ))}
                </select>
                <p className="text-slate-600 text-xs mt-1">
                  Currently: {gstRate}% GST on all new quotes
                </p>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 text-sm mb-1">Business Address</label>
              <textarea placeholder="123 MG Road, Pune, Maharashtra 411001"
                value={address} onChange={(e) => setAddress(e.target.value)}
                rows={3} className={inputClass + " resize-none"} />
            </div>
          </div>
        </div>


        {/* Quotation Template + Brand Colour */}
        <div className="surface-card bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-1">Quotation Template</h3>
          <p className="text-slate-500 text-sm mb-4">
            Choose once — every quotation PDF uses this design.
            {!isPro && " Classic in emerald is free; Boxed, Minimal and brand colours are part of Pro."}
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {QUOTATION_TEMPLATES.map((tpl) => {
              const locked = !isPro && tpl.key !== "classic";
              const selected = quotationTemplate === tpl.key;
              const swatch = BRAND_COLORS.find((c) => c.key === brandColor) || BRAND_COLORS[0];
              return (
                <button
                  key={tpl.key}
                  type="button"
                  onClick={() => { if (!locked) setQuotationTemplate(tpl.key); }}
                  className={`text-left rounded-xl border p-3 transition-colors ${
                    selected ? "border-emerald-500" : "border-slate-700 hover:border-slate-500"
                  } ${locked ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`}
                  aria-pressed={selected}
                >
                  {/* Mini design preview (pure CSS, no images) */}
                  <div className={`bg-white rounded-md p-2 h-24 ${tpl.key === "boxed" ? "border-2" : "border border-slate-200"}`}
                    style={tpl.key === "boxed" ? { borderColor: swatch.hex } : undefined}>
                    <div className="h-2 w-3/5 rounded" style={{ backgroundColor: swatch.hex }} />
                    <div className="mt-1.5 h-1.5 w-2/5 rounded bg-slate-300" />
                    {tpl.key === "boxed" ? (
                      <>
                        <div className="mt-2 h-2.5 rounded-sm" style={{ backgroundColor: swatch.hex }} />
                        <div className="mt-1.5 space-y-1">
                          <div className="h-1.5 rounded bg-slate-200" />
                          <div className="h-1.5 rounded bg-slate-200" />
                        </div>
                        <div className="mt-1.5 h-2.5 rounded-sm" style={{ backgroundColor: swatch.hex }} />
                      </>
                    ) : tpl.key === "minimal" ? (
                      <div className="mt-3 space-y-2">
                        <div className="h-px bg-slate-300" />
                        <div className="h-1.5 w-4/5 rounded bg-slate-200" />
                        <div className="h-1.5 w-3/5 rounded bg-slate-200" />
                      </div>
                    ) : (
                      <>
                        <div className="mt-2 h-2.5 rounded-sm" style={{ backgroundColor: swatch.soft }} />
                        <div className="mt-1.5 space-y-1">
                          <div className="h-1.5 rounded bg-slate-200" />
                          <div className="h-1.5 rounded bg-slate-200" />
                        </div>
                      </>
                    )}
                  </div>
                  <p className="mt-2 font-medium text-sm flex items-center gap-2">
                    {tpl.label}
                    {locked && (
                      <span className="text-[11px] font-bold uppercase tracking-wide bg-amber-500/15 text-amber-500 border border-amber-500/40 rounded-full px-2 py-0.5">Pro</span>
                    )}
                    {selected && !locked && <span className="text-emerald-500 text-xs">Selected</span>}
                  </p>
                  <p className="text-slate-500 text-xs mt-0.5">{tpl.hint}</p>
                </button>
              );
            })}
          </div>

          <p className="text-slate-400 text-sm mt-5 mb-2">Brand colour</p>
          <div className="flex flex-wrap gap-3">
            {BRAND_COLORS.map((c) => {
              const locked = !isPro && c.key !== "emerald";
              const selected = brandColor === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => { if (!locked) setBrandColor(c.key); }}
                  className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition-colors ${
                    selected ? "border-emerald-500" : "border-slate-700 hover:border-slate-500"
                  } ${locked ? "opacity-70 cursor-not-allowed" : "cursor-pointer"}`}
                  aria-pressed={selected}
                >
                  <span className="h-5 w-5 rounded-full border border-white/20" style={{ backgroundColor: c.hex }} />
                  {c.label}
                  {locked && (
                    <span className="text-[11px] font-bold uppercase tracking-wide bg-amber-500/15 text-amber-500 border border-amber-500/40 rounded-full px-2 py-0.5">Pro</span>
                  )}
                </button>
              );
            })}
          </div>
          {!isPro && (
            <p className="text-slate-500 text-sm mt-4">
              Want Boxed, Minimal or your own brand colour?{" "}
              <a
                href={`https://wa.me/918600540393?text=${encodeURIComponent("Hello, I want to activate the Quotarc Pro founding offer (₹1,999/year) for quotation templates and brand colour. My registered email is: ")}`}
                target="_blank" rel="noreferrer"
                className="text-emerald-500 font-medium underline underline-offset-2"
              >
                Activate Pro on WhatsApp
              </a>{" "}
              or see <a href="/pricing" className="text-emerald-500 font-medium underline underline-offset-2">pricing</a>.
            </p>
          )}
        </div>

        {/* Payment Details */}
        <div className="surface-card bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-1">Payment Details</h3>
          <p className="text-slate-500 text-sm mb-4">
            Fill once — these appear on every quotation so your customer knows where to pay. Leave a field blank and it simply will not show.
          </p>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">Account Holder Name</label>
                <input type="text" placeholder="e.g. Sharma Interiors" maxLength={120} value={bankAccountHolder}
                  onChange={(e) => setBankAccountHolder(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">Bank Name</label>
                <input type="text" placeholder="e.g. State Bank of India" maxLength={120} value={bankName}
                  onChange={(e) => setBankName(e.target.value)} className={inputClass} />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">Account Number</label>
                <input type="text" inputMode="numeric" placeholder="Bank account number" maxLength={34} value={bankAccountNumber}
                  onChange={(e) => setBankAccountNumber(e.target.value.replace(/[^0-9 ]/g, ""))} className={inputClass} />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">IFSC Code</label>
                <input type="text" placeholder="e.g. SBIN0123456" maxLength={11} value={bankIfsc}
                  onChange={(e) => setBankIfsc(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} className={inputClass} />
                {bankIfsc.trim() && !IFSC_REGEX.test(bankIfsc.trim().toUpperCase()) && (
                  <p className="text-amber-500 text-xs mt-1">This does not look like a standard 11-character IFSC. You can still save it — please double-check.</p>
                )}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">Branch <span className="text-slate-600">(optional)</span></label>
                <input type="text" placeholder="e.g. Baner, Pune" maxLength={120} value={bankBranch}
                  onChange={(e) => setBankBranch(e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">UPI ID</label>
                <input type="text" placeholder="e.g. yourname@okhdfcbank" maxLength={80} value={upiId}
                  onChange={(e) => setUpiId(e.target.value.trim())} className={inputClass} />
                {upiId.trim() && !UPI_REGEX.test(upiId.trim()) && (
                  <p className="text-amber-500 text-xs mt-1">This does not look like a standard UPI ID (name@bank). You can still save it — please double-check.</p>
                )}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">PAN Number</label>
                <input type="text" placeholder="e.g. ABCDE1234F" maxLength={10} value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} className={inputClass} />
                {panNumber.trim() && !PAN_REGEX.test(panNumber.trim().toUpperCase()) && (
                  <p className="text-amber-500 text-xs mt-1">This does not look like a standard 10-character PAN. You can still save it — please double-check.</p>
                )}
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={showBankDetails}
                onChange={(e) => setShowBankDetails(e.target.checked)}
                className="h-5 w-5 accent-emerald-600" />
              <span className="text-sm">Show bank details on quotation</span>
            </label>
            <div>
              <label className="block text-slate-400 text-sm mb-1">Signature Image <span className="text-slate-600">(optional — photo/scan of your signature, PNG/JPG/WebP, max 2 MB)</span></label>
              <div className="flex items-center gap-4">
                <div className="h-16 w-40 rounded-lg border border-slate-700 bg-white flex items-center justify-center shrink-0 overflow-hidden">
                  {signatureBase64 ? (
                    <img src={signatureBase64} alt="Signature preview" className="max-h-full max-w-full object-contain" />
                  ) : (
                    <span className="text-slate-500 text-xs text-center px-2">No signature image — blank space to sign by hand</span>
                  )}
                </div>
                <div className="space-y-2">
                  <input ref={signatureInputRef} type="file" accept="image/png,image/jpeg,image/webp"
                    onChange={handleSignatureUpload} className="hidden" id="signature-upload" />
                  <label htmlFor="signature-upload"
                    className="inline-block bg-emerald-600 hover:bg-emerald-700 transition-colors px-4 py-2 rounded-lg text-sm font-medium cursor-pointer">
                    {signatureBase64 ? "Change Signature" : "Upload Signature"}
                  </label>
                  {signatureBase64 && (
                    <button onClick={removeSignature}
                      className="block text-red-400 hover:text-red-300 text-sm transition-colors">
                      Remove signature
                    </button>
                  )}
                </div>
              </div>
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={showSignature}
                onChange={(e) => setShowSignature(e.target.checked)}
                className="h-5 w-5 accent-emerald-600" />
              <span className="text-sm">Show signature block <span className="text-slate-500">(Customer Signature + Authorised Signatory)</span></span>
            </label>
          </div>
        </div>

        {/* Default Terms */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-lg font-semibold mb-1">Quotation Terms &amp; Validity</h3>
          <p className="text-slate-500 text-sm mb-4">
            These terms will appear at the bottom of every quotation PDF automatically. Leave this blank to use the Quotarc default terms. You can also set different terms for a single quotation on the Create/Edit page.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 text-sm mb-1">Default Terms &amp; Conditions <span className="text-slate-600">(including payment terms)</span></label>
              <textarea placeholder={DEFAULT_TERMS} value={terms}
                onChange={(e) => setTerms(e.target.value)} rows={6}
                className={inputClass + " resize-y"} />
            </div>
            <div className="max-w-xs">
              <label className="block text-slate-400 text-sm mb-1">Quotation validity (days)</label>
              <input type="number" min="1" max="365" value={validityDays}
                onChange={(e) => setValidityDays(e.target.value)}
                className={fieldErrors.validityDays ? inputErrorClass : inputClass} />
              {fieldErrors.validityDays && <p className="text-red-400 text-xs mt-1">{fieldErrors.validityDays}</p>}
              <p className="text-slate-600 text-xs mt-1">The "Valid till" date on the PDF is created automatically.</p>
            </div>
          </div>
        </div>

        {/* Live Preview */}
        {companyName && (
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <h3 className="text-lg font-semibold mb-4">PDF Header Preview</h3>
            <div className="bg-slate-950 rounded-lg p-5 border border-slate-700">
              <div className="flex items-start gap-4">
                {logoBase64 && (
                  <img src={logoBase64} alt="logo preview"
                    className="w-14 h-14 object-contain rounded shrink-0" />
                )}
                <div>
                  <p className="text-2xl font-bold">{companyName}</p>
                  <div className="mt-1 space-y-0.5 text-slate-400 text-sm">
                    {companyEmail && <p>{companyEmail}</p>}
                    {companyPhone && <p>{companyPhone}</p>}
                    {gstNumber && <p>GSTIN: {gstNumber}</p>}
                    {address && <p>{address}</p>}
                  </div>
                  <p className="text-slate-500 text-xs mt-2">
                    Tax rate: {gstRate}% GST
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Save */}
        <div className="flex items-center gap-4">
          <button onClick={handleSave} disabled={saving}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 disabled:cursor-not-allowed transition-colors px-6 py-3 rounded-lg font-medium">
            {saving ? "Saving…" : "Save Settings"}
          </button>
          {saved && <span className="text-green-400 text-sm font-medium">✓ Settings saved</span>}
          {saveError && <span className="text-red-400 text-sm">{saveError}</span>}
        </div>

      </div>
    </div>
  );
}
