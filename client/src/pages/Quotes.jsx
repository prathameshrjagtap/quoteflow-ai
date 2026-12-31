import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchQuotes, updateQuoteStatus, deleteQuote, fetchSettings } from "../lib/db";
import { normalizeSettings } from "../lib/normalizeSettings";
import { quoteSummary, whatsappUrl, copyText } from "../lib/share";
import { useToast } from "../components/Toast";

const STATUS_OPTIONS = ["All", "Draft", "Sent", "Approved", "Partially Paid", "Paid"];

const DATE_OPTIONS = [
  { label: "All Time", value: "all" },
  { label: "Today", value: "today" },
  { label: "Last 7 Days", value: "7days" },
  { label: "Last 30 Days", value: "30days" },
  { label: "Last 90 Days", value: "90days" },
];

export default function Quotes() {
  const { user } = useAuth();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFilter, setDateFilter] = useState("all");
  const [companyName, setCompanyName] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const navigate = useNavigate();
  const toast = useToast();

  useEffect(() => {
    loadQuotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadQuotes = async () => {
    try {
      setLoading(true);
      const data = await fetchQuotes(user.id);
      setQuotes(data);
      try {
        const s = await fetchSettings(user.id);
        setCompanyName(normalizeSettings(s)?.companyName || "");
      } catch {
        // company name is optional for share messages
      }
    } catch (err) {
      setError("Failed to load quotes.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (quote) => {
    if (!window.confirm(`Delete ${quote.quote_number || "this quotation"} (${quote.customer_name})? This cannot be undone.`)) return;
    try {
      await deleteQuote(quote.id);
      setQuotes((prev) => prev.filter((q) => q.id !== quote.id));
      toast("Quotation deleted.");
    } catch {
      toast("Could not delete. Please try again.", "error");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateQuoteStatus(id, status);
      setQuotes((prev) =>
        prev.map((q) => (q.id === id ? { ...q, status } : q))
      );
      toast(`Status updated to "${status}".`);
    } catch {
      toast("Could not update the status.", "error");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Paid": return "status-paid";
      case "Partially Paid": return "status-partial";
      case "Approved": return "status-approved";
      case "Sent": return "status-sent";
      default: return "status-draft";
    }
  };

  const getDateThreshold = () => {
    const now = new Date();
    switch (dateFilter) {
      case "today": {
        const start = new Date(now);
        start.setHours(0, 0, 0, 0);
        return start;
      }
      case "7days": return new Date(now - 7 * 24 * 60 * 60 * 1000);
      case "30days": return new Date(now - 30 * 24 * 60 * 60 * 1000);
      case "90days": return new Date(now - 90 * 24 * 60 * 60 * 1000);
      default: return null;
    }
  };

  const filteredQuotes = useMemo(() => {
    const term = search.trim().toLowerCase();
    const dateThreshold = getDateThreshold();

    return quotes.filter((quote) => {
      if (term) {
        const nameMatch = quote.customer_name.toLowerCase().includes(term);
        const emailMatch = quote.customer_email.toLowerCase().includes(term);
        const numberMatch = (quote.quote_number || "").toLowerCase().includes(term);
        if (!nameMatch && !emailMatch && !numberMatch) return false;
      }
      if (statusFilter !== "All" && (quote.status || "Draft") !== statusFilter)
        return false;
      if (dateThreshold && new Date(quote.created_at) < dateThreshold)
        return false;
      return true;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quotes, search, statusFilter, dateFilter]);

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setDateFilter("all");
  };

  const hasActiveFilters =
    search.trim() !== "" || statusFilter !== "All" || dateFilter !== "all";

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-400 bg-red-950/40 border border-red-800 rounded-xl p-6">
        {error}
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold">Saved Quotes</h2>
          <p className="text-slate-400 mt-2">All your quotations in one place.</p>
        </div>
        <button
          onClick={() => navigate("/create-quote")}
          className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg font-medium"
        >
          + New Quote
        </button>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-2 mb-4">
        {STATUS_OPTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`filter-tab ${statusFilter === s ? "filter-tab-active" : ""}`}
          >
            {s} ({s === "All" ? quotes.length : quotes.filter((q) => (q.status || "Draft") === s).length})
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 mb-6">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="Search by customer name, email or quote number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          />
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
          >
            {DATE_OPTIONS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="btn-outline"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Result count */}
      <p className="text-slate-500 text-sm mb-4">
        {hasActiveFilters
          ? `${filteredQuotes.length} of ${quotes.length} quotation(s) shown`
          : `${quotes.length} quotation(s) saved`}
      </p>

      {/* List */}
      {/* Empty State */}
      {quotes.length === 0 ? (
        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 text-center">
          <h3 className="text-2xl font-semibold mb-3">
            No quotations yet
          </h3>

          <p className="text-slate-400 max-w-md mx-auto">
            Create your first quotation, export it as a PDF, send it to your client,
            then update its status as it progresses through your sales pipeline.
          </p>

          <button
            onClick={() => navigate("/create-quote")}
            className="mt-6 bg-emerald-600 hover:bg-emerald-700 px-5 py-3 rounded-lg font-medium transition-colors"
          >
            Create Your First Quote
          </button>

        </div>
      ) : filteredQuotes.length === 0 ? (
        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 text-center">
          <p className="text-slate-400">No quotes match your filters.</p>
          <button
            onClick={clearFilters}
            className="mt-4 text-emerald-400 hover:text-emerald-300 text-sm underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredQuotes.map((quote) => (
            <div
              key={quote.id}
              onClick={() => navigate(`/quotes/${quote.id}`)}
              className="quote-row p-4 cursor-pointer"
            >
              {/* Top row: name + status badge, amount right */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap min-w-0">
                  <h3 className="text-lg font-semibold truncate">
                    {quote.customer_name}
                  </h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                      quote.status || "Draft"
                    )}`}
                  >
                    {quote.status || "Draft"}
                  </span>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold">
                    ₹{Number(quote.grand_total).toLocaleString("en-IN",{minimumFractionDigits:2})}
                  </p>
                  <p className="text-slate-500 text-xs">Total amount</p>
                </div>
              </div>

              <p className="text-slate-400 text-sm mt-1">{quote.customer_email}</p>
              <p className="text-slate-500 text-xs mt-0.5">
                {quote.quote_number} · {new Date(quote.created_at).toLocaleDateString("en-IN", {
                  day: "numeric", month: "short", year: "numeric",
                })}
              </p>

              {/* Actions row */}
              <div
                className="flex flex-wrap gap-2 mt-3"
                onClick={(e) => e.stopPropagation()}
              >
                <select
                  value={quote.status || "Draft"}
                  onChange={(e) => handleStatusChange(quote.id, e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="Draft">Draft</option>
                  <option value="Sent">Sent</option>
                  <option value="Approved">Approved</option>
                  <option value="Partially Paid">Partially Paid</option>
                  <option value="Paid">Paid</option>
                </select>
                <a
                  href={whatsappUrl(
                    quote.customer_phone,
                    quoteSummary(quote, companyName)
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  WhatsApp
                </a>
                <button
                  onClick={async () => {
                    const ok = await copyText(quoteSummary(quote, companyName));
                    if (ok) {
                      setCopiedId(quote.id);
                      setTimeout(() => setCopiedId(null), 2000);
                    }
                  }}
                  className="bg-slate-700 hover:bg-slate-600 transition-colors px-4 py-2 rounded-lg text-sm"
                >
                  {copiedId === quote.id ? "Copied ✓" : "Copy"}
                </button>
                <button
                  onClick={() => handleDelete(quote)}
                  className="btn-danger-outline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
