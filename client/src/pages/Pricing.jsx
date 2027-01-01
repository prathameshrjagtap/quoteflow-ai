import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const WHATSAPP_PRO = `https://wa.me/918600540393?text=${encodeURIComponent(
  "Hello, I want to activate the Quotarc Pro founding offer (₹1,999/year). My registered email is: "
)}`;
const CONTACT_EMAIL = "rezynetech@gmail.com";

const FREE = [
  "5 quotations every month",
  "GST calculation — or no GST at all",
  "PDF download + WhatsApp share",
  "Your company logo and branding",
  "Default terms and validity",
  "One payment entry per quotation (advance)",
  "Classic quotation template",
  "Small \u201cGenerated with Quotarc\u201d footer",
];

const PRO = [
  "Unlimited quotations",
  "No footer — a fully branded PDF",
  "Full payment tracking + PDF receipt",
  "Custom terms and validity",
  "Customer history and dashboard totals",
  "All 3 quotation templates + your brand colour",
  "Priority WhatsApp support + setup help",
];

const COMPARISON = [
  ["Quotations", "5 / month", "Unlimited"],
  ["GST / no GST, PDF, WhatsApp, your logo", "✓", "✓"],
  ["PDF footer", "Generated with Quotarc", "No footer"],
  ["Payment tracking", "1 entry per quotation", "Full tracking + receipt"],
  ["Terms and validity", "Default", "Custom"],
  ["Customer history", "Basic list", "Full history + totals"],
  ["Quotation templates", "Classic", "Classic, Boxed, Minimal + brand colour"],
  ["Support", "Standard", "Priority + setup help"],
];

function PlanCard({ name, price, period, features, cta, highlighted }) {
  return (
    <div
      className={`rounded-3xl p-8 bg-white ${
        highlighted
          ? "ring-2 ring-emerald-700 shadow-[0_24px_50px_-24px_rgba(4,120,87,0.45)]"
          : "ring-1 ring-slate-200"
      }`}
    >
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-4">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-slate-500"> {period}</span>
      </p>
      <ul className="mt-8 space-y-3.5 text-[15px] text-slate-700">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-emerald-700 font-bold">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">{cta}</div>
    </div>
  );
}

export default function Pricing() {
  return (
    <PublicLayout>
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">Simple pricing, no confusion</h1>
        <p className="text-slate-600 text-lg text-center mt-5 leading-relaxed">Free is enough for small work. If you send quotations every day, choose Pro.<span className="block mt-1">With GST or without — both plans work.</span></p>

        <p className="mt-10 rounded-2xl bg-emerald-700 px-5 py-4 text-center font-semibold text-white">
          Founding offer: Pro at just ₹1,999/year for the first 20 customers
          <span className="block text-sm font-normal text-emerald-100">Regular price ₹2,999/year — the founding price is for the first year.</span>
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8 items-start">
          <PlanCard
            name="Free"
            price="₹0"
            period="/ month"
            features={FREE}
            cta={
              <Link
                to="/register"
                className="block text-center bg-white hover:bg-slate-50 ring-1 ring-slate-300 px-6 py-3.5 rounded-xl font-semibold"
              >
                Start free
              </Link>
            }
          />
          <PlanCard
            name="Pro"
            price="₹1,999"
            period="/ year (founding)"
            features={PRO}
            highlighted
            cta={
              <div className="space-y-3">
                <a
                  href={WHATSAPP_PRO}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-center bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3.5 rounded-xl font-semibold"
                >
                  Activate Pro on WhatsApp
                </a>
                <p className="text-sm text-slate-700 bg-emerald-50 ring-1 ring-emerald-100 rounded-xl p-5 leading-relaxed">
                  After your UPI payment, send your registered email on
                  WhatsApp — we will activate Pro on your account right away.
                  <br />
                  <span className="text-slate-600">
                    Founding offer: ₹1,999/year for the first 20 customers.
                    Regular price ₹2,999/year or ₹399/month. Email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Quotarc Pro activation")}`}
                      className="text-emerald-800 font-medium underline underline-offset-2"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </span>
                </p>
              </div>
            }
          />
        </div>

        <div className="mt-14 overflow-x-auto rounded-3xl bg-white ring-1 ring-slate-200">
          <table className="w-full min-w-[560px] text-left text-[15px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-5 py-4 font-bold">Feature</th>
                <th className="px-5 py-4 font-bold">Free</th>
                <th className="px-5 py-4 font-bold text-emerald-800">Pro</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([feature, free, pro]) => (
                <tr key={feature} className="border-b border-slate-100 last:border-0">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{feature}</td>
                  <td className="px-5 py-3.5 text-slate-600">{free}</td>
                  <td className="px-5 py-3.5 font-medium text-slate-800">{pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-slate-500 text-sm text-center mt-10">
          No hidden charges. You can stop any time — your data
          always stays yours.
        </p>
      </section>
    </PublicLayout>
  );
}
