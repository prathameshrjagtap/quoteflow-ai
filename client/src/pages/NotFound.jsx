import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

export default function NotFound() {
  return (
    <PublicLayout>
      <section className="max-w-3xl mx-auto px-4 py-24 sm:py-32 text-center">
        <p className="text-6xl font-bold text-emerald-700">404</p>
        <h1 className="text-2xl font-bold mt-4">This page was not found</h1>
        <p className="text-slate-600 mt-3">
          The link may be old, or the page may have been removed.
        </p>
        <Link
          to="/"
          className="inline-block mt-8 bg-emerald-700 hover:bg-emerald-800 text-white px-7 py-3.5 rounded-xl font-semibold"
        >
          Go to the home page
        </Link>
      </section>
    </PublicLayout>
  );
}
