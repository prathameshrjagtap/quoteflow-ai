import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

const WHO_FOR = [
  ["Contractors", "Civil, painting, electrical, plumbing."],
  ["Interior designers", "Kitchen, wardrobe and full-home work."],
  ["Wedding vendors", "Decor, catering, photography."],
  ["Printers and shops", "Small orders or large ones."],
  ["Freelancers", "Design, editing, writing, consulting."],
  ["Small sellers", "No GST licence? It still works."],
];

const FEATURES = [
  ["PDF in 2 minutes", "Add your items. Get a clean PDF."],
  ["Send on WhatsApp", "Send the PDF straight to your customer."],
  ["Payment tracking", "Draft, Sent, Approved, Paid."],
  ["All quotes in one place", "Find any old quotation in seconds."],
  ["Your name, your logo", "Your brand on every quotation."],
  ["Works on your phone", "Make quotations right from the site."],
];

const STEPS = [
  ["1", "Create your account", "Free sign-up with your email. That is it."],
  ["2", "Make a quotation", "Add the customer and the items."],
  ["3", "Send and track", "Send the PDF. Track the payment."],
];

const FAQS = [
  [
    "Is it free?",
    "Yes. You get 5 free quotations every month. If you need more, Pro is ₹399/month.",
  ],
  [
    "I do not have a GST licence. Will it work?",
    "Yes, it will. Set the GST rate to 0% and leave the GSTIN blank. Your quotation will be made without GST.",
  ],
  [
    "What if I have GST?",
    "Set your rate once — 5, 12, 18 or 28%. GST is added to every quotation automatically.",
  ],
  [
    "How do I send it to my customer?",
    "Download the PDF and send it on WhatsApp or email. The app also prepares the WhatsApp message for you.",
  ],
  [
    "Is my data safe?",
    "Every user's data is separate. Only you can see yours. We do not sell data.",
  ],
  [
    "How do I pay for Pro?",
    "By UPI. The details are on the pricing page. Pro is activated after payment.",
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

      <p className="text-xs text-slate-400 mt-6">Sample made with Quotarc</p>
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
            Quotarc — quotation PDF,
            <span className="block text-emerald-700 mt-2">in just 2 minutes.</span>
          </h1>
          <p className="text-slate-600 text-lg sm:text-xl leading-relaxed mt-7 max-w-xl">
            Add your items. Create the PDF. Send it on WhatsApp.
            <span className="block mt-2">
              With GST — or without GST.
            </span>
          </p>
          <div className="flex flex-wrap gap-3 mt-10">
            <Link
              to="/register"
              className="bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-xl font-semibold text-base shadow-sm"
            >
              Start free
            </Link>
            <a
              href="/sample-quotation.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-slate-50 text-slate-900 ring-1 ring-slate-300 px-7 py-3.5 rounded-xl font-semibold text-base"
            >
              See a sample PDF
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-6">
            5 free quotations every month · No card needed ·{" "}
            <Link to="/pricing" className="text-emerald-800 font-medium underline underline-offset-4">
              See pricing
            </Link>
            {" · "}
            <a
              href="/user-guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-800 font-medium underline underline-offset-4"
            >
              Read the user guide
            </a>
          </p>
          <p className="mt-8 inline-block rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white">
            Founding offer: Pro at ₹1,999/year for the first 20 customers.{" "}
            <Link to="/pricing" className="underline underline-offset-4">
              See pricing
            </Link>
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
            Open the real sample PDF →
          </a>
        </div>
      </section>

      {/* GST optional */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
          <SectionHeading
            eyebrow="GST is optional"
            title="With GST or without — both work."
            sub="Licence or no licence, your quotation should not stop."
          />
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="rounded-2xl ring-1 ring-slate-200 bg-[#fbfbfa] p-8">
              <h3 className="text-xl font-bold">You have GST</h3>
              <p className="text-slate-600 leading-relaxed mt-3">
                Set your GSTIN and rate once.
                <br />
                GST is added to every quotation automatically.
              </p>
            </div>
            <div className="rounded-2xl ring-1 ring-emerald-200 bg-emerald-50/60 p-8">
              <h3 className="text-xl font-bold">No GST</h3>
              <p className="text-slate-600 leading-relaxed mt-3">
                Freelancer or small seller — no problem.
                <br />
                Keep the rate at 0%. Send a clean quotation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who for */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <SectionHeading eyebrow="Who it is for" title="For anyone who sends quotations." />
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
          <SectionHeading eyebrow="Features" title="Useful features. Nothing extra." />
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
        <SectionHeading eyebrow="How it works" title="Three steps. That is all." />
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
          <SectionHeading eyebrow="Questions" title="Frequently asked questions" />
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
              Make your first quotation today.
            </p>
            <p className="text-slate-600 mt-3">
              It is free. No card needed. GST is not required.
            </p>
            <Link
              to="/register"
              className="inline-block mt-7 bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-xl font-semibold"
            >
              Create a free account
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
