# 04 — UI Design System

Audit score (30 Dec 2026): **7.5/10** — professional MVP. Owner ka niyam: design AI-made nahi lagna chahiye.

## Brand
- Naam: **Quotarc** (Quot + arc), tagline "professional quotation PDF in 2 minutes" / "quotation PDF, sirf 2 minute me"
- Logo: green tile par document-sheet geometric mark, code se bana (koi stock/anime nahi). Wordmark me "arc" green.
- Naam ka risk: Quotara naam ka quoting software paas hai; domain/handle/trademark final check baki ❌

## Theme — alag schemes (owner ki seekh)
Light aur dark **alag colour schemes** hain, dark ko halka karna galti thi. CSS variables se dono palette: background, surface, border, text, muted, accent, soft highlight, shadow scale.
- Light (default): off-white background, safed cards, emerald accent, naram hari-si shadow
- Dark: gehra green-tinted slate, safed text, gehri shadow
- Toggle: pill switch, ghumta knob ☀️/🌙, label, choice localStorage me yaad
- **Quotation preview/PDF hamesha safed**, dono theme me

## Status colours (dono theme me alag shade, safed text)
| Status | Rang |
|---|---|
| Draft | Slate/grey |
| Sent | Amber |
| Approved | Blue |
| Partially Paid | Teal |
| Paid | Emerald |

## Components
- Buttons: lift + press animation, hover shadow; primary emerald, danger red, WhatsApp green
- Cards: border + shadow, hover par shadow badhti hai
- Inputs: label upar, focus par accent ring, mobile 16px font, 44px height
- Avatar menu: gol avatar (email ka pehla akshar) + plan; click par menu (poora email, usage, Sign Out), bahar click par band. Poora email sidebar me nahi dikhta.
- Toasts: safalta/galti ke saaf message
- Floating Add Item bar: count + live total + Add button, print me gayab
- Footer (public): dark multi-column — Product, Support (WhatsApp/email), Legal, copyright

## Type & spacing
- System sans, bade headline, chhota muted text (contrast 🟡: halke slate text kuch jagah kamzor)
- Landing sections py-20/24 white space; hero me sample card (SAMPLE badge, tilt nahi)
- Rakam Indian format: ₹2,89,690.00

## Mobile rules
- 320px se tablet tak; sidebar hamburger drawer (85% se zyada chauda nahi)
- Tables apne box me side-scroll, page nahi phat-ta
- Actions wrap/grid, kuch card se bahar nahi
- 🟡 Baki polish: header overlap, kuch input chaudi, admin table (owner ke phone screenshot se mile, ek-ek karke fix)

## Accessibility 🟡
Focus outline hai, reduced-motion respect hai; aria labels kam hain, keyboard/screen-reader kamzor — backlog me hai.
