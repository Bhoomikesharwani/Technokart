"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const problems = [
  {
    icon: "🔍",
    title: "No Central Marketplace",
    desc: "Students rely on scattered WhatsApp groups and word-of-mouth with no organised way to find what they need.",
  },
  {
    icon: "⚠️",
    title: "Zero Trust & Verification",
    desc: "No way to verify if a seller is actually a student or if the item is as described. Scams are common.",
  },
  {
    icon: "💸",
    title: "Overpriced Secondhand Goods",
    desc: "Without price benchmarks or competition, students overpay for items worth a fraction of the asking price.",
  },
  {
    icon: "🚫",
    title: "No Exchange System",
    desc: "Students with complementary needs have no platform to swap items directly — money becomes a barrier.",
  },
];

const solutionSteps = [
  {
    step: "01",
    icon: "🎓",
    title: "Register",
    desc: "Sign up with your college email (.edu.in / .ac.in) and get instantly verified.",
  },
  {
    step: "02",
    icon: "📋",
    title: "List or Browse",
    desc: "Post items for sale, rent, exchange, or bundle — or explore listings with smart filters.",
  },
  {
    step: "03",
    icon: "💬",
    title: "Connect",
    desc: "Chat directly with buyers or sellers. Negotiate, ask questions, share photos.",
  },
  {
    step: "04",
    icon: "🤝",
    title: "Transact",
    desc: "Meet on campus, make the deal. Rate and review for community trust.",
  },
];

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Verified Students",
    desc: "Auto-verification via .edu/.ac.in email ensures every user is a real college student.",
    accent: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    title: "Direct Chat",
    desc: "Built-in messaging lets you negotiate, ask questions, and finalise deals without sharing personal contacts.",
    accent: "text-sky-500",
    bg: "bg-sky-50 dark:bg-sky-950/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="17 1 21 5 17 9" />
        <path d="M3 11V9a4 4 0 0 1 4-4h14" />
        <polyline points="7 23 3 19 7 15" />
        <path d="M21 13v2a4 4 0 0 1-4 4H3" />
      </svg>
    ),
    title: "Item Exchange",
    desc: "Swap items directly with other students — no money needed. List what you have, specify what you want.",
    accent: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: "5 Listing Types",
    desc: "Sell, Rent, Exchange, Bundle, or Notes — every campus transaction type is covered.",
    accent: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-950/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    title: "Wishlist & Alerts",
    desc: "Save items you love and keep track of opportunities with your personalised wishlist.",
    accent: "text-rose-500",
    bg: "bg-rose-50 dark:bg-rose-950/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
    title: "Ratings & Reviews",
    desc: "Build seller reputation through genuine reviews. Trust is earned, not assumed.",
    accent: "text-yellow-500",
    bg: "bg-yellow-50 dark:bg-yellow-950/40",
  },
];

const stats = [
  { value: "500+", label: "Students Connected", icon: "👥" },
  { value: "1,200+", label: "Items Listed", icon: "📦" },
  { value: "₹2.5L+", label: "Value Transacted", icon: "💰" },
  { value: "98%", label: "Trust Score", icon: "🛡️" },
];

const howSteps = [
  {
    num: "01",
    icon: "📸",
    title: "Post Your Product",
    desc: "Upload photos, set your price, choose a category & condition. Your listing goes live instantly to the entire campus.",
  },
  {
    num: "02",
    icon: "💬",
    title: "Connect with Students",
    desc: "Interested buyers message you through built-in chat. Negotiate, ask questions, share details — all in-app.",
  },
  {
    num: "03",
    icon: "🤝",
    title: "Complete the Deal",
    desc: "Meet on campus, finalise the transaction, and leave a rating. Build your seller reputation with every deal.",
  },
];

/* ─────────────────────────────────────────────
   Scroll-reveal hook
───────────────────────────────────────────── */
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─────────────────────────────────────────────
   Reusable reveal wrapper
───────────────────────────────────────────── */
function Reveal({ children, className = "" }) {
  const ref = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{ opacity: 0, transform: "translateY(32px)", transition: "opacity 0.6s ease, transform 0.6s ease" }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50 py-28 px-6">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-orange-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-[400px] h-[400px] rounded-full bg-amber-200/40 blur-3xl" />
        {/* Grid bg */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#FF6B00 1px,transparent 1px),linear-gradient(90deg,#FF6B00 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-1.5 text-sm font-medium text-orange-600 shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
            Built for students, by students
          </div>
          <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-6xl">
            The campus marketplace{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              reimagined.
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-gray-500 leading-relaxed">
            TechnoKart connects students across campus to buy, sell, exchange, and
            rent — all within a trusted, verified community. No middlemen, no
            scams, just students helping students.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 active:scale-95"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Explore Listings
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-800 shadow-sm transition hover:border-orange-300 hover:text-orange-600 active:scale-95"
            >
              Join TechnoKart
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT THE PLATFORM ── */}
      <Reveal className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-orange-500">
              About TechnoKart
            </span>
            <h2 className="mb-5 text-3xl font-extrabold text-gray-900 sm:text-4xl leading-snug">
              The student marketplace your campus has been waiting for.
            </h2>
            <p className="mb-4 text-gray-500 leading-relaxed">
              TechnoKart is a hyper-local, trust-first platform built exclusively
              for college students. We make it effortless to buy, sell, exchange,
              and rent everything you need on campus — from textbooks to
              electronics, room essentials to transport.
            </p>
            <p className="text-gray-500 leading-relaxed">
              Unlike generic marketplaces, every user on TechnoKart is a verified
              student. That means real people, real trust, and real campus
              transactions.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[
              { num: "5", label: "Listing Types" },
              { num: "100%", label: "Student Verified" },
              { num: "0", label: "Platform Fees" },
            ].map((h) => (
              <div
                key={h.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-orange-100 bg-orange-50 p-6 text-center"
              >
                <span className="text-3xl font-extrabold text-orange-500">{h.num}</span>
                <span className="mt-1 text-xs font-medium text-gray-500">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* ── PROBLEM ── */}
      <section className="bg-gray-50 py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-orange-500">
              The Problem
            </span>
            <h2 className="mx-auto mb-4 max-w-2xl text-3xl font-extrabold text-gray-900 sm:text-4xl leading-snug">
              Students deserve better than WhatsApp groups &amp; random OLX listings.
            </h2>
            <p className="mx-auto max-w-xl text-gray-500 leading-relaxed">
              Every semester, thousands of students waste time searching for
              affordable textbooks, electronics, and essentials — only to face
              overpriced deals, unverified sellers, and zero trust.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-white bg-white p-6 shadow-sm transition hover:shadow-md hover:-translate-y-1 duration-200"
              >
                <div className="mb-3 text-3xl">{p.icon}</div>
                <h3 className="mb-2 font-bold text-gray-900">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── SOLUTION ── */}
      <section className="py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-orange-500">
              Our Solution
            </span>
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              One platform. Every campus transaction.
            </h2>
            <p className="mx-auto max-w-xl text-gray-500 leading-relaxed">
              Verified accounts, real-time chat, smart filters, and five listing
              types cover every scenario.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutionSteps.map((s, i) => (
              <div key={s.step} className="relative flex flex-col items-center text-center p-6">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-orange-600">
                  {s.step}
                </div>
                <div className="mb-2 text-3xl">{s.icon}</div>
                <h4 className="mb-1 font-bold text-gray-900">{s.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                {i < solutionSteps.length - 1 && (
                  <div className="absolute right-0 top-12 hidden h-px w-1/2 border-t-2 border-dashed border-orange-200 lg:block" />
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── FEATURES ── */}
      <section className="bg-gray-50 py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-orange-500">
              Features
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Everything you need, nothing you don&apos;t.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-white bg-white p-6 shadow-sm transition hover:shadow-md hover:-translate-y-1 duration-200"
              >
                <div className={`mb-4 inline-flex rounded-xl p-3 ${f.bg} ${f.accent}`}>
                  {f.icon}
                </div>
                <h3 className="mb-2 font-bold text-gray-900">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── MISSION ── */}
      <section className="py-24 px-6">
        <Reveal className="mx-auto max-w-4xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 p-12 text-center text-white shadow-2xl shadow-orange-200">
            <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <span className="mb-4 inline-block text-xs font-bold uppercase tracking-widest text-orange-100">
              Our Mission
            </span>
            <h2 className="mb-6 text-3xl font-extrabold leading-snug sm:text-4xl">
              Making campus commerce{" "}
              <span className="underline decoration-white/50 underline-offset-4">accessible</span>,{" "}
              <span className="underline decoration-white/50 underline-offset-4">trusted</span>, and{" "}
              <span className="underline decoration-white/50 underline-offset-4">effortless</span>.
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-orange-100 leading-relaxed">
              We believe every student deserves access to affordable resources.
              TechnoKart isn&apos;t just a marketplace; it&apos;s a community where students
              uplift each other by sharing, exchanging, and trading within a circle
              of trust.
            </p>
            <div className="mx-auto h-px max-w-xs bg-white/20" />
            <div className="mt-10 grid gap-8 sm:grid-cols-2 text-left">
              <div>
                <h4 className="mb-2 font-bold">Our Vision</h4>
                <p className="text-sm text-orange-100 leading-relaxed">
                  To become the default student marketplace for every college campus
                  in India — starting hyperlocal, scaling nationwide.
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-bold">Our Values</h4>
                <p className="text-sm text-orange-100 leading-relaxed">
                  Trust through verification. Fairness through transparency.
                  Community through connection. Sustainability through reuse.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── STATS ── */}
      <section className="bg-gray-50 py-24 px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-white bg-white p-8 text-center shadow-sm"
              >
                <div className="mb-2 text-4xl">{s.icon}</div>
                <div className="text-3xl font-extrabold text-orange-500">{s.value}</div>
                <div className="mt-1 text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-6">
        <Reveal className="mx-auto max-w-3xl">
          <div className="mb-14 text-center">
            <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-orange-500">
              How It Works
            </span>
            <h2 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Three steps. Zero friction.
            </h2>
            <p className="text-gray-500">
              Whether you&apos;re buying or selling, TechnoKart makes the entire process
              effortless.
            </p>
          </div>
          <div className="space-y-0">
            {howSteps.map((s, i) => (
              <div key={s.num} className="flex gap-6">
                {/* Left timeline */}
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-sm font-black text-white">
                    {s.num}
                  </div>
                  {i < howSteps.length - 1 && (
                    <div className="mt-1 h-full w-px bg-orange-200" />
                  )}
                </div>
                {/* Body */}
                <div className={`pb-10 ${i === howSteps.length - 1 ? "pb-0" : ""}`}>
                  <div className="mb-1 text-2xl">{s.icon}</div>
                  <h3 className="mb-1 font-bold text-gray-900">{s.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gray-50 py-24 px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Ready to join the campus marketplace?
          </h2>
          <p className="mb-10 text-gray-500">
            Sign up with your college email and start trading within minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/login"
              className="rounded-xl bg-orange-500 px-8 py-3.5 font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 active:scale-95"
            >
              Get Started — It&apos;s Free
            </Link>
            <Link
              href="/marketplace"
              className="rounded-xl border border-gray-200 bg-white px-8 py-3.5 font-semibold text-gray-800 shadow-sm transition hover:border-orange-300 hover:text-orange-600 active:scale-95"
            >
              Browse Listings
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}