import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchQuotes, fetchCustomers, fetchPlan, fetchAllPayments } from "../lib/db";
import StatsCard from "../components/dashboard/StatsCard";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [totalQuotes, setTotalQuotes] = useState(0);
  const [totalCustomers, setTotalCustomers] = useState(0);
  const [paidRevenue, setPaidRevenue] = useState(0);
  const [pipeline, setPipeline] = useState(0);
  const [loading, setLoading] = useState(true);
  const [planInfo, setPlanInfo] = useState(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const [quotes, customers, plan, payments] = await Promise.all([
          fetchQuotes(user.id),
          fetchCustomers(user.id),
          fetchPlan(user.id).catch(() => null),
          fetchAllPayments(user.id),
        ]);
        setPlanInfo(plan);

        setTotalQuotes(quotes.length);
        setTotalCustomers(customers.length);

        // Revenue = actual payments received (advance + balance).
        // Legacy Paid quotes with no payment rows count in full.
        const paidByQuote = {};
        for (const pay of payments) paidByQuote[pay.quote_id] = (paidByQuote[pay.quote_id] || 0) + Number(pay.amount || 0);
        let paidRevenue = 0, pipeline = 0;
        for (const q of quotes) {
          const total = Number(q.grand_total || 0);
          const paid = paidByQuote[q.id] ?? (q.status === "Paid" ? total : 0);
          paidRevenue += Math.min(paid, total);
          pipeline += Math.max(total - paid, 0);
        }

        setPaidRevenue(paidRevenue);
        setPipeline(pipeline);
      } catch (err) {
        console.error("Dashboard load failed:", err);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [user.id]);

  return (
    <>
      {/* ================= Dashboard Header ================= */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold">Dashboard</h2>
          <p className="text-slate-400 mt-2">
            Manage quotations and customers.
          </p>
        </div>

        <button
          className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg font-medium"
          onClick={() => navigate("/create-quote")}
        >
          Create Quote
        </button>
      </div>

      {planInfo && !planInfo.isPro && (
        <div className="mb-6 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-300">
            Free plan — is mahine{" "}
            <strong>
              {planInfo.usedThisMonth}/{planInfo.limit}
            </strong>{" "}
            quotations use hue.
            {planInfo.limitReached &&
              " Limit pure ho gayi hai, naya quotation agle mahine ya Pro par banega."}
          </p>
          <button
            className="bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg text-sm font-medium"
            onClick={() => navigate("/pricing")}
          >
            Pro dekho — ₹399/month
          </button>
        </div>
      )}
      {(planInfo?.expiringSoon || planInfo?.expired) && (
        <div className="mb-6 rounded-lg border border-amber-800 bg-amber-950 px-4 py-3">
          <p className="text-sm font-medium text-amber-200">
            {planInfo.expired
              ? "⚠ Pro subscription khatam ho gaya hai. Data surakshit hai, Free plan chal raha hai — renew karke unlimited quotations phir shuru karein."
              : `⏳ Pro subscription ${planInfo.daysLeft} din me khatam ho raha hai (${new Date(planInfo.proUntil).toLocaleDateString("en-IN")}). Samay par renew kar lein.`}
          </p>
        </div>
      )}
      {planInfo?.isPro && (
        <div className="mb-6 rounded-lg border border-emerald-900 bg-emerald-950 px-4 py-3">
          <p className="text-sm text-emerald-200">
            Pro plan active hai — unlimited quotations.
            {planInfo.proUntil &&
              ` Renewal date: ${new Date(planInfo.proUntil).toLocaleDateString("en-IN")}.`}
          </p>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* ================= Stats Grid ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatsCard title="Total Quotations" value={totalQuotes} />

            <StatsCard title="Customers" value={totalCustomers} />

            {/* Revenue generated only from Paid quotations */}
            <StatsCard
              title="Revenue (Paid)"
              value={`₹${paidRevenue.toLocaleString("en-IN")}`}
            />

            {/* Money still in the sales pipeline (Draft + Sent + Approved) */}
            <StatsCard
              title="Pipeline"
              value={`₹${pipeline.toLocaleString("en-IN")}`}
            />
          </div>

          {/* ================= Getting Started Card ================= */}
          {totalQuotes === 0 && (
            <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="text-xl font-semibold mb-3">
                Welcome to Quotarc 👋
              </h3>

              <p className="text-slate-400 mb-6">
                Let's create your first quotation in just a few simple steps.
              </p>

              <ol className="space-y-3 text-slate-300 list-decimal list-inside">
                <li>Create your first quotation.</li>
                <li>Download or print the PDF.</li>
                <li>Send it to your customer.</li>
                <li>Update the quote status as work progresses.</li>
                <li>Track your revenue and pipeline from the Dashboard.</li>
              </ol>

              <button
                onClick={() => navigate("/create-quote")}
                className="mt-6 bg-emerald-600 hover:bg-emerald-700 px-5 py-3 rounded-lg font-medium transition-colors"
              >
                Create Your First Quote
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
