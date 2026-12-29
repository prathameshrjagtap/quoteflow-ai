import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const FREE = [
  "Har mahine 5 quotations",
  "GST calculation",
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
      className={`rounded-xl p-6 border ${
        highlighted
          ? "bg-slate-900 border-emerald-500"
          : "bg-slate-900 border-slate-800"
      }`}
    >
      <h2 className="text-xl font-bold">{name}</h2>
      <p className="mt-4">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-slate-400"> {period}</span>
      </p>
      <ul className="mt-6 space-y-2 text-sm text-slate-300">
        {features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-emerald-400">✓</span>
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
      <section className="max-w-4xl mx-auto px-4 py-14">
        <h1 className="text-4xl font-bold text-center">Simple pricing</h1>
        <p className="text-slate-400 text-center mt-3">
          Chhota kaam hai to free. Roz quotation bhejhte ho to Pro.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <PlanCard
            name="Free"
            price="₹0"
            period="/ hamesha"
            features={FREE}
            cta={
              <Link
                to="/register"
                className="block text-center bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
              >
                Free shuru karo
              </Link>
            }
          />
          <PlanCard
            name="Pro"
            price="₹399"
            period="/ month"
            features={PRO}
            highlighted
            cta={
              <p className="text-sm text-slate-300 bg-slate-950 border border-slate-800 rounded-lg p-4">
                Pro activate karne ke liye UPI payment karein aur humein
                message karein — hum aapka account turant Pro kar denge.
                <br />
                <span className="text-slate-400">
                  Saal bhar ka plan: ₹2,999/year (2 mahine free ke barabar).
                </span>
              </p>
            }
          />
        </div>

        <p className="text-slate-500 text-sm text-center mt-8">
          Koi hidden charge nahi. Kabhi bhi band kar sakte ho — aapka data
          aapka hi rehta hai.
        </p>
      </section>
    </PublicLayout>
  );
}
