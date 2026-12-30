import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function PublicLayout({ children }) {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <header className="border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="text-xl font-bold">
            QuoteFlow <span className="text-emerald-400">AI</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/pricing" className="text-slate-300 hover:text-white">
              Pricing
            </Link>
            {user ? (
              <Link
                to="/dashboard"
                className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg font-medium"
              >
                Dashboard kholiye
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-slate-300 hover:text-white">
                  Login kijiye
                </Link>
                <Link
                  to="/register"
                  className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg font-medium"
                >
                  Free shuru kijiye
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 w-full">{children}</main>

      <footer className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div>
            <p>QuoteFlow AI — Indian businesses ke liye professional quotations.</p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              <a
                href={`https://wa.me/918600540393?text=${encodeURIComponent("Namaste, QuoteFlow ke baare me jaankari chahiye.")}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                WhatsApp: +91 86005 40393
              </a>
              <a href="mailto:rezynetech@gmail.com" className="hover:text-white">
                rezynetech@gmail.com
              </a>
            </p>
          </div>
          <nav className="flex gap-5">
            <Link to="/pricing" className="hover:text-white">Pricing</Link>
            <Link to="/privacy" className="hover:text-white">Privacy</Link>
            <Link to="/terms" className="hover:text-white">Terms</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
