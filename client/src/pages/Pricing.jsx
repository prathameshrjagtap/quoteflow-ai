import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const WHATSAPP_PRO = `https://wa.me/918600540393?text=${encodeURIComponent(
  "Namaste, mujhe QuoteFlow Pro activate karna hai. Mera registered email: "
)}`;
const CONTACT_EMAIL = "rezynetech@gmail.com";

const FREE = [
  "Har mahine 5 quotations",
  "GST calculation — ya bina GST bhi",
  "PDF download",
  "Customer list",
  "Payment status tracking",
];

const PRO = [
  "Unlimited quotations",
  "Unlimited customers",
  "Payment status tracking",
  "WhatsApp par quotation share",
  "Company logo aur branding",
  "Priority support",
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

        <div className="grid md:grid-cols-2 gap-6 mt-14 items-start">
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
            price="₹399"
            period="/ mahina"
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
                    Saal bhar ka plan: ₹2,999/saal (2 mahine free ke
                    barabar). Email:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("QuoteFlow Pro activation")}`}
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

        <p className="text-slate-500 text-sm text-center mt-10">
          Koi hidden charge nahi. Kabhi bhi band kar sakte hain — aapka data
          aapka hi rehta hai.
        </p>
      </section>
    </PublicLayout>
  );
}
