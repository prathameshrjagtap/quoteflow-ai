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
  const [recentQuotes, setRecentQuotes] = useState([]);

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
        setRecentQuotes(quotes.slice(0, 5));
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
            Your quotations, customers and payments at a glance.
          </p>
        </div>

        <button
          className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg font-medium"
          onClick={() => navigate("/create-quote")}
        >
          + New Quote
        </button>
      </div>

      {planInfo && !planInfo.isPro && (
        <div className="plan-banner mb-6 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            Free plan —{" "}
            <strong>
              {planInfo.usedThisMonth}/{planInfo.limit}
            </strong>{" "}
            quotations used this month.
            {planInfo.limitReached &&
              " You have reached the limit. New quotations will start next month, or upgrade to Pro."}
          </p>
          <button
            className="bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg text-sm font-medium"
            onClick={() => navigate("/pricing")}
          >
            See Pro — ₹399/month
          </button>
        </div>
      )}
      {(planInfo?.expiringSoon || planInfo?.expired) && (
        <div className="plan-banner mb-6 px-4 py-3">
          <p className="text-sm font-medium">
            {planInfo.expired
              ? "⚠ Your Pro subscription has ended. Your data is safe and the Free plan is active — renew to get unlimited quotations again."
              : `⏳ Your Pro subscription ends in ${planInfo.daysLeft} days (${new Date(planInfo.proUntil).toLocaleDateString("en-IN")}). Please renew in time.`}
          </p>
        </div>
      )}
      {planInfo?.isPro && (
        <div className="plan-banner mb-6 px-4 py-3">
          <p className="text-sm">
            ✨ Pro plan active — unlimited quotations.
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
            <StatsCard title="Total Quotations" value={totalQuotes} sub="All quotations you have made" />

            <StatsCard title="Customers" value={totalCustomers} sub="Saved in your account" />

            {/* Revenue generated only from Paid quotations */}
            <StatsCard
              title="Revenue (Paid)"
              value={`₹${paidRevenue.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              sub="Money actually received"
            />

            {/* Money still in the sales pipeline (Draft + Sent + Approved) */}
            <StatsCard
              title="Pipeline (Balance Due)"
              value={`₹${pipeline.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              sub="Still to be received"
            />
          </div>

          {/* ================= Recent Quotations ================= */}
          {recentQuotes.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Recent Quotations</h3>
                <button
                  onClick={() => navigate("/quotes")}
                  className="text-sm font-semibold text-emerald-700 hover:underline"
                >
                  View all
                </button>
              </div>
              <div className="space-y-3">
                {recentQuotes.map((q) => (
                  <div
                    key={q.id}
                    onClick={() => navigate(`/quotes/${q.id}`)}
                    className="quote-row flex items-center justify-between gap-3 px-4 py-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{q.customer_name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {q.quote_number} ·{" "}
                        {new Date(q.created_at).toLocaleDateString("en-IN", {
                          day: "numeric", month: "short", year: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          q.status === "Paid" ? "status-paid"
                          : q.status === "Partially Paid" ? "status-partial"
                          : q.status === "Approved" ? "status-approved"
                          : q.status === "Sent" ? "status-sent"
                          : "status-draft"
                        }`}
                      >
                        {q.status || "Draft"}
                      </span>
                      <p className="font-bold text-right">
                        ₹{Number(q.grand_total).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= Getting Started Card ================= */}
          {totalQuotes === 0 && (
            <div className="quote-row mt-8 p-6">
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
