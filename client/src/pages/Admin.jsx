import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  isOwner,
  adminListUsers,
  adminActivatePro,
  adminRevokePro,
} from "../lib/db";

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Admin() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState(null); // { type: "success" | "error", text }
  const [busyKey, setBusyKey] = useState(null); // `${email}:${action}`

  const load = async () => {
    setLoading(true);
    try {
      setUsers(await adminListUsers());
    } catch (err) {
      setMessage({
        type: "error",
        text: `Users load nahi hue: ${err.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOwner(user)) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.email?.toLowerCase().includes(q));
  }, [users, search]);

  // UI gate only — the database RPCs enforce owner-only access.
  if (!isOwner(user)) {
    return <Navigate to="/dashboard" replace />;
  }

  const runAction = async (email, action, confirmText, fn, successText) => {
    if (!window.confirm(confirmText)) return;
    setBusyKey(`${email}:${action}`);
    setMessage(null);
    try {
      const result = await fn();
      setMessage({
        type: "success",
        text: successText(result),
      });
      await load();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setBusyKey(null);
    }
  };

  const activate = (u, months) =>
    runAction(
      u.email,
      `activate-${months}`,
      `${u.email} ko ${months === 12 ? "1 year" : "1 month"} Pro kar dein?`,
      () => adminActivatePro(u.email, months),
      (r) =>
        `${u.email} Pro ho gaya${r?.pro_until ? `, ${formatDate(r.pro_until)} tak` : ""}.`
    );

  const revoke = (u) =>
    runAction(
      u.email,
      "revoke",
      `${u.email} ka Pro band karke Free kar dein?`,
      () => adminRevokePro(u.email),
      () => `${u.email} ab Free plan par hai.`
    );

  const actionBtn =
    "px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <button
          onClick={load}
          disabled={loading}
          className="px-3 py-1.5 rounded-lg text-sm bg-slate-800 hover:bg-slate-700 transition-colors disabled:opacity-50"
        >
          Refresh
        </button>
      </div>
      <p className="text-slate-400 text-sm mb-6">
        Payment milne par customer ko yahan se Pro karo — SQL chalane ki
        zarurat nahi. Total users: {users.length}
      </p>

      {message && (
        <div
          className={`mb-4 px-4 py-3 rounded-lg text-sm ${
            message.type === "success"
              ? "bg-emerald-600/15 text-emerald-300 border border-emerald-600/40"
              : "bg-red-600/15 text-red-300 border border-red-600/40"
          }`}
        >
          {message.text}
        </div>
      )}

      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Email se search karo…"
        className="w-full mb-4 px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-600"
      />

      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-slate-400 text-sm py-10 text-center">
          {search ? "Is search se koi user nahi mila." : "Abhi koi user nahi hai."}
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-900 text-left text-slate-400">
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Plan</th>
                <th className="px-4 py-3 font-medium">Pro till</th>
                <th className="px-4 py-3 font-medium">Quotes (is mahine)</th>
                <th className="px-4 py-3 font-medium">Joined</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => {
                const busy = busyKey?.startsWith(`${u.email}:`);
                return (
                  <tr
                    key={u.email}
                    className="border-t border-slate-800 bg-slate-950 hover:bg-slate-900/60"
                  >
                    <td className="px-4 py-3 break-all">{u.email}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                          u.plan === "pro"
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {u.plan === "pro" ? "PRO" : "Free"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {u.plan === "pro" ? formatDate(u.pro_until) : "—"}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {u.quotes_this_month}
                      {u.plan !== "pro" ? " / 5" : ""}
                    </td>
                    <td className="px-4 py-3 text-slate-400">
                      {formatDate(u.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          disabled={busy}
                          onClick={() => activate(u, 1)}
                          className={`${actionBtn} bg-emerald-600 hover:bg-emerald-500 text-white`}
                        >
                          {busyKey === `${u.email}:activate-1`
                            ? "…"
                            : "+1 Month"}
                        </button>
                        <button
                          disabled={busy}
                          onClick={() => activate(u, 12)}
                          className={`${actionBtn} bg-emerald-800 hover:bg-emerald-700 text-emerald-100`}
                        >
                          {busyKey === `${u.email}:activate-12`
                            ? "…"
                            : "+1 Year"}
                        </button>
                        {u.plan === "pro" && (
                          <button
                            disabled={busy}
                            onClick={() => revoke(u)}
                            className={`${actionBtn} bg-slate-800 hover:bg-red-900 text-red-300`}
                          >
                            {busyKey === `${u.email}:revoke` ? "…" : "Revoke"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
