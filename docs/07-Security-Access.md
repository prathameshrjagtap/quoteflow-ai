# 07 — Security & Access

Owner ka sawaal tha: "koi developer options se script na chala de, URL se info na nikale, input me query/script na daal paye — basically secure and authentic system."

**Sach pehle:** DevTools band nahi ho sakta, koi website ye nahi kar sakti, daava jhooth hota hai. Asli suraksha: browser me jo dikhta hai usse data chori/badlav na ho.

## Access control
- RLS har table par own-row; subscriptions sirf read; admin RPCs owner-email check ke saath security definer
- Free limit, payment status, overpayment — DB triggers me, devtools se fake nahi hota
- Protected routes login bina nahi khulte; /admin non-owner ko dashboard bhej deta hai
- Quote ID UUID hai, dusre ka quote RLS se khulega hi nahi

## Auth suraksha
- Generic messages: galat password aur unknown email par ek hi jawab; already-registered par bhi wahi screen (enumeration band)
- Raw Supabase error user ko nahi dikhta; naya password kam se kam 8 characters
- 🟡 Owner ka ek-time kaam baki: Supabase dashboard me email rate limits + leaked-password protection on karna
- Session token browser storage me (Supabase default) — isliye XSS hardening zaroori tha

## Injection / XSS
- Audit: koi `dangerouslySetInnerHTML`/`eval` nahi; React output escape karta hai; Supabase queries parameterised — input me script/SQL daalne se kuch nahi chalega
- Input length caps, control-character strip, logo sirf PNG/JPG/WebP data-URL (SVG/script logo reject)
- Money/status constraints DB me

## Headers (vercel.json)
CSP (default self, connect sirf Supabase), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy (camera/mic/location/payment band), HSTS.

## Secrets
- Anon key public hai, suraksha RLS se hai. Service-role key kabhi browser/repo me nahi.
- ❌/🟡 OpenAI key: agar kabhi `VITE_OPENAI_API_KEY` Vercel par set hua ho to wo browser bundle me jayega — AI band hai, key set mat karo; set hua tha to rotate karo.
- Passwords/codes chat me kabhi nahi — Secure Vault route.

## Threat model (saral)
| Khatra | Jawaab |
|---|---|
| Dusre ka data dekhna | RLS + UUID |
| Free limit bypass | DB trigger |
| Khud ko Pro karna | subscriptions write policy hi nahi |
| Fake Paid status | payment trigger |
| Script injection | React escape + CSP + logo type check |
| Account enumeration | generic auth messages |
| Spam signup | 🟡 rate limit settings + CAPTCHA backlog |

## Privacy
Privacy/Terms pages live (Dec 2026 date, retention, activation, contact). Data amounts/documents tak seemit; setup service me kabhi login nahi mangna.
