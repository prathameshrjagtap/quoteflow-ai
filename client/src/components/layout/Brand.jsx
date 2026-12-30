import { Link } from "react-router-dom";

/* QuoteFlow logo mark: a document sheet with a folded corner and
   three quotation lines, inside a rounded green tile. */
export function LogoMark({ className = "h-9 w-9" }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#047857" />
      <path
        d="M13 8h10l5 5v19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 12 32V9.5A1.5 1.5 0 0 1 13.5 8H13z"
        fill="#ffffff"
      />
      <path d="M23 8v5h5l-5-5z" fill="#a7f3d0" />
      <rect x="15.5" y="17" width="9" height="2" rx="1" fill="#047857" />
      <rect x="15.5" y="21.5" width="9" height="2" rx="1" fill="#6ee7b7" />
      <rect x="15.5" y="26" width="5.5" height="2" rx="1" fill="#047857" />
    </svg>
  );
}

export default function Brand({ dark = false, className = "" }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span
        className={`text-xl font-bold tracking-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        Quote<span className="text-emerald-700">Flow</span>
      </span>
    </Link>
  );
}
