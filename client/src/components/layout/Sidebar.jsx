import { useEffect, useState } from "react";
import { LogoMark } from "./Brand";
import ThemeToggle from "./ThemeToggle";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { fetchPlan, isOwner } from "../../lib/db";

export default function Sidebar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [planInfo, setPlanInfo] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetchPlan(user.id).then(setPlanInfo).catch(() => {});
  }, [user]);

  const navClass = ({ isActive }) =>
    `block px-3 py-3 md:py-2 rounded-lg transition-all duration-200 ${
      isActive
        ? "bg-emerald-600 shadow-lg shadow-emerald-600/20 text-white font-semibold"
        : "text-slate-300 hover:bg-slate-800 hover:text-emerald-400"
    }`;

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  const close = () => setMobileOpen(false);

  const NavContent = () => (
    <>
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-2.5"><LogoMark /><h1 className="text-2xl font-bold">Quot<span className="text-emerald-400">arc</span></h1></div>
        {/* Close button — mobile only */}
        <button
          onClick={close}
          className="md:hidden text-slate-400 hover:text-white p-1"
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      <nav className="space-y-2 flex-1" onClick={close}>
        <NavLink to="/dashboard" className={navClass} end>
          Dashboard
        </NavLink>
        <NavLink to="/create-quote" className={navClass}>
          Create Quote
        </NavLink>
        <NavLink to="/quotes" className={navClass}>
          Quotes
        </NavLink>
        <NavLink to="/customers" className={navClass}>
          Customers
        </NavLink>
        <NavLink to="/settings" className={navClass}>
          Settings
        </NavLink>
        {isOwner(user) && (
          <NavLink to="/admin" className={navClass}>
            Admin
          </NavLink>
        )}
      </nav>

      {user && (
        <div className="mt-6 pt-6 border-t border-slate-800 relative">
          {(planInfo?.expiringSoon || planInfo?.expired) && (
            <p className="mb-3 rounded-lg border border-amber-700 bg-amber-950 px-2.5 py-2 text-xs font-medium text-amber-200">
              {planInfo.expired
                ? "⚠ Pro plan khatam ho gaya hai — Free plan chal raha hai. Renew ke liye WhatsApp karein."
                : `⏳ Pro plan ${planInfo.daysLeft} din me khatam ho raha hai. Renew ke liye WhatsApp karein.`}
            </p>
          )}
          <ThemeToggle className="mb-3" />
          <button type="button" onClick={() => setMenuOpen(!menuOpen)}
            aria-haspopup="menu" aria-expanded={menuOpen} title={user.email}
            className="avatar-btn flex items-center gap-3 w-full px-2 py-2 rounded-xl hover:bg-slate-800 text-left">
            <span className="h-10 w-10 rounded-full bg-emerald-600 text-white grid place-items-center font-bold text-lg flex-none">
              {(user.email || "?")[0].toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold truncate">{(user.email || "").split("@")[0]}</span>
              <span className="block text-xs text-slate-400">{planInfo?.isPro ? "Pro plan" : "Free plan"} ▾</span>
            </span>
          </button>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
              <div role="menu" className="avatar-menu absolute bottom-full left-0 mb-2 w-64 rounded-xl p-4 z-50">
                <p className="text-sm font-semibold break-all">{user.email}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {planInfo?.isPro ? "Pro plan" : `Free plan · Is mahine: ${planInfo?.usedThisMonth ?? 0}/${planInfo?.limit ?? 5} quotations`}
                </p>
                <button onClick={handleSignOut}
                  className="mt-3 w-full text-left px-3 py-2 rounded-lg text-red-500 hover:bg-slate-800 text-sm font-medium">
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );

  return (
    <>
      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex w-60 bg-slate-900 border-r border-slate-800 p-6 flex-col shrink-0">
        <NavContent />
      </aside>

      {/* ── Mobile top bar ── */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2"><LogoMark className="h-8 w-8" /><h1 className="text-lg font-bold">Quot<span className="text-emerald-400">arc</span></h1></div>
        <button
          onClick={() => setMobileOpen(true)}
          className="text-white p-2 min-w-11 min-h-11 rounded-lg hover:bg-slate-800"
          aria-label="Open menu"
        >
          {/* Hamburger icon */}
          <div className="hamburger-line w-5 h-0.5 mb-1" />
          <div className="hamburger-line w-5 h-0.5 mb-1" />
          <div className="hamburger-line w-5 h-0.5" />
        </button>
      </div>

      {/* ── Mobile drawer overlay ── */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 bg-black/60"
          onClick={close}
        />
      )}

      {/* ── Mobile drawer ── */}
      <aside
        className={`md:hidden fixed top-0 left-0 h-full w-[min(18rem,85vw)] z-50 bg-slate-900 border-r border-slate-800 p-6 flex flex-col transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavContent />
      </aside>
    </>
  );
}
