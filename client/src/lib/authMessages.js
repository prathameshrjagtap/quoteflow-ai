// Generic auth messages: never reveal whether an email exists, whether
// the password alone was wrong, or raw Supabase/Postgres error text.
// That prevents account enumeration and info leaks via error messages.

export function loginErrorMessage(error) {
  const code = error?.code || "";
  const msg = String(error?.message || "");
  if (code === "email_not_confirmed" || /not confirmed|confirm your email/i.test(msg)) {
    return "Your email is not confirmed yet. Click the confirmation link (please check your spam folder too), or resend it below.";
  }
  if (code === "over_request_rate_limit" || /rate limit|too many/i.test(msg)) {
    return "Too many attempts. Please wait a little and try again.";
  }
  // Wrong password AND unknown email get the exact same message.
  return "The email or password is incorrect. Please check and try again.";
}

export function registerErrorMessage(error) {
  const code = error?.code || "";
  const msg = String(error?.message || "");
  if (code === "weak_password" || /password.*(weak|short|least)/i.test(msg)) {
    return "That password is too weak. Please use a strong password of at least 8 characters.";
  }
  if (/rate limit|too many/i.test(msg)) {
    return "Too many attempts. Please wait a little and try again.";
  }
  if (/invalid.*email|email.*invalid/i.test(msg)) {
    return "Please enter a valid email address, like you@example.com.";
  }
  return "We could not create your account. Please check your details and try again.";
}

export const GENERIC_EMAIL_SENT =
  "If an account exists for this email, a link has been sent. Please check your inbox and spam folder.";
