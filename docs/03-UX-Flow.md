# 03 — UX Flow

Boli ka niyam: **izzat wali Hinglish** (kijiye/banaiye/bhariye) har jagah — landing, tool, error, PDF. English sirf ad me.

## 1. Naya visitor → account
Landing (hero: "Quotarc — quotation PDF, sirf 2 minute me") → Sample quotation dekhiye (PDF) / User guide → Register (email, password 8+, terms-privacy line) → "Email confirm kijiye" screen (spam folder guidance, resend button) → confirm link → Login → Dashboard.
- Galat login par generic message: "Email ya password galat hai." (account hai ya nahi, pata nahi chalta)
- Har auth page par ← Home, Pricing/Privacy/Terms/support links

## 2. Pehla quotation (core flow, 2 minute ka vaada)
Dashboard → Create Quote → customer naam/email/phone → items (naam, qty, rate; Enter = naya row, floating bar me count + live total) → GST rate chuno ya 0% (bina GST wale bhi) → terms/validity (Settings se apne aap) → live safed preview → Generate → QuoteDetails.
- Free limit (5/month) khatam ho to amber banner + WhatsApp upgrade button (email prefilled), Generate band.

## 3. Bhejna
QuoteDetails → WhatsApp button (customer number par prefilled Hinglish message: naam, company, quote number, total) ya Copy summary → PDF print/save karke attach.
🟡 Gap: PDF seedha download nahi hota, print dialog khulta hai; WhatsApp message ke saath PDF apne aap attach nahi hota.

## 4. Payment hisaab
QuoteDetails → Payment Hisab → amount + date + method (UPI/Cash/Bank/Cheque/Card) + note jodo → status apne aap: kuch jama = Partially Paid (balance saaf), poora = Paid. PDF me receipt block. Galti ho to entry delete, status peeche hat jata hai. Zyada amount DB rok deta hai.

## 5. Status safar
Draft → Sent → Approved → Partially Paid → Paid. Pehle teen haath se, aakhri do payment entries se apne aap.

## 6. Settings (ek baar)
Company naam, address, GSTIN (optional), logo, default GST rate, default terms, validity din. Ye har naye quotation me snapshot hota hai — baad me Settings badalne se purana bheja quotation nahi badalta.

## 7. Pro upgrade (manual, jaan-bujh kar)
Pricing → WhatsApp button → owner UPI/QR bhejta hai → payment screenshot → owner Admin panel se +1 Month/+1 Year → user ko Pro dikhta hai. Expiry se 7 din pehle alert, khatam hone par data surakshit, Free plan.
🟡 Gap: gateway nahi, invoice nahi, activation owner ke haath me (chhote scale par theek, bade par bottleneck).

## 8. Owner admin
/admin (sirf owner email) → users table (email, plan, Pro till, is mahine quotes, joined) → +1 Month / +1 Year / Revoke, confirm dialog ke saath.

## UX principles
- Ek primary CTA har screen par; white space khula, congested nahi
- Har action par feedback: toast (bana/delete/payment), confirm (delete/revoke)
- Mobile pehle: 44px tap target, 16px input (iPhone zoom nahi), hamburger drawer
- Jo dikhe wahi mile: preview = PDF = sample
- Galti par ilzaam nahi, raasta dikhao ("Dobara check karke try kijiye")
