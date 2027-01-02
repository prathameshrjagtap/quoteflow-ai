import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Brand from "./Brand";

const WHATSAPP_LINK = `https://wa.me/918600540393?text=${encodeURIComponent(
  "Hello, I would like to know more about Quotarc."
)}`;
const CONTACT_EMAIL = "rezynetech@gmail.com";

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

const footerLink = "text-slate-300 hover:text-white transition-colors";

export default function PublicLayout({ children }) {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-[#fbfbfa] text-slate-900 flex flex-col antialiased">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <Brand />
          <nav className="flex items-center gap-1 sm:gap-3 text-sm shrink-0">
            <Link
              to="/pricing"
              className="public-nav-pricing px-3 py-2 text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap"
            >
              Pricing
            </Link>
            <a
              href="/sample-quotation.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="public-nav-sample px-3 py-2 text-slate-600 hover:text-slate-900 font-medium whitespace-nowrap"
            >
              Sample PDF
            </a>
            {user ? (
              <Link
                to="/dashboard"
                className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 sm:px-4 py-2.5 rounded-lg font-semibold whitespace-nowrap"
              >
                <span className="sm:hidden">Dashboard</span><span className="hidden sm:inline">Open dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-2 sm:px-3 py-2 text-slate-700 hover:text-slate-900 font-medium whitespace-nowrap"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="bg-emerald-700 hover:bg-emerald-800 text-white px-3 sm:px-4 py-2.5 rounded-lg font-semibold whitespace-nowrap"
                >
                  Start free
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">{children}</main>

      <footer className="bg-slate-950 text-slate-300">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Brand dark />
            <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-xs">
              Professional quotations for Indian businesses.
              <br />
              With GST, or without GST.
            </p>
            <p className="mt-5 text-sm text-slate-400">
              5 free quotations every month.
              <br />
              No card needed.
            </p>
          </div>

          <FooterColumn title="Product">
            <li>
              <Link to="/pricing" className={footerLink}>
                Pricing
              </Link>
            </li>
            <li>
              <a
                href="/sample-quotation.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                Sample quotation PDF
              </a>
            </li>
            <li>
              <a
                href="/user-guide.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={footerLink}
              >
                Read the user guide
              </a>
            </li>
            <li>
              <Link to="/register" className={footerLink}>
                Create a free account
              </Link>
            </li>
            <li>
              <Link to="/login" className={footerLink}>
                Log in
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title="Support">
            <li>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className={footerLink}
              >
                WhatsApp: +91 86005 40393
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={footerLink}>
                {CONTACT_EMAIL}
              </a>
            </li>
            <li className="text-slate-400">
              Pro is activated on WhatsApp after UPI payment.
            </li>
          </FooterColumn>

          <FooterColumn title="Legal">
            <li>
              <Link to="/privacy" className={footerLink}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={footerLink}>
                Terms of Use
              </Link>
            </li>
          </FooterColumn>
        </div>

        <div className="border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} Quotarc. All rights reserved.</p>
            <p>Create quotations. Send PDFs. Track payments.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
