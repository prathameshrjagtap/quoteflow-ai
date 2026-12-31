# 08 — AI Guardrails & Rules

## AI feature ki haalat: BAND hai ✅ (jaan-bujh kar)
- `client/src/lib/ai.js` me disabled stubs hain, UI me AI nahi dikhta, naam se "AI" hata diya gaya (QuoteFlow AI → Quotarc)
- Kaaran: free tier, zero investment, aur browser me API key rakhna suraksha khatra hai
- Agar AI kabhi aaye (price suggestion, summary): sirf server/Edge Function se, key kabhi browser me nahi, user ka data training ke liye nahi, suggestion hamesha editable, galat rate ki zimmedari saaf likhi ho

## Content ke niyam (reels, ad, site)
- AI-generated photorealistic image/video aur realistic AI voice par **AI label** har platform par: Instagram/Facebook app me owner lagata hai, Pinterest "AI-Modified", YouTube altered-content disclosure Yes
- Viral structure borrow karo, kisi ka script/format copy nahi (aggregator rule se recommendation ja sakti hai)
- Design AI-made nahi lagna chahiye, wording AI jaisi nahi sunni chahiye — plain, human, specific
- Sample/guide/ad me jo dikhe, tool me wahi mile; nakli testimonial/logo kabhi nahi (anime logo wala sample hata diya gaya tha)

## Product rules (owner ke standing niyam)
1. Idea asal pain point se aaye, quality har ship me, competition/price/features/ease-of-use pehle check
2. Zero investment; ₹2,000 reserve kabhi risk nahi (trading/gambling/MLM/ads/courses nahi)
3. Publish/schedule/price se pehle owner ki approval exact content par
4. Client outreach personal, approve/send owner ke haath me; bulk spam nahi; meeting/travel nahi
5. Public contact sirf approved channels (WhatsApp + support email); calling number private
6. Sales/views low ho to diagnose karke approach badlo, wahi dohrao mat
7. Customer data: amounts/documents hi, kabhi login nahi; setup 3 working days me

## Muse (assistant) ke liye rules
- Patch owner ke asal code par, apply-test karke; SQL pehle, idempotent
- Live verify kiye bina "pass" mat bolo; jo test nahi hua wo saaf bolo
- Owner ki galti nahi to apni galti seedha mano
- Har reel: Instagram + Facebook + YouTube (product reel par Pinterest bhi), YouTube kabhi mat bhoolo
