import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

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
    "w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors";

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">QuoteFlow AI</h1>
          <p className="text-slate-400 mt-2">Apne account me login kijiye</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800">
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label className="block text-slate-400 text-sm mb-1">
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
                <label className="block text-slate-400 text-sm">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-emerald-400 hover:text-emerald-300 text-xs"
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
              <p className="text-red-400 text-sm bg-red-950/40 border border-red-800 rounded-lg px-4 py-3">
                {error}
              </p>
            )}

            {needsConfirmation && (
              <button
                type="button"
                onClick={handleResend}
                disabled={resending || !email.trim()}
                className="w-full bg-slate-800 hover:bg-slate-700 disabled:cursor-not-allowed transition-colors py-3 rounded-lg font-medium"
              >
                {resending ? "Bhej rahe hain…" : "Confirmation email dobara bhejiye"}
              </button>
            )}

            {resendMessage && (
              <p className="text-slate-300 text-sm">{resendMessage}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-800 disabled:cursor-not-allowed transition-colors py-3 rounded-lg font-semibold"
            >
              {loading ? "Login ho raha hai…" : "Login kijiye"}
            </button>
          </form>

          <p className="text-center text-slate-400 text-sm mt-6">
            Account nahi hai?{" "}
            <Link
              to="/register"
              className="text-emerald-400 hover:text-emerald-300 font-medium"
            >
              Free account banaiye
            </Link>
          </p>
        </div>
        <p className="text-center text-slate-500 text-xs mt-6">
          <Link to="/pricing" className="hover:text-slate-300">Pricing</Link>
          {" · "}
          <Link to="/privacy" className="hover:text-slate-300">Privacy</Link>
          {" · "}
          <Link to="/terms" className="hover:text-slate-300">Terms</Link>
          {" · "}
          <a href="mailto:rezynetech@gmail.com" className="hover:text-slate-300">
            Support: rezynetech@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}
