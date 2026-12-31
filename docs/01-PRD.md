# 01 — PRD (Product Requirements Document)

## Problem
India ke chhote business (interior studio, modular kitchen, contractor, wedding vendor, printer, freelancer) quotation Excel, diary ya WhatsApp photo se bhejte hain. Isse teen nuksaan: (1) professional nahi lagta, customer bharosa kam karta hai; (2) GST/total ki galti; (3) advance kitna aaya, balance kitna bacha — hisaab bikhra hua.

## Target user (pehla segment, research-based 30 Dec 2026)
- **Primary:** Solo-to-10-person interior / modular kitchen / renovation businesses, ek sheher cluster (Pune se shuruaat), ticket ₹1 lakh+, mahine ke 6–10 quotations.
- **Secondary:** Wedding vendors, printers/signage, freelancers, chhote sellers (GST ho ya na ho).
- **Not for:** Badi companies, tender/bid software chahne wale, full accounting (Tally/Vyapar ka kaam).

## Value proposition
"Items bhariye. GST automatic. Logo ke saath saaf PDF. WhatsApp par bhejiye — sirf 2 minute me. Hinglish me, bina training."

## Features — live ✅
- Account: register, email confirm, resend, login, forgot/reset password
- Quotation: create/edit/delete, many items (floating Add bar, Enter-to-add, auto-focus), GST 0/5/12/18/28% ya bina GST, terms & validity (Settings default + per-quote override)
- PDF: safed professional document, logo, Valid till, Terms & Conditions, payment receipt block, print/save PDF
- Share: WhatsApp prefilled message, copy summary
- Payment hisaab: advance/balance entries (amount, date, method, note), Partially Paid/Paid auto status, overpayment block
- Customers: auto-save, list, details, search
- Dashboard: total quotations, customers, revenue (asal jama), pipeline (bacha balance), plan usage
- Plans: Free 5 quotations/month (DB trigger se enforced), Pro ₹399/month ya ₹2,999/year, manual UPI + WhatsApp activation, owner admin panel (+1 Month/+1 Year/Revoke)
- Public: landing, pricing, privacy, terms, sample PDF, user guide PDF, 404
- Light/dark theme toggle, avatar menu, toasts, subscription expiry alert

## Features — gap ❌ / partial 🟡
- ❌ Payment gateway / auto activation / invoice for Pro
- ❌ Custom domain (abhi vercel.app), business email
- ❌ Direct PDF download (abhi browser print dialog se save)
- ❌ Discount, per-item tax/HSN/unit/description fields
- ❌ Public quote link / customer acceptance (approve button)
- ❌ Multi-user/team, roles
- 🟡 Mobile polish (kuch overflow fixes baki), testimonials/proof
- ❌ AI features (band rakhe hain, dekho 08)

## Pricing
Free ₹0 (5/month) · Pro ₹399/month · ₹2,999/year. Competitor signal: Qrenzy Pro ₹249/month (interior-specific), ek aur QuoteFlow-naam wala ₹149/month — isliye pitch "ek aur app" nahi, simplicity + Hinglish + personal help hai.

## Success metrics
Pehla milestone: **pehla paying Pro customer**. Funnel: message reply → sample request → free account → pehla real quotation → 4–5 quotations (limit ke paas) → Pro. Pivot rule: 15 messages me <3 reply ya koi real quotation nahi, to opening/sample offer badlo; dusri batch me bhi activated user nahi, to wedding segment test karo.

## Non-goals
Accounting/GST filing, inventory, CRM, tender management, AI price prediction (abhi), native mobile app.
