import PublicLayout from "../components/layout/PublicLayout";

function LegalPage({ title, sections }) {
  return (
    <PublicLayout>
      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{title}</h1>
        <p className="text-slate-500 text-sm mt-2">Aakhri update: December 2026</p>
        <div className="mt-12 space-y-10 text-slate-700 leading-relaxed">
          {sections.map(([heading, text]) => (
            <div key={heading}>
              <h2 className="text-xl font-bold text-slate-900">{heading}</h2>
              <p className="mt-3">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicLayout>
  );
}

export function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["Hum kya data rakhte hain", "Aapka email, company details (naam, logo, aur GSTIN agar hai to) aur aapke banaye quotations aur customers ki jaankari. Bas itna hi — jo app chalane ke liye zaruri hai."],
        ["Data ka istemal", "Aapka data sirf aapko app ki service dene ke liye use hota hai. Hum aapka data kisi teesri party ko bechte ya share nahi karte."],
        ["Data kahan rakha hai", "Data Supabase (secure cloud database) par rakha hai. Har user ka data sirf usi user ko dikhta hai — dusra koi user aapke quotations nahi dekh sakta."],
        ["Aapke adhikar", "Aap kabhi bhi apne quotations aur customers delete kar sakte hain. Account band karne par aapka data delete kar diya jayega — iske liye humein message karein."],
        ["Cookies", "Hum sirf login session ke liye zaruri storage use karte hain. Koi advertising ya tracking cookies nahi hain."],
        ["Data kitne samay tak rakha jata hai", "Aapka data tab tak rakha jata hai jab tak aapka account chalu hai. Account band karne ki request par aapka data delete kar diya jayega."],
        ["Sampark", "Privacy se juda koi sawaal ho to humein rezynetech@gmail.com par email karein, ya site par diye gaye WhatsApp number par message karein."],
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      sections={[
        ["Service", "QuoteFlow quotation banane, PDF download karne aur payment status track karne ka tool hai. Ye accounting ya tax advice nahi deta — GST rates aur amounts ki sahi jaankari bharna aapki zimmedari hai."],
        ["Account", "Account ki suraksha aapki zimmedari hai. Apna password kisi ke saath share na karein."],
        ["Free aur Pro plan", "Free plan me har mahine 5 quotations milte hain. Pro plan ₹399/mahina ya ₹2,999/saal hai, UPI payment par activate hota hai. Plan ki fees wapas nahi hoti, lekin aap kabhi bhi renew na karke band kar sakte hain."],
        ["Sahi istemal", "App ka istemal kisi galat ya gair-kanooni kaam ke liye na karein. Dusre ke data tak pahunchne ki koshish karne par account band ho sakta hai."],
        ["Zimmedari ki seema", "Hum service ko hamesha chalu rakhne ki poori koshish karte hain, lekin kisi technical kharabi se hue nuksan ke liye hum zimmedar nahi honge. Apne mahatvapurna quotations ka PDF apne paas bhi rakhein."],
        ["Pro activation aur support", "UPI payment ke baad apna registered email WhatsApp par bhej dein — aapka Pro plan activate kar diya jayega. Support ke liye rezynetech@gmail.com par email karein."],
        ["Sampark", "In sharton se juda koi sawaal ho to humein rezynetech@gmail.com par email karein, ya site par diye gaye WhatsApp number par message karein."],
      ]}
    />
  );
}
