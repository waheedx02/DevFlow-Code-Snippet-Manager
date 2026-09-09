import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a1420] px-6 text-slate-200">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
          {"</>"}
        </span>
        <span className="text-lg font-bold text-white">DevFlow</span>
      </div>

      <h1 className="mt-10 bg-gradient-to-b from-white to-slate-500 bg-clip-text text-7xl font-extrabold text-transparent md:text-8xl">
        404
      </h1>
      <h2 className="mt-4 text-xl font-semibold text-white md:text-2xl">
        Page not found
      </h2>
      <p className="mt-3 max-w-md text-center text-slate-400">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved. Check the URL, or head back to your snippets.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-[#0a1420] transition hover:bg-cyan-300"
        >
          Back to Home
        </Link>
        <Link
          href="/dashboard"
          className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
        >
          Go to Dashboard
        </Link>
      </div>

      <p className="mt-12 text-xs text-slate-600">
        Error 404 — Not Found
      </p>
    </div>
  );
}