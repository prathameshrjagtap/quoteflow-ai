# 10 — Testing Runbook

Niyam: jo test nahi hua, use pass mat bolo. Har batch ke baad live verify, test data saaf karo.

## Har release se pehle (15 minute)
1. **Build:** `npm run build` pass; patch `git apply --check` owner ke asal code par
2. **Repo:** patch file commit nahi hui, `git status` saaf
3. **Deploy:** Vercel live, landing khulti hai, naam/tagline sahi
4. **Auth:** galat login par generic message; sahi login dashboard; logout
5. **Core flow:** test quotation banao (items, GST, terms) → preview safed, total haath se milao → WhatsApp link sahi number/message → test quote delete, counts wapas
6. **Payment:** ₹2,000 quote → ₹500 advance = Partially Paid, balance ₹1,500 → ₹1,500 = Paid → PDF receipt block
7. **Theme:** light default, dark toggle, reload par choice yaad, preview dono me safed
8. **Mobile (asli phone):** hamburger dikhta hai, drawer khulta/band hota hai, inputs poori chaudi, floating bar fields nahi dhakta, Delete card ke andar

## Hafta me ek baar
- Admin panel: users, plan, counts sahi; buttons test account par hi
- Free limit: test Free user se 6th quote block hota hai
- Sample PDF + user guide site se khulte hain, branding Quotarc
- Pricing/privacy/terms, footer links, WhatsApp/email sahi
- Dusre account ka quote URL khol kar dekho — nahi khulna chahiye

## Edge cases (seekhe hue)
- 15–20 items: Enter-to-add, auto-focus, floating bar count/total
- Bina GST (0%), GSTIN khaali; badi rakam Indian format
- Overpayment entry: DB rokta hai, saaf error
- Subscription expiry alert 7 din pehle; khatam hone par data surakshit
- Email confirm na aaye: resend kaam karta hai, spam guidance dikhti hai
- Logo: bada/SVG file reject, sahi logo PDF me saaf
- Delete confirm dialog; galti se delete na ho

## Test data niyam
- Test quote/customer naam me "Test" saaf likho, kaam ke baad delete karo
- Owner ke asal data ko kabhi delete/edit mat karo
- Payment/status test sirf test quote par

## Bug mile to
Screenshot + kya kiya tha + kya hona chahiye tha. Fix chhota rakho, ek baar me ek, live verify karke band karo. Sales/views low ho to numbers ke saath diagnose karo, approach badlo.
