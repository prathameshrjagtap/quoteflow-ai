import { Link } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout";

export default function NotFound() {
  return (
    <PublicLayout>
      <section className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-6xl font-bold text-emerald-400">404</p>
        <h1 className="text-2xl font-bold mt-4">Ye page nahi mila</h1>
        <p className="text-slate-400 mt-3">
          Link purana ho sakta hai, ya page hat gaya hai.
        </p>
        <Link
          to="/"
          className="inline-block mt-8 bg-emerald-600 hover:bg-emerald-700 px-6 py-3 rounded-lg font-semibold"
        >
          Home par jao
        </Link>
      </section>
    </PublicLayout>
  );
}
