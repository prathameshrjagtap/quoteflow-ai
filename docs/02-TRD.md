# 02 — TRD (Technical Requirements Document)

## Stack (asal, code se)
| Layer | Tech |
|---|---|
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4, lucide-react |
| Backend | Supabase (Postgres + Auth + RLS + RPC) — koi custom server nahi |
| Hosting | Vercel (SPA rewrite + security headers in `client/vercel.json`) |
| PDF | Browser print (`react-to-print`) — server par kuch generate nahi hota |
| Share | `wa.me` deep links, clipboard |
| Repo | github.com/prathameshrjagtap/quoteflow-ai, `client/` + `supabase_schema.sql` |

## Architecture
```
Browser (React SPA)
  ├─ Supabase Auth (email/password, confirmation, reset)
  ├─ Supabase Postgres (RLS own-row, triggers, admin RPCs)
  ├─ Print dialog → PDF (client-side)
  └─ wa.me links → WhatsApp
Vercel: static hosting + CSP/security headers
```
Koi API server nahi — saari business rules jo suraksha se judi hain (Free limit, payment status, overpayment, admin) **database me** hain, browser me nahi. Browser bypass ho bhi jaye to DB rok dega.

## Constraints (owner ke niyam)
- **Zero investment:** Supabase free tier, Vercel free, koi paid API/domain/gateway nahi. Upgrade sirf revenue se.
- Free tier ki hifazat: halka data, logo base64 (2 MB cap, PNG/JPG/WebP only), PDF client-side, AI band, pagination baad me jab zaroorat pade.
- Free Supabase project inactivity par pause ho sakta hai — regular users/manual unpause, data nahi khota. 🟡 risk noted.

## Code structure
- `client/src/pages/` — Landing, Pricing, Legal, Login, Register, Forgot/Reset, Dashboard, Quotes, QuoteDetails, CreateQuote, EditQuote, Customers, CustomerDetails, Settings, Admin, NotFound
- `client/src/components/` — layout (Brand, PublicLayout, Sidebar, ThemeToggle), quote (QuotePreview, QuotePrintTemplate), dashboard, auth, Toast
- `client/src/lib/` — db.js (saari queries), supabase.js, share.js, terms.js, authMessages.js, normalizeSettings.js, ai.js (disabled stubs), pdf.js (dead code 🟡)
- `supabase_schema.sql` — schema ka source of truth (358 lines)

## Routes
Public: `/` `/pricing` `/privacy` `/terms` `/login` `/register` `/forgot-password` `/reset-password`
Protected: `/dashboard` `/quotes` `/quotes/:id` `/quotes/:id/edit` `/create-quote` `/customers` `/customers/:id` `/settings` `/admin` (owner-only)
Static: `/sample-quotation.pdf` `/user-guide.pdf`

## Change workflow (seekha hua sabak)
Muse patch banata hai → owner local repo me apply, patch file delete, commit, push → Vercel auto-deploy → Muse live verify. **Sabak 30 Dec:** patch hamesha owner ke asal code (GitHub HEAD) par banao aur `git apply --check` test karo; local tree alag hone se 4 patch atke. Poori file replace owner ko risky lagta hai — chhote, dikhai dene wale badlav pasand hain. SQL hamesha patch se pehle, aur query dobara chalane par surakshit (idempotent) rakho.

## Known tech debt 🟡
- Dead code: `pdf.js` (html2canvas/jsPDF), `QuotePrintTemplate.jsx`, axios dependency, hero image
- Quote numbering count+1 (delete ke baad reuse/duplicate risk), unique constraint live par confirm baki
- Customer create non-atomic, blank-email merge edge
- Koi tests/CI/monitoring/analytics nahi
- Package name abhi "client"
