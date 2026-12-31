import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const WHATSAPP_PRO = `https://wa.me/918600540393?text=${encodeURIComponent(
  "Namaste, mujhe Quotarc Pro founding offer (₹1,999/saal) activate karna hai. Mera registered email: "
)}`;
const CONTACT_EMAIL = "rezynetech@gmail.com";

const FREE = [
  "Har mahine 5 quotations",
  "GST calculation — ya bina GST bhi",
  "PDF download + WhatsApp share",
  "Apna company logo aur branding",
  "Default terms aur validity",
  "Ek payment entry per quotation (advance)",
  "Chhota \u201cGenerated with Quotarc\u201d footer",
];

const PRO = [
  "Unlimited quotations",
  "Footer nahi — poora apna-brand PDF",
  "Poora payment hisaab + PDF receipt",
  "Custom terms aur validity",
  "Customer history aur dashboard totals",
  "Priority WhatsApp support + setup help",
];

const COMPARISON = [
  ["Quotations", "5 / mahina", "Unlimited"],
  ["GST / bina GST, PDF, WhatsApp, apna logo", "✓", "✓"],
  ["PDF footer", "Generated with Quotarc", "Koi footer nahi"],
  ["Payment hisaab", "1 entry per quotation", "Poora hisaab + receipt"],
  ["Terms aur validity", "Default", "Custom"],
  ["Customer history", "Basic list", "Poori history + totals"],
  ["Support", "Normal", "Priority + setup help"],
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
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-center">Pricing, bina confusion ke</h1>
        <p className="text-slate-600 text-lg text-center mt-5 leading-relaxed">Chhota kaam hai to Free. Roz quotation bhejte hain to Pro.<span className="block mt-1">GST ho ya na ho — dono plan chalenge.</span></p>

        <p className="mt-10 rounded-2xl bg-emerald-700 px-5 py-4 text-center font-semibold text-white">
          Founding offer: pehle 20 customers ke liye Pro sirf ₹1,999/saal
          <span className="block text-sm font-normal text-emerald-100">Regular price ₹2,999/saal — founding price pehle saal ke liye.</span>
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8 items-start">
          <PlanCard
            name="Free"
            price="₹0"
            period="/ mahina"
            features={FREE}
            cta={
              <Link
                to="/register"
                className="block text-center bg-white hover:bg-slate-50 ring-1 ring-slate-300 px-6 py-3.5 rounded-xl font-semibold"
              >
                Free shuru kijiye
              </Link>
            }
          />
          <PlanCard
            name="Pro"
            price="₹1,999"
            period="/ saal (founding)"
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
                  WhatsApp par Pro activate kijiye
                </a>
                <p className="text-sm text-slate-700 bg-emerald-50 ring-1 ring-emerald-100 rounded-xl p-5 leading-relaxed">
                  UPI payment ke baad WhatsApp par apna registered email
                  bhej dein — hum aapka account turant Pro kar denge.
                  <br />
                  <span className="text-slate-600">
                    Founding offer pehle 20 customers ke liye ₹1,999/saal.
                    Regular ₹2,999/saal ya ₹399/mahina. Email:{" "}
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
          Koi hidden charge nahi. Kabhi bhi band kar sakte hain — aapka data
          aapka hi rehta hai.
        </p>
      </section>
    </PublicLayout>
  );
}
