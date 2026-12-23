import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-navy-hero flex min-h-screen flex-col items-center justify-center px-4 text-center text-white">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-2xl shadow-blue-600/30">
        <Compass className="h-8 w-8 text-white" />
      </div>
      <p className="mt-6 font-mono text-sm font-semibold text-cyan-300">404 · PAGE NOT FOUND</p>
      <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">
        Let&apos;s Get You Back On Track
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-300">
        The page or software product you&apos;re looking for may have moved or been renamed.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/products"
          className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/18"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
