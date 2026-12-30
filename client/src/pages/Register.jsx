import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Brand from "../components/layout/Brand";
import { supabase } from "../lib/supabase";
import { registerErrorMessage, GENERIC_EMAIL_SENT } from "../lib/authMessages";

export default function Register() {
  const { signUp, resendConfirmation } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verifyPrompt, setVerifyPrompt] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password kam se kam 8 characters ka rakhiye.");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const { error: authError } = await signUp(email, password);

    if (authError) {
      setError(registerErrorMessage(authError));
      setLoading(false);
      return;
    }

    // Already-registered emails get the SAME screen as new signups,
    // so nobody can probe which emails have accounts.

    // Show the "check your email" screen.
    // If email confirmation is disabled in Supabase, onAuthStateChange will
    // fire a SIGNED_IN event immediately and redirect automatically.
    setVerifyPrompt(true);
    setLoading(false);
  };

  const handleResend = async () => {
    setResending(true);
    setResendMessage("");
    await resendConfirmation(email);
    setResendMessage(GENERIC_EMAIL_SENT);
    setResending(false);
  };

  // Redirect automatically if a session appears (email confirmation disabled)
  useEffect(() => {
    if (!verifyPrompt) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event) => {
        if (event === "SIGNED_IN") {
          navigate("/");
        }
      }
    );
    return () => subscription.unsubscribe();
  }, [verifyPrompt, navigate]);

  const inputClass =
    "w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition";

  if (verifyPrompt) {
    return (
      <div className="min-h-screen bg-[#fbfbfa] text-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8">← Home</Link>
        <div className="text-center">
          <div className="text-5xl mb-4">✉️</div>
          <h2 className="text-2xl font-bold mb-2">Apna email check kijiye</h2>
          <p className="text-slate-600">
            Humne confirmation link{" "}
            <span className="text-slate-900 font-medium">{email}</span> par
            bheja hai. Us par click karke account activate kijiye, phir
            login kijiye.
          </p>
          <p className="text-slate-600 text-sm mt-3">
            Email abhi tak nahi aaya? Spam/promotions folder check
            kijiye. Link kuch samay baad expire ho jata hai, isliye sabse
            naya email hi use kijiye.
          </p>
          <button
            onClick={handleResend}
            disabled={resending}
            className="mt-5 bg-emerald-700 hover:bg-emerald-800 text-white disabled:bg-emerald-300 disabled:cursor-not-allowed transition-colors px-5 py-2.5 rounded-lg font-medium"
          >
            {resending ? "Bhej rahe hain…" : "Confirmation email dobara bhejiye"}
          </button>
          {resendMessage && (
            <p className="text-slate-600 text-sm mt-3">{resendMessage}</p>
          )}
          <Link
            to="/login"
            className="inline-block mt-6 text-emerald-800 hover:text-emerald-900 font-medium"
          >
            Login page par jaiye
          </Link>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbfbfa] text-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8">← Home</Link>

        {/* Brand */}
        <div className="text-center mb-8">
          <div className="flex justify-center"><Brand /></div>
          <p className="text-slate-600 mt-2">Free account banaiye — har mahine 5 quotations free</p>
        </div>

        <div className="bg-white p-8 rounded-2xl ring-1 ring-slate-200 shadow-[0_20px_45px_-24px_rgba(15,23,42,0.35)]">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label className="block text-slate-600 text-sm mb-1">
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-slate-600 text-sm mb-1">
                Password{" "}
                <span className="text-slate-400">(kam se kam 8 characters)</span>
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-slate-600 text-sm mb-1">
                Password dobara likhiye
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                autoComplete="new-password"
                className={inputClass}
              />
            </div>

            {error && (
              <p className="text-red-700 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white disabled:bg-emerald-300 disabled:cursor-not-allowed transition-colors py-3 rounded-lg font-semibold"
            >
              {loading ? "Account ban raha hai…" : "Account banaiye"}
            </button>
          </form>

          <p className="text-center text-slate-600 text-sm mt-6">
            Pehle se account hai?{" "}
            <Link
              to="/login"
              className="text-emerald-800 hover:text-emerald-900 font-medium"
            >
              Login kijiye
            </Link>
          </p>
          <p className="text-center text-slate-500 text-xs mt-4">
            Account banakar aap hamari{" "}
            <Link to="/terms" className="hover:text-slate-900 underline">
              Terms
            </Link>{" "}
            aur{" "}
            <Link to="/privacy" className="hover:text-slate-900 underline">
              Privacy Policy
            </Link>{" "}
            se sahmat hote hain.
          </p>
        </div>
        <p className="text-center text-slate-500 text-xs mt-6">
          <Link to="/pricing" className="hover:text-slate-900">Pricing</Link>
          {" · "}
          <Link to="/privacy" className="hover:text-slate-900">Privacy</Link>
          {" · "}
          <Link to="/terms" className="hover:text-slate-900">Terms</Link>
          {" · "}
          <a href="mailto:rezynetech@gmail.com" className="hover:text-slate-900">
            Support: rezynetech@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
