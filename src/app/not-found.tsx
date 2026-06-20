import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center px-6 py-24 text-center">
      <div>
        <div className="text-7xl font-extrabold text-brand-700">404</div>
        <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-slate-600">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/" className="inline-block mt-6 rounded-full bg-brand-600 text-white px-6 py-2.5 font-semibold">
          Back to home
        </Link>
      </div>
    </div>
  );
}
