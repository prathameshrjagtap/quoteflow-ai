// Generic auth messages: never reveal whether an email exists, whether
// the password alone was wrong, or raw Supabase/Postgres error text.
// That prevents account enumeration and info leaks via error messages.

export function loginErrorMessage(error) {
  const code = error?.code || "";
  const msg = String(error?.message || "");
  if (code === "email_not_confirmed" || /not confirmed|confirm your email/i.test(msg)) {
    return "Email confirm nahi hua hai. Confirmation link par click kijiye (spam folder bhi dekhiye), ya neeche se dobara bhejiye.";
  }
  if (code === "over_request_rate_limit" || /rate limit|too many/i.test(msg)) {
    return "Bahut zyada koshish ho gayi hai. Kuch der ruk kar phir try kijiye.";
  }
  // Wrong password AND unknown email get the exact same message.
  return "Email ya password galat hai. Dobara check karke try kijiye.";
}

export function registerErrorMessage(error) {
  const code = error?.code || "";
  const msg = String(error?.message || "");
  if (code === "weak_password" || /password.*(weak|short|least)/i.test(msg)) {
    return "Password kamzor hai. Kam se kam 8 characters ka majboot password rakhiye.";
  }
  if (/rate limit|too many/i.test(msg)) {
    return "Bahut zyada koshish ho gayi hai. Kuch der ruk kar phir try kijiye.";
  }
  if (/invalid.*email|email.*invalid/i.test(msg)) {
    return "Email sahi format me likhiye, jaise you@example.com";
  }
  return "Account nahi ban paya. Details check karke dobara try kijiye.";
}

export const GENERIC_EMAIL_SENT =
  "Agar is email se account hai, to link bhej diya gaya hai. Inbox aur spam folder check kijiye.";
