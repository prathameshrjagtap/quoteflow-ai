import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const WHO_FOR = [
  ["Contractors", "Civil, painting, electrical, plumbing."],
  ["Interior designers", "Kitchen, wardrobe, full-home kaam."],
  ["Wedding vendors", "Decor, catering, photography."],
  ["Printers aur shops", "Chhota order ho ya bada."],
  ["Freelancers", "Design, editing, writing, consulting."],
  ["Chhote sellers", "GST licence nahi hai? Phir bhi chalega."],
];

const FEATURES = [
  ["2 minute me PDF", "Items bhariye. Saaf PDF taiyaar."],
  ["WhatsApp par bhejiye", "PDF customer ko seedha bhejiye."],
  ["Payment tracking", "Draft, Sent, Approved, Paid."],
  ["Sab quotes ek jagah", "Purana quotation turant milta hai."],
  ["Aapka naam, aapka logo", "Har quotation par aapki pehchan."],
  ["Phone par bhi chalta hai", "Site par khade-khade banaiye."],
];

const STEPS = [
  ["1", "Account banaiye", "Email se free signup. Bas."],
  ["2", "Quotation banaiye", "Customer aur items bhariye."],
  ["3", "Bhejiye, track kijiye", "PDF bhejiye. Payment dekhte rahiye."],
];

const FAQS = [
  [
    "Kya ye free hai?",
    "Haan. Har mahine 5 quotations free hain. Zyada chahiye to Pro ₹399/mahina hai.",
  ],
  [
    "Mere paas GST licence nahi hai. Chalega?",
    "Bilkul chalega. GST rate 0% set kar dijiye aur GSTIN khaali chhod dijiye. Quotation bina GST ke banega.",
  ],
  [
    "GST hai to?",
    "Apna rate set kar dijiye — 5, 12, 18 ya 28%. GST har quotation me apne aap jud jayega.",
  ],
  [
    "Customer ko kaise bhejun?",
    "PDF download karke WhatsApp ya email par bhej dijiye. App WhatsApp message bhi taiyaar kar deta hai.",
  ],
  [
    "Mera data safe hai?",
    "Har user ka data alag hai. Sirf aapko dikhta hai. Hum data bechte nahi.",
  ],
  [
    "Pro ka payment kaise hoga?",
    "UPI se. Pricing page par details hain. Payment ke baad Pro activate ho jata hai.",
  ],
];

function SampleQuote() {
  return (
    <div className="relative bg-white rounded-2xl shadow-[0_24px_60px_-24px_rgba(15,23,42,0.35)] ring-1 ring-slate-200 p-7 sm:p-8 w-full max-w-md">
      <span className="absolute -top-3 right-6 bg-emerald-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
        SAMPLE
      </span>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-700 text-white font-bold">
            SI
          </span>
          <div>
            <p className="font-bold text-slate-900 leading-tight">
              Sharma Interiors
            </p>
            <p className="text-xs text-slate-500 mt-0.5">Interior design · Pune</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-bold tracking-wide text-emerald-800">QUOTATION</p>
          <p className="text-xs text-slate-500 mt-0.5">QT-0018</p>
        </div>
      </div>

      <p className="text-sm text-slate-500 mt-7">
        Customer{" "}
        <span className="font-medium text-slate-900">Rahul Patil</span>
      </p>

      <table className="w-full text-sm mt-3">
        <tbody>
          {[
            ["Modular kitchen", "₹1,45,000"],
            ["Wardrobes", "₹68,500"],
            ["False ceiling + lighting", "₹32,000"],
          ].map(([item, price]) => (
            <tr key={item} className="border-b border-slate-100">
              <td className="py-3 text-slate-700">{item}</td>
              <td className="py-3 text-right font-medium text-slate-900">
                {price}
              </td>
            </tr>
          ))}
          <tr className="text-slate-500">
            <td className="py-3">GST (18%)</td>
            <td className="py-3 text-right">₹44,190</td>
          </tr>
          <tr className="border-t-2 border-slate-900 font-bold text-base">
            <td className="pt-3">Total</td>
            <td className="pt-3 text-right text-emerald-800">₹2,89,690</td>
          </tr>
        </tbody>
      </table>

      <p className="text-xs text-slate-400 mt-6">QuoteFlow se bana sample</p>
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
        {eyebrow}
      </p>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">
        {title}
      </h2>
      {sub && <p className="text-slate-600 text-lg mt-4 leading-relaxed">{sub}</p>}
    </div>
  );
}

export default function Landing() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div>
          <p className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200 text-sm font-medium px-3.5 py-1.5 rounded-full">
            Contractors · Interiors · Freelancers · Sellers
          </p>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] mt-7">
            Professional quotation.
            <span className="block text-emerald-700 mt-2">Sirf 2 minute me.</span>
          </h1>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed mt-7 max-w-xl">
            Items bhariye. PDF banaiye. WhatsApp par bhejiye.
            <span className="block mt-2">
              GST ke saath — ya bina GST ke bhi.
            </span>
          </p>
          <div className="flex flex-wrap gap-3 mt-10">
            <Link
              to="/register"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-xl font-semibold text-base shadow-sm"
            >
              Free me shuru kijiye
            </Link>
            <a
              href="/sample-quotation.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-slate-50 text-slate-900 ring-1 ring-slate-300 px-7 py-3.5 rounded-xl font-semibold text-base"
            >
              Sample PDF dekhiye
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-6">
            Har mahine 5 quotations free · Card nahi chahiye ·{" "}
            <Link to="/pricing" className="text-emerald-800 font-medium underline underline-offset-4">
              Pricing dekhiye
            </Link>
            {" · "}
            <a
              href="/user-guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 font-medium underline underline-offset-4"
            >
              User guide dekhiye
            </a>
          </p>
        </div>

        <div className="flex flex-col items-center lg:items-end gap-5">
          <SampleQuote />
          <a
            href="/sample-quotation.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-emerald-800 underline underline-offset-4 hover:text-emerald-900"
          >
            Asli sample PDF kholiye →
          </a>
        </div>
      </section>

      {/* GST optional */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading
            eyebrow="GST optional hai"
            title="GST hai ya nahi — dono chalega."
            sub="Licence ho ya na ho, quotation rukna nahi chahiye."
          />
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="rounded-2xl ring-1 ring-slate-200 bg-[#fbfbfa] p-8">
              <h3 className="text-xl font-bold">GST hai</h3>
              <p className="text-slate-600 leading-relaxed mt-3">
                GSTIN aur rate ek baar set kijiye.
                <br />
                Har quotation me GST apne aap judega.
              </p>
            </div>
            <div className="rounded-2xl ring-1 ring-emerald-200 bg-emerald-50/60 p-8">
              <h3 className="text-xl font-bold">GST nahi hai</h3>
              <p className="text-slate-600 leading-relaxed mt-3">
                Freelancer hain ya chhote seller — koi baat nahi.
                <br />
                Rate 0% rakhiye. Saaf quotation bhejiye.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who for */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <SectionHeading eyebrow="Kiske liye" title="Jo quotation bhejta hai, uske liye." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {WHO_FOR.map(([title, text]) => (
            <div
              key={title}
              className="bg-white rounded-2xl ring-1 ring-slate-200 p-7"
            >
              <h3 className="font-bold text-lg">{title}</h3>
              <p className="text-slate-600 mt-2 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading eyebrow="Features" title="Kaam ki cheezein. Faltu kuch nahi." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 mt-14">
            {FEATURES.map(([title, text]) => (
              <div key={title} className="border-t-2 border-emerald-700 pt-5">
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-slate-600 mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <SectionHeading eyebrow="Kaise kaam karta hai" title="Teen step. Bas." />
        <ol className="grid md:grid-cols-3 gap-6 mt-12">
          {STEPS.map(([num, title, text]) => (
            <li key={num} className="bg-white rounded-2xl ring-1 ring-slate-200 p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-700 text-white font-bold">
                {num}
              </span>
              <h3 className="font-bold text-lg mt-6">{title}</h3>
              <p className="text-slate-600 mt-2 leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading eyebrow="Sawaal-jawaab" title="Aksar puche jaane wale sawaal" />
          <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group py-6">
                <summary className="font-semibold text-lg cursor-pointer list-none flex items-center justify-between gap-4">
                  {q}
                  <span className="text-emerald-700 text-2xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="text-slate-600 leading-relaxed mt-3 pr-8">{a}</p>
              </details>
            ))}
          </div>

          <div className="text-center mt-16 bg-emerald-50 ring-1 ring-emerald-100 rounded-3xl px-6 py-12">
            <p className="text-2xl sm:text-3xl font-bold tracking-tight">
              Pehla quotation aaj hi banaiye.
            </p>
            <p className="text-slate-600 mt-3">
              Free hai. Card nahi chahiye. GST bhi zaruri nahi.
            </p>
            <Link
              to="/register"
              className="inline-block mt-7 bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-xl font-semibold"
            >
              Free account banaiye
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
