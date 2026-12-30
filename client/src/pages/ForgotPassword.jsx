import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabase";
import Brand from "../components/layout/Brand";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        // After clicking the link in the email, Supabase redirects here.
        // The user lands on /reset-password where they set a new password.
        redirectTo: `${window.location.origin}/reset-password`,
      }
    );

    if (resetError) {
      setError(resetError.message);
      setLoading(false);
      return;
    }

    setSent(true);
    setLoading(false);
  };

  const inputClass =
    "w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition";

  if (sent) {
    return (
      <div className="min-h-screen bg-[#fbfbfa] text-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8">← Home</Link>
        <div className="text-center">
          <div className="text-5xl mb-4">📧</div>
          <h2 className="text-2xl font-bold mb-2">Apna email check kijiye</h2>
          <p className="text-slate-600">
            Password reset link bheja hai{" "}
            <span className="text-slate-900 font-medium">{email}</span>.
          </p>
          <p className="text-slate-500 text-sm mt-3">
            Email nahi aaya? Spam folder dekhiye, ya{" "}
            <button
              onClick={() => setSent(false)}
              className="text-emerald-800 hover:text-emerald-900 underline"
            >
              dobara bhejiye
            </button>
            .
          </p>
          <Link
            to="/login"
            className="inline-block mt-6 text-emerald-800 hover:text-emerald-900 font-medium"
          >
            Login par wapas jaiye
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

        <div className="text-center mb-8">
          <div className="flex justify-center"><Brand /></div>
          <p className="text-slate-600 mt-2">Password reset kijiye</p>
        </div>

        <div className="bg-white p-8 rounded-2xl ring-1 ring-slate-200 shadow-[0_20px_45px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-slate-600 text-sm mb-6">
            Apna email likhiye. Hum reset link bhej denge.
          </p>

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

            {error && (
              <p className="text-red-700 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !email.trim()}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white disabled:bg-emerald-300 disabled:cursor-not-allowed transition-colors py-3 rounded-lg font-semibold"
            >
              {loading ? "Bhej rahe hain…" : "Reset link bhejiye"}
            </button>
          </form>

          <p className="text-center text-slate-600 text-sm mt-6">
            <Link
              to="/login"
              className="text-emerald-800 hover:text-emerald-900 font-medium"
            >
              ← Login par wapas jaiye
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
