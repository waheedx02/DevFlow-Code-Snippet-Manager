"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Show, UserButton } from "@clerk/nextjs";
import { ArrowRight, Code2, Sparkles, Zap } from "lucide-react";

const features = [
  {
    title: "Instant Search",
    description:
      "Find any snippet in milliseconds with full-text search across your entire library.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
      </svg>
    ),
  },
  {
    title: "Tags & Filters",
    description:
      "Organize snippets by language, project, or topic and filter them with one click.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h13l5 5-5 5H3V4z M3 14h18 M3 19h10" />
      </svg>
    ),
  },
  {
    title: "Markdown Support",
    description:
      "Write snippets with rich Markdown formatting so context travels with your code.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3m8-6l4 3-4 3M13 5l-2 14" />
      </svg>
    ),
  },
  {
    title: "Write Once, Reuse Everywhere",
    description:
      "Store your most useful code once and instantly access it from any project.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h6v6H4V4zm10 10h6v6h-6v-6zm0-10l6 6-6 6" />
      </svg>
    ),
  },
  {
    title: "Personal Library",
    description:
      "Your snippets are yours — a private, organized library that grows with you.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
      </svg>
    ),
  },
  {
    title: "Recent Activity",
    description:
      "Jump straight back into your latest snippets with a smart recents view.",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" />
      </svg>
    ),
  },
];

/** Compact icon set used only inside the dashboard preview mockup. */
const previewIcons = {
  home: (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 11l9-7 9 7M5 10v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9" />
    </svg>
  ),
  file: (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1zM14 3v5h5" />
    </svg>
  ),
  spark: (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />
    </svg>
  ),
  search: (
    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
    </svg>
  ),
  sliders: (
    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h10M4 18h6M18 18h2M14 6h6M8 3v6M16 15v6" />
    </svg>
  ),
  arrowUpRight: (
    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M8 7h9v9" />
    </svg>
  ),
  plus: (
    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
    </svg>
  ),
};

function DashboardPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of the DevFlow dashboard, showing the snippet library with search, filters, and an empty state ready for a first snippet"
      className="relative"
    >
      {/* soft ambient glow behind the frame */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-cyan-400/10 blur-3xl" />

      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0d1b2a] shadow-2xl shadow-cyan-500/10"
      >
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-800 bg-[#0a1420] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="ml-2 rounded-md bg-[#0d1b2a] px-2.5 py-1 text-[11px] text-slate-500">
            app.devflow.dev/dashboard
          </span>
        </div>

        <div className="flex">
          {/* sidebar */}
          <div className="hidden w-[124px] flex-col border-r border-slate-800/80 bg-[#0a1420] p-3 sm:flex">
            <div className="flex items-center gap-1.5 px-1 text-[13px] font-bold text-white">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-cyan-400/10 text-[8px] font-bold text-cyan-400">
                {"</>"}
              </span>
              DevFlow
            </div>

            <div className="mt-3 rounded-full bg-cyan-400 px-2.5 py-1.5 text-center text-[10px] font-semibold text-[#0a1420]">
              + Create
            </div>
            <div className="mt-1.5 rounded-full border border-slate-700 px-2.5 py-1 text-center text-[9.5px] text-slate-400">
              2 snippets
            </div>

            <div className="mt-3 space-y-0.5">
              <div className="flex items-center gap-1.5 rounded-lg bg-cyan-400/10 px-2 py-1.5 text-[10.5px] font-medium text-cyan-300">
                {previewIcons.home}
                Home
              </div>
              <div className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10.5px] text-slate-400">
                {previewIcons.file}
                My Snippets
              </div>
            </div>

            <div className="mt-auto flex items-center gap-1.5 border-t border-slate-800/80 pt-2.5">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-white">
                D
              </span>
              <p className="truncate text-[9.5px] font-medium text-slate-400">Your workspace</p>
            </div>
          </div>

          {/* main panel */}
          <div className="flex-1 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-400/10 text-cyan-400">
                {previewIcons.spark}
              </span>
              <h3 className="text-[15px] font-bold text-white">Code Snippets</h3>
            </div>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-400">
              Store, organize, and instantly access your most useful code.
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-[#0a1420]">
                {previewIcons.plus} New Snippet
              </span>
              <span className="flex items-center gap-1 rounded-full border border-slate-700 px-2.5 py-1 text-[10px] font-medium text-slate-300">
                {previewIcons.arrowUpRight} View All
              </span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <div className="flex flex-1 items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0a1420] px-2.5 py-1.5 text-slate-600">
                {previewIcons.search}
                <span className="text-[10px]">Search your snippets</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg border border-slate-700 px-2 py-1.5 text-[9.5px] text-slate-300">
                {previewIcons.sliders} Filters
              </div>
            </div>

            <div className="mt-2.5">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[9.5px] font-semibold text-[#0a1420]">
                All
              </span>
            </div>

            <div className="mt-4 flex h-[74px] items-center justify-center rounded-xl border border-dashed border-slate-700/70">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-400">
                {previewIcons.plus}
              </span>
            </div>
          </div>
        </div>

        {/* fade to suggest more content continues below, like the real empty state */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0d1b2a] to-transparent" />
      </div>
    </div>
  );
}

export default function LandingPage() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a1420] text-slate-200">
      {/* ── Navbar ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-[#0a1420]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400/10 text-sm font-bold text-cyan-400">
              {"</>"}
            </span>
            <span className="text-lg font-bold text-white">DevFlow</span>
          </Link>

          {/* App links shown only when signed in */}
          <Show when="signed-in">
            <div className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
              <Link href="/dashboard" className="transition hover:text-white">Dashboard</Link>
              <Link href="/add" className="transition hover:text-white">Add Snippet</Link>
              <Link href="/my-snippets" className="transition hover:text-white">My Snippets</Link>
            </div>
          </Show>

          {/* Marketing links shown only when signed out */}
          <Show when="signed-out">
            <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
              <a href="#features" className="transition hover:text-white">Features</a>
              <a href="#how-it-works" className="transition hover:text-white">How it works</a>
            </div>
          </Show>

          <div className="flex items-center gap-3">
            <Show when="signed-out">
              <Link
                href="/sign-in"
                className="rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:text-white"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#0a1420] transition hover:bg-cyan-300"
              >
                Get started
              </Link>
            </Show>
            <Show when="signed-in">
              <Link
                href="/dashboard"
                className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#0a1420] transition hover:bg-cyan-300"
              >
                Dashboard
              </Link>
              <UserButton />
            </Show>
          </div>
        </nav>
      </header>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-16 md:pb-24 md:pt-28">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] overflow-hidden">
          <div className="absolute left-1/2 top-[-200px] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[120px]" />
          <div className="absolute left-[20%] top-[100px] h-[300px] w-[400px] rounded-full bg-blue-500/5 blur-[100px]" />
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 px-3 py-1.5 text-xs font-medium text-cyan-300 shadow-lg shadow-cyan-400/5">
              <Sparkles className="h-3.5 w-3.5" />
              Built for developers who reuse code
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </span>
            <h1 className="mt-6 text-xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
              Your Code Snippets Manager
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
              DevFlow helps you store, organize, and instantly access your most
              useful code snippets. Write once, reuse everywhere with a lightning-fast, developer-first experience.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
              <Show when="signed-out">
                <Link
                  href="/sign-up"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-6 py-3 font-semibold text-[#0a1420] shadow-lg shadow-cyan-400/25 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-400/30 sm:w-auto"
                >
                  <Zap className="h-4 w-4" />
                  Get started free
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/sign-in"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/30 px-6 py-3 font-semibold text-slate-200 backdrop-blur-sm transition-all hover:border-slate-600 hover:bg-slate-800/50 hover:text-white sm:w-auto"
                >
                  <Code2 className="h-4 w-4" />
                  Sign in
                </Link>
              </Show>
              <Show when="signed-in">
                <Link
                  href="/dashboard"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-cyan-300 px-6 py-3 font-semibold text-[#0a1420] shadow-lg shadow-cyan-400/25 transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-400/30 sm:w-auto"
                >
                  Go to Dashboard
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/add"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/30 px-6 py-3 font-semibold text-slate-200 backdrop-blur-sm transition-all hover:border-slate-600 hover:bg-slate-800/50 hover:text-white sm:w-auto"
                >
                  <Sparkles className="h-4 w-4" />
                  Add a snippet
                </Link>
              </Show>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 lg:justify-start">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 ring-2 ring-[#0a1420]" />
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 ring-2 ring-[#0a1420]" />
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 ring-2 ring-[#0a1420]" />
                </div>
                <span>Built for developers</span>
              </div>
              <div className="hidden h-4 w-px bg-slate-800 sm:block" />
              <span>Fast, secure & private</span>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-xl overflow-hidden rounded-2xl">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] blur-3xl" />
              <Image
                src="/hero-section-image.webp"
                alt="DevFlow dashboard preview"
                width={1600}
                height={1000}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────── */}
      <section id="features" className="border-t border-slate-800/60 bg-[#081018] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            Everything you need to manage snippets
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-400">
            No clutter, no pricing tiers — just a fast, focused home for your code.
          </p>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-slate-800 bg-[#0d1b2a] p-6 transition hover:border-cyan-400/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-400">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────── */}
      <section id="how-it-works" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            Three steps. That&apos;s it.
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { step: "01", title: "Create", desc: "Save a snippet with a name, description, and tags in seconds." },
              { step: "02", title: "Organize", desc: "Filter by tags like Markdown, or search your whole library instantly." },
              { step: "03", title: "Reuse", desc: "Open DevFlow, find it, copy it — write once, reuse everywhere." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-slate-800 bg-[#0d1b2a] p-8">
                <span className="text-3xl font-extrabold text-cyan-400/40">{s.step}</span>
                <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────────── */}
      <section className="px-6 pb-32">
        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-400/20 bg-gradient-to-b from-cyan-400/10 to-transparent p-12 text-center">
          <Show when="signed-out">
            <h2 className="text-3xl font-bold text-white">
              Stop rewriting the same code
            </h2>
            <p className="mx-auto mt-3 max-w-md text-slate-400">
              Create your free DevFlow account and build your personal snippet
              library today.
            </p>
            <Link
              href="/sign-up"
              className="mt-8 inline-block rounded-xl bg-cyan-400 px-8 py-3 font-semibold text-[#0a1420] transition hover:bg-cyan-300"
            >
              Get started free
            </Link>
          </Show>
          <Show when="signed-in">
            <h2 className="text-3xl font-bold text-white">
              Welcome back! Your snippets are waiting
            </h2>
            <p className="mx-auto mt-3 max-w-md text-slate-400">
              Jump into your library, add a new snippet, or review your recent
              activity.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-block rounded-xl bg-cyan-400 px-8 py-3 font-semibold text-[#0a1420] transition hover:bg-cyan-300"
            >
              Open Dashboard
            </Link>
          </Show>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="border-t border-slate-800/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-400/10 text-xs font-bold text-cyan-400">
              {"</>"}
            </span>
            <span className="font-semibold text-slate-300">DevFlow</span>
          </div>
          <p>© {new Date().getFullYear()} DevFlow. All rights reserved.</p>
          <div className="flex gap-6">
            <Show when="signed-out">
              <Link href="/sign-in" className="transition hover:text-white">Sign in</Link>
              <Link href="/sign-up" className="transition hover:text-white">Sign up</Link>
            </Show>
            <Show when="signed-in">
              <Link href="/dashboard" className="transition hover:text-white">Dashboard</Link>
              <Link href="/my-snippets" className="transition hover:text-white">My Snippets</Link>
            </Show>
          </div>
        </div>
      </footer>

      {/* ── Sticky bottom bar (appears on scroll) ──────────────── */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 border-t border-slate-800 bg-[#0a1420]/90 px-6 py-3 backdrop-blur transition-transform duration-300 ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Show when="signed-out">
            <p className="hidden text-sm text-slate-400 sm:block">
              Ready to organize your snippets?
            </p>
            <div className="flex w-full items-center gap-3 sm:w-auto">
              <Link
                href="/sign-in"
                className="flex-1 rounded-lg border border-slate-700 px-5 py-2.5 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:flex-none"
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className="flex-1 rounded-lg bg-cyan-400 px-5 py-2.5 text-center text-sm font-semibold text-[#0a1420] transition hover:bg-cyan-300 sm:flex-none"
              >
                Get started
              </Link>
            </div>
          </Show>
          <Show when="signed-in">
            <p className="hidden text-sm text-slate-400 sm:block">
              Welcome back! What are you building today?
            </p>
            <div className="flex w-full items-center gap-3 sm:w-auto">
              <Link
                href="/dashboard"
                className="flex-1 rounded-lg border border-slate-700 px-5 py-2.5 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:flex-none"
              >
                Dashboard
              </Link>
              <Link
                href="/add"
                className="flex-1 rounded-lg border border-slate-700 px-5 py-2.5 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white sm:flex-none"
              >
                Add Snippet
              </Link>
              <Link
                href="/my-snippets"
                className="flex-1 rounded-lg bg-cyan-400 px-5 py-2.5 text-center text-sm font-semibold text-[#0a1420] transition hover:bg-cyan-300 sm:flex-none"
              >
                My Snippets
              </Link>
            </div>
          </Show>
        </div>
      </div>
    </div>
  );
}