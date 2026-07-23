"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  MessageCircle,
  User,
  ChevronDown,
  Tag,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout } = useAuth();
  const dropRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const mainLinks = [
    { name: "Marketplace", path: "/marketplace" },
    { name: "Rentals", path: "/rentals" },
    { name: "recommendations", path: "/recommendations" },
    { name: "About", path: "/about" },
  ];

  const exploreLinks = [
    { name: "AI Recommendations", path: "/recommendations" },
    { name: "Messages", path: "/message" },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/marketplace?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── TOPBAR ── */}
        <div className="flex items-center gap-3 h-16">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-base">
              T
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">
              Techno<span className="text-orange-500">Kart</span>
            </span>
          </Link>

          {/* SEARCH BAR — desktop */}
          <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search listings..."
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-orange-400 focus:bg-white transition"
            />
          </form>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden lg:flex items-center gap-1 ml-2">
            {mainLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`relative px-3 py-2 rounded-lg text-sm font-medium transition ${
                  pathname === link.path
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
                }`}
              >
                {link.name}
                {pathname === link.path && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-orange-500 rounded-full" />
                )}
              </Link>
            ))}

            {/* EXPLORE DROPDOWN */}
            <div className="relative">
              <button
                onClick={() => setExploreOpen(!exploreOpen)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition ${
                  pathname === "/sell" ||
                  pathname === "/recommendations" ||
                  pathname === "/message"
                    ? "text-orange-500 bg-orange-50"
                    : "text-gray-600 hover:text-orange-500 hover:bg-orange-50"
                }`}
              >
                Explore
                <ChevronDown className={`w-4 h-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`} />
              </button>

              {exploreOpen && (
                <div className="absolute top-11 left-0 w-52 rounded-xl border border-gray-100 bg-white shadow-lg p-1.5 z-50">
                  {exploreLinks.map((link) => (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => setExploreOpen(false)}
                      className={`block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                        pathname === link.path
                          ? "bg-orange-500 text-white"
                          : "text-gray-600 hover:bg-orange-50 hover:text-orange-500"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* SELL BUTTON */}
          <Link href="/sell" className="hidden lg:block ml-1 flex-shrink-0">
            <button className="flex items-center gap-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white transition">
              <span className="text-base leading-none">+</span>
              Sell Item
            </button>
          </Link>

          {/* AUTH */}
          {user ? (
            <div className="relative ml-1 flex-shrink-0" ref={dropRef}>
              {/* USER BUTTON */}
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white hover:border-orange-300 px-2.5 py-1.5 transition"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white flex-shrink-0 overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : (
                    user?.name?.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="hidden text-left md:block">
                  <h3 className="text-sm font-semibold text-gray-800 leading-tight">{user.name?.split(" ")[0]}</h3>
                  <p className="text-xs text-green-500 font-medium">Online</p>
                </div>
                <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`} />
              </button>

              {/* DROPDOWN */}
              {open && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-gray-100 bg-white shadow-xl p-1.5 z-50">
                  {/* USER INFO */}
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 mb-1">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white flex-shrink-0 overflow-hidden">
                      {user?.avatar ? (
                        <img src={user.avatar} alt={user.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      ) : (
                        user?.name?.charAt(0).toUpperCase()
                      )}
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-900 text-sm">{user.name}</h2>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </div>

                  <Link href="/profile" onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-500 transition">
                    <User className="h-4 w-4" /> My Profile
                  </Link>

                  {/* <Link href="/my-listings" onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-500 transition">
                    <Tag className="h-4 w-4" /> My Listings
                  </Link> */}

                  {/* <Link href="/chat" onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-500 transition">
                    <MessageCircle className="h-4 w-4" /> Messages
                  </Link> */}

                  <div className="my-1 border-t border-gray-100" />

                  <button
                    onClick={() => { setOpen(false); handleLogout(); }}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 ml-1 flex-shrink-0">
              <Link href="/login"
                className="flex items-center gap-2 rounded-lg border border-gray-200 hover:border-orange-300 px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-500 transition">
                <User className="h-4 w-4" /> Login
              </Link>
              <Link href="/signup"
                className="rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-sm font-semibold text-white transition">
                Sign Up
              </Link>
            </div>
          )}

          {/* HAMBURGER */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden ml-auto text-gray-600 hover:text-orange-500 transition"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* ── MOBILE MENU ── */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-2 border-t border-gray-100 pt-4 pb-5">

            {/* MOBILE SEARCH */}
            <form onSubmit={handleSearch} className="relative mb-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search listings..."
                className="w-full h-10 pl-9 pr-4 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-orange-400 focus:bg-white transition"
              />
            </form>

            {/* MAIN LINKS */}
            {mainLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                  pathname === link.path
                    ? "bg-orange-500 text-white"
                    : "text-gray-600 hover:bg-orange-50 hover:text-orange-500"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* MOBILE EXPLORE */}
            <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
              <button
                onClick={() => setExploreOpen(!exploreOpen)}
                className="flex w-full items-center justify-between text-sm font-medium text-gray-700"
              >
                Explore
                <ChevronDown className={`h-4 w-4 transition-transform ${exploreOpen ? "rotate-180" : ""}`} />
              </button>

              {exploreOpen && (
                <div className="mt-2 flex flex-col gap-1">
                  {exploreLinks.map((link) => (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => { setExploreOpen(false); setMenuOpen(false); }}
                      className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                        pathname === link.path
                          ? "bg-orange-500 text-white"
                          : "text-gray-600 hover:bg-orange-100 hover:text-orange-500"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* SELL */}
            <Link href="/sell" onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 px-4 py-3 text-sm font-semibold text-white transition">
              <span>+</span> Sell Item
            </Link>

            {/* MOBILE AUTH */}
            {user ? (
              <>
                <Link href="/profile" onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-center text-sm font-medium text-gray-700 hover:border-orange-300 hover:text-orange-500 transition">
                  My Profile
                </Link>
                <button
                  onClick={() => { handleLogout(); setMenuOpen(false); }}
                  className="rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-100 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-center text-sm font-medium text-gray-700">
                  Login
                </Link>
                <Link href="/signup" onClick={() => setMenuOpen(false)}
                  className="rounded-xl bg-orange-500 px-4 py-3 text-center text-sm font-semibold text-white">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}