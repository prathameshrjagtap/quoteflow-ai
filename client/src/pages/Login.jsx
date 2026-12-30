import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Brand from "../components/layout/Brand";

export default function Login() {
  const { signIn, resendConfirmation } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [needsConfirmation, setNeedsConfirmation] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendMessage, setResendMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await signIn(email, password);

    if (authError) {
      const unconfirmed =
        authError.code === "email_not_confirmed" ||
        /not confirmed|confirm your email/i.test(authError.message || "");
      setNeedsConfirmation(unconfirmed);
      setError(
        unconfirmed
          ? "Your email is not confirmed yet. Click the confirmation link we sent, check spam/promotions, or resend it below."
          : authError.message
      );
      setLoading(false);
      return;
    }

    navigate("/");
  };

  const handleResend = async () => {
    if (!email.trim()) return;
    setResending(true);
    setResendMessage("");
    const { error: resendError } = await resendConfirmation(email.trim());
    setResendMessage(
      resendError
        ? resendError.message
        : "Confirmation email sent again. Please check your inbox and spam folder."
    );
    setResending(false);
  };

  const inputClass =
    "w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 transition";

  return (
    <div className="min-h-screen bg-[#fbfbfa] text-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-8">← Home</Link>

        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="flex justify-center"><Brand /></div>
          <p className="text-slate-600 mt-2">Apne account me login kijiye</p>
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
              <div className="flex items-center justify-between mb-1">
                <label className="block text-slate-600 text-sm">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-emerald-800 hover:text-emerald-900 text-xs"
                >
                  Password bhool gaye?
                </Link>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                className={inputClass}
              />
            </div>

            {error && (
              <p className="text-red-700 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            {needsConfirmation && (
              <button
                type="button"
                onClick={handleResend}
                disabled={resending || !email.trim()}
                className="w-full bg-white ring-1 ring-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed transition-colors py-3 rounded-lg font-medium"
              >
                {resending ? "Bhej rahe hain…" : "Confirmation email dobara bhejiye"}
              </button>
            )}

            {resendMessage && (
              <p className="text-slate-600 text-sm">{resendMessage}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white disabled:bg-emerald-300 disabled:cursor-not-allowed transition-colors py-3 rounded-lg font-semibold"
            >
              {loading ? "Login ho raha hai…" : "Login kijiye"}
            </button>
          </form>

          <p className="text-center text-slate-600 text-sm mt-6">
            Account nahi hai?{" "}
            <Link
              to="/register"
              className="text-emerald-800 hover:text-emerald-900 font-medium"
            >
              Free account banaiye
            </Link>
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
