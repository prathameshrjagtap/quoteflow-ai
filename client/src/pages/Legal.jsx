import PublicLayout from "../components/layout/PublicLayout";

function LegalPage({ title, sections }) {
  return (
    <PublicLayout>
      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">{title}</h1>
        <p className="text-slate-500 text-sm mt-2">Last updated: December 2026</p>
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
        ["What data we keep", "Your email, your company details (name, logo, and GSTIN if you have one), and the quotations and customer details you create. That is all — only what is needed to run the app."],
        ["How your data is used", "Your data is used only to provide the app service to you. We do not sell or share your data with any third party."],
        ["Where data is stored", "Data is stored on Supabase (a secure cloud database). Every user can see only their own data — no other user can see your quotations."],
        ["Your rights", "You can delete your quotations and customers at any time. If you close your account, your data will be deleted — message us to request this."],
        ["Cookies", "We use only the storage needed for your login session. There are no advertising or tracking cookies."],
        ["How long data is kept", "Your data is kept while your account is active. When you ask us to close your account, your data will be deleted."],
        ["Contact", "For any privacy question, email us at rezynetech@gmail.com, or message us on the WhatsApp number given on this site."],
      ]}
    />
  );
}

export function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      sections={[
        ["Service", "Quotarc is a tool for making quotations, downloading PDFs and tracking payment status. It does not provide accounting or tax advice — entering correct GST rates and amounts is your responsibility."],
        ["Account", "Keeping your account secure is your responsibility. Do not share your password with anyone."],
        ["Free and Pro plans", "The Free plan includes 5 quotations every month. The Pro plan is ₹399/month or ₹2,999/year and is activated after UPI payment. Plan fees are not refundable, but you can stop at any time by not renewing."],
        ["Fair use", "Do not use the app for any wrong or unlawful purpose. Trying to access another user's data may lead to your account being closed."],
        ["Limitation of liability", "We try our best to keep the service running at all times, but we are not responsible for losses caused by technical problems. Please also keep PDFs of your important quotations with you."],
        ["Pro activation and support", "After your UPI payment, send your registered email on WhatsApp — your Pro plan will be activated. For support, email rezynetech@gmail.com."],
        ["Contact", "For any question about these terms, email us at rezynetech@gmail.com, or message us on the WhatsApp number given on this site."],
      ]}
    />
  );
}
