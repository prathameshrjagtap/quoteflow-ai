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

  useEffect(() => {
    if (!user) return;
    fetchPlan(user.id).then(setPlanInfo).catch(() => {});
  }, [user]);

  const navClass = ({ isActive }) =>
    `block px-3 py-2 rounded-lg transition-all duration-200 ${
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
        <div className="mt-6 pt-6 border-t border-slate-800">
          {planInfo && (
            <div className="mb-3">
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                  planInfo.isPro
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-800 text-slate-300"
                }`}
              >
                {planInfo.isPro ? "PRO plan" : "Free plan"}
              </span>
              {!planInfo.isPro && (
                <p className="text-slate-400 text-xs mt-2">
                  Is mahine: {planInfo.usedThisMonth}/{planInfo.limit} quotations
                </p>
              )}
            </div>
          )}
          <p
            className="text-slate-400 text-xs truncate mb-3"
            title={user.email}
          >
            {user.email}
          </p>
          <ThemeToggle className="w-full text-left mb-2" />
          <button
            onClick={handleSignOut}
            className="w-full text-left px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-colors text-sm"
          >
            Sign Out
          </button>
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
          className="text-white p-2 rounded-lg hover:bg-slate-800"
          aria-label="Open menu"
        >
          {/* Hamburger icon */}
          <div className="w-5 h-0.5 bg-white mb-1" />
          <div className="w-5 h-0.5 bg-white mb-1" />
          <div className="w-5 h-0.5 bg-white" />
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
        className={`md:hidden fixed top-0 left-0 h-full w-72 z-50 bg-slate-900 border-r border-slate-800 p-6 flex flex-col transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <NavContent />
      </aside>
    </>
  );
}
