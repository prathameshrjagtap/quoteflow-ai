import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const WHO_FOR = [
  ["Contractors", "Civil, painting, electrical, plumbing — site-wise rates ke saath saaf quotation."],
  ["Interior designers", "Modular kitchen, wardrobe, full-home — item-wise breakup jo client ko samajh aaye."],
  ["Wedding vendors", "Decor, catering, photography — advance aur balance ka hisaab ek jagah."],
  ["Printers & shops", "Visiting card se banner tak — jaldi quotation, jaldi order."],
];

const FEATURES = [
  ["2 minute me PDF", "Customer aur items bhariye, GST apne aap jud jayega. Print-ready PDF taiyaar."],
  ["WhatsApp par bhejiye", "Ek tap me customer ko quotation ka summary WhatsApp par. PDF attach karke bhej dijiye."],
  ["Payment tracking", "Draft, Sent, Approved, Paid — kisne kitna diya, kis ka baki hai, sab dikhta hai."],
  ["Saare quotes ek jagah", "Purana quotation dhundhna asaan. Customer-wise history bhi milti hai."],
  ["Aapka naam, aapka logo", "Company naam, GSTIN aur logo har quotation par — professional pehchan."],
  ["Phone par bhi chalta hai", "Site par khade-khade quotation banaiye. Koi software install nahi karna."],
];

const FAQS = [
  ["Kya ye free hai?", "Haan, shuruaat free hai — har mahine 5 quotations bilkul free. Zyada chahiye to Pro plan ₹399/mahina hai."],
  ["GST kaise lagta hai?", "Settings me apna GST rate set kar dijiye (0, 5, 12, 18 ya 28%). Har quotation me GST apne aap calculate ho jata hai."],
  ["Customer ko quotation kaise bhejunga?", "PDF download karke WhatsApp ya email par bhej dijiye. App ke andar WhatsApp button summary message bhi taiyaar kar deta hai."],
  ["Mera data safe hai?", "Har user ka data alag aur sirf usi ko dikhta hai. Hum aapka data kisi ko bechte nahi."],
  ["Payment kaise karna hai Pro ke liye?", "UPI se. Pricing page par details hain — payment ke baad hum aapka Pro activate kar dete hain."],
];

function SampleQuote() {
  return (
    <div className="bg-white text-slate-900 rounded-xl shadow-2xl p-6 max-w-md w-full rotate-1">
      <div className="flex items-start justify-between border-b-2 border-emerald-600 pb-4">
        <div>
          <p className="font-bold text-lg">Sharma Interiors</p>
          <p className="text-xs text-slate-500">GSTIN: 27ABCDE1234F1Z5 · Pune</p>
        </div>
        <div className="text-right">
          <p className="font-bold text-emerald-700">QUOTATION</p>
          <p className="text-xs text-slate-500">QT-0042</p>
        </div>
      </div>
      <p className="text-sm mt-4 text-slate-600">
        Customer: <span className="font-medium text-slate-900">Rahul Patil</span>
      </p>
      <table className="w-full text-sm mt-3">
        <tbody>
          {[
            ["Modular kitchen (8 ft)", "₹1,45,000"],
            ["Wardrobe, bedroom", "₹68,500"],
            ["TV unit with panel", "₹32,000"],
          ].map(([item, price]) => (
            <tr key={item} className="border-b border-slate-200">
              <td className="py-2">{item}</td>
              <td className="py-2 text-right font-medium">{price}</td>
            </tr>
          ))}
          <tr className="text-slate-600">
            <td className="py-2">GST (18%)</td>
            <td className="py-2 text-right">₹44,190</td>
          </tr>
          <tr className="font-bold text-base">
            <td className="py-2">Total</td>
            <td className="py-2 text-right text-emerald-700">₹2,89,690</td>
          </tr>
        </tbody>
      </table>
      <p className="text-xs text-slate-400 mt-4">Generated with QuoteFlow AI</p>
    </div>
  );
}

export default function Landing() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Professional quotation PDF,{" "}
            <span className="text-emerald-400">sirf 2 minute me.</span>
          </h1>
          <p className="text-slate-300 text-lg mt-5">
            Excel aur WhatsApp photo wala zamana gaya. Items bhariye, GST apne aap
            lagega, aur customer ko bhejne layak saaf-suthra quotation taiyaar —
            payment status tracking ke saath.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              to="/register"
              className="bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-lg font-semibold"
            >
              Free me shuru kijiye
            </Link>
            <Link
              to="/pricing"
              className="bg-slate-800 hover:bg-slate-700 px-6 py-3 rounded-lg font-semibold"
            >
              Pricing dekhiye
            </Link>
            <a
              href="/sample-quotation.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-emerald-600 text-emerald-400 hover:bg-emerald-600/10 px-6 py-3 rounded-lg font-semibold"
            >
              Sample quotation dekhiye
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-4">
            Har mahine 5 quotations free · Card nahi chahiye
          </p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <SampleQuote />
          <a
            href="/sample-quotation.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
          >
            Asli sample PDF dekhiye — QuoteFlow se bana hua
          </a>
        </div>
      </section>

      {/* Who for */}
      <section className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Kiske liye hai?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {WHO_FOR.map(([title, text]) => (
              <div key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-slate-400 text-sm mt-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Kya-kya milta hai</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {FEATURES.map(([title, text]) => (
              <div key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="text-slate-400 text-sm mt-2">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Kaise kaam karta hai</h2>
          <ol className="grid md:grid-cols-3 gap-4 mt-8">
            {[
              ["1. Account banaiye", "Email se free signup kijiye. Company naam aur GSTIN ek baar set kar dijiye."],
              ["2. Quotation banaiye", "Customer aur items bhariye. Enter dabate hi naya item — 20 items bhi jaldi bhar jate hain."],
              ["3. Bhejiye aur track kijiye", "PDF WhatsApp par bhejiye, phir status update karte rahiye — Sent, Approved, Paid."],
            ].map(([title, text]) => (
              <li key={title} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <h3 className="font-semibold text-emerald-400">{title}</h3>
                <p className="text-slate-400 text-sm mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-14">
          <h2 className="text-3xl font-bold">Aksar puche jaane wale sawaal</h2>
          <div className="mt-8 space-y-3">
            {FAQS.map(([q, a]) => (
              <details key={q} className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                <summary className="font-semibold cursor-pointer">{q}</summary>
                <p className="text-slate-400 text-sm mt-3">{a}</p>
              </details>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-xl font-semibold">Pehla quotation aaj hi banaiye.</p>
            <Link
              to="/register"
              className="inline-block mt-4 bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-lg font-semibold"
            >
              Free account banaiye
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
