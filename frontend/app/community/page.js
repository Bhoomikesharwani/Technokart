"use client";
import { useState } from "react";

const members = [
  {
    id: 0,
    name: "Arjun Sharma",
    branch: "Computer Science",
    year: "Final Year",
    bio: "Web Development Enthusiast",
    skills: ["DSA", "System Design", "Web Dev"],
    available: true,
    avatar: "AS",
    color: "bg-blue-600",
  },
  {
    id: 1,
    name: "Mehak Agarwal",
    branch: "IT",
    year: "Pre-Final Year",
    bio: "Problem Solver | Tech Explorer",
    skills: ["DBMS", "Operating Systems", "Aptitude"],
    available: true,
    avatar: "MA",
    color: "bg-orange-500",
  },
  {
    id: 2,
    name: "Rohan Verma",
    branch: "Electronics",
    year: "Final Year",
    bio: "IoT Developer | Circuit Lover",
    skills: ["Digital Electronics", "VLSI", "IoT"],
    available: true,
    avatar: "RV",
    color: "bg-teal-600",
  },
  {
    id: 3,
    name: "Sneha Patel",
    branch: "Computer Science",
    year: "Final Year",
    bio: "AI/ML Enthusiast | Open Source Contributor",
    skills: ["Machine Learning", "Python", "Data Structures"],
    available: false,
    avatar: "SP",
    color: "bg-violet-600",
  },
  {
    id: 4,
    name: "Karan Singh",
    branch: "IT",
    year: "Final Year",
    bio: "Backend Developer | Cloud Explorer",
    skills: ["Java", "Spring Boot", "Cloud Computing"],
    available: true,
    avatar: "KS",
    color: "bg-indigo-600",
  },
  {
    id: 5,
    name: "Priya Mehta",
    branch: "Computer Science",
    year: "Pre-Final Year",
    bio: "Full Stack Developer | UI Enthusiast",
    skills: ["React", "Node.js", "MongoDB"],
    available: true,
    avatar: "PM",
    color: "bg-rose-500",
  },
];

const filters = ["All", "My Year", "Final Year", "Computer Science", "IT", "Electronics"];

const stats = [
  {
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5-3.87M9 20H4v-2a4 4 0 015-3.87m6-4a4 4 0 11-8 0 4 4 0 018 0zm6 4a2 2 0 100-4 2 2 0 000 4zM3 17a2 2 0 100-4 2 2 0 000 4z" />
      </svg>
    ),
    value: "256+",
    label: "Active Members",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
    value: "45",
    label: "Final Year",
    iconBg: "bg-orange-50 text-orange-500",
  },
  {
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    value: "1.2k+",
    label: "Doubts Answered",
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: (
      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
    value: "4.8",
    label: "Community Rating",
    iconBg: "bg-amber-50 text-amber-500",
  },
];

export default function CommunityPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sentSet, setSentSet] = useState(new Set());

  const toggleDoubt = (id) => {
    setSentSet((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filtered = members.filter((m) => {
    const matchFilter =
      activeFilter === "All" ||
      m.year.includes(activeFilter) ||
      m.branch === activeFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.branch.toLowerCase().includes(q) ||
      m.skills.some((s) => s.toLowerCase().includes(q));
    return matchFilter && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans">

      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <button className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="8" r="3.5" fill="#1A56DB" opacity="0.9" />
                <circle cx="15" cy="8" r="3.5" fill="#F97316" opacity="0.85" />
                <ellipse cx="9" cy="18" rx="5" ry="3" fill="#1A56DB" opacity="0.7" />
                <ellipse cx="15" cy="18" rx="5" ry="3" fill="#F97316" opacity="0.7" />
              </svg>
              <h1 className="text-[18px] font-semibold text-gray-800">Community</h1>
            </div>
            <p className="text-[11px] text-orange-500 font-medium mt-0.5">
              Connect with seniors · Get doubts resolved
            </p>
          </div>

          <button className="relative w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-100 transition-colors">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17H20L18.595 15.595A1 1 0 0118 14.808V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.808a1 1 0 01-.293.707L4 17h5m6 0v1a3 3 0 01-6 0v-1m6 0H9" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full ring-2 ring-white" />
          </button>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 pb-24">

        {/* Stats Card */}
        <div className="mt-4 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-4 divide-x divide-slate-100">
            {stats.map((s, i) => (
              <div key={i} className="py-4 px-2 flex flex-col items-center gap-1.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${s.iconBg}`}>
                  {s.icon}
                </div>
                <span className="text-[14px] font-semibold text-gray-800">{s.value}</span>
                <span className="text-[9px] text-gray-500 text-center leading-tight font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="mt-4 flex gap-2">
          <div className="flex-1 relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search by name, branch, skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-400 transition-all"
            />
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-blue-200 bg-white text-blue-600 text-sm font-medium hover:bg-blue-50 transition-colors">
            <svg width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 8h10M11 12h2M9 16h6" />
            </svg>
            Filters
          </button>
        </div>

        {/* Filter Pills */}
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                activeFilter === f
                  ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                  : "bg-white text-gray-600 border-slate-200 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Section Header */}
        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-800">
            Members{" "}
            <span className="text-orange-500">
              ({filtered.length >= members.length ? "256+" : filtered.length})
            </span>
          </h2>
          <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors">
            Sort by:
            <span className="text-blue-600 font-medium ml-1">Relevance</span>
            <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" className="ml-0.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Member Cards */}
        <div className="mt-3 space-y-3">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl border border-slate-100 p-4 flex gap-3 shadow-sm hover:border-blue-200 hover:shadow-md transition-all"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-semibold ${m.color}`}>
                  {m.avatar}
                </div>
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ring-2 ring-white ${
                    m.available ? "bg-emerald-400" : "bg-gray-300"
                  }`}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="text-sm font-semibold text-gray-800 truncate">{m.name}</span>
                      {/* Verified Badge */}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#1A56DB">
                        <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5">{m.branch} · {m.year}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{m.bio}</p>
                  </div>

                  {/* Available Badge */}
                  <span
                    className={`flex-shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                      m.available
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-gray-100 text-gray-400 border-gray-200"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        m.available ? "bg-emerald-500" : "bg-gray-400"
                      }`}
                    />
                    {m.available ? "Available" : "Busy"}
                  </span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {m.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-medium px-2 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Ask Doubt Button */}
                <button
                  onClick={() => toggleDoubt(m.id)}
                  className={`mt-2.5 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    sentSet.has(m.id)
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-white text-blue-600 border-blue-200 hover:bg-blue-600 hover:text-white hover:border-blue-600"
                  }`}
                >
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    {sentSet.has(m.id) ? (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    )}
                  </svg>
                  {sentSet.has(m.id) ? "Request Sent!" : "Ask Doubt"}
                </button>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <svg className="mx-auto mb-3 text-blue-200" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
              </svg>
              <p className="text-sm text-gray-400">No members found</p>
              <p className="text-xs text-gray-300 mt-1">Try a different search or filter</p>
            </div>
          )}
        </div>

        {/* Invite Banner */}
        <div className="mt-5 rounded-2xl border border-blue-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-50 to-orange-50 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm flex-shrink-0">
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">Can't find who you're looking for?</p>
                <p className="text-[11px] text-gray-500 mt-0.5">Invite your seniors and grow the community.</p>
              </div>
            </div>
            <button className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-500 text-white text-xs font-semibold hover:bg-orange-600 transition-colors shadow-sm">
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Invite Member
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}