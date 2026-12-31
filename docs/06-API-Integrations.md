# 06 — API & Integrations

Koi custom API server nahi hai. Saare integration browser se seedha hain — free tier aur zero investment ke kaaran.

## Supabase (auth + database)
- Client: `@supabase/supabase-js`, anon key browser me (public hona normal hai, RLS bina kuch nahi khulta)
- Auth: signUp (emailRedirectTo `/login`), resend confirmation, signIn, forgot/reset (`/reset-password` redirect allow-list me)
- Queries: `client/src/lib/db.js` — quotes/customers/settings/payments CRUD, fetchPlan (plan + mahine ka usage), admin RPC calls
- Dashboard URL config owner ne set ki: Site URL + login/reset redirects ✅

## WhatsApp (wa.me)
- Quote share: customer number normalise karke prefilled Hinglish message (company, quote number, total)
- Pro activation: pricing page se owner ke WhatsApp par prefilled message (registered email ke saath)
- Support: footer/pricing me WhatsApp + email
- Niyam: bulk/unsolicited blast nahi (platform ban risk) — personal message, owner approve/send. WhatsApp Business quick replies/catalogue 🟡 backlog.
- Public contact: WhatsApp number + rezynetech@gmail.com site par hain; calling number jaan-bujh kar private hai, kabhi publish nahi karna.

## PDF
- `react-to-print` se browser print dialog → Save as PDF. A4, 12mm margin, rang exact, table header har page repeat, terms beech me nahi toot-te.
- 🟡 Gap: ek-click direct download nahi; dead code `pdf.js` (html2canvas/jsPDF) pada hai — ya use karo ya hatao.

## Vercel
- Static SPA hosting, `client/vercel.json`: sab route `/index.html` rewrite + security headers (07 dekho)
- Push = auto-deploy. Domain abhi `quoteflow-ai-psi.vercel.app` ❌ (Quotarc domain revenue ke baad)

## Email
- Supabase default sender (confirmation/reset) — rate-limited, spam-prone 🟡
- Support email Gmail par hai; custom domain email (Zoho free/Cloudflare routing) domain ke baad

## Nahi hai (jaaan-bujh kar / backlog)
- ❌ Payment gateway (UPI manual + admin activation)
- ❌ Analytics/error monitoring (Sentry/Plausible free tier backlog)
- ❌ CAPTCHA (Turnstile free, abuse dikhe to)
- ❌ AI API (band hai, 08 dekho)
- ❌ Google Search Console / SEO batch (discussed, shuru nahi)
