"use client";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import React, { useState, useEffect, useMemo, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Heart,
  MapPin,
  Star,
  Tag,
  RotateCcw,
  Zap,
  ShieldCheck,
  ArrowUpDown,
  BookOpen,
  Monitor,
  Calculator,
  Home,
  Bike,
  Box,
  Eye,
  MessageCircle,
  X,
  ChevronDown,
  Flame,
  Clock,
  Sparkles,
} from "lucide-react";

// ─── CONSTANTS ───────────────────────────────────────────────────────
const CATEGORIES = [
  { label: "All Categories", value: "", icon: Box },
  { label: "Vehicles", value: "Vehicles", icon: Bike },
  { label: "Electronics", value: "Electronics", icon: Monitor },
  { label: "Furniture", value: "Furniture", icon: Home },
  { label: "Fashion", value: "Fashion", icon: Tag },
  { label: "Academic", value: "Academic", icon: BookOpen },
  { label: "Other", value: "Other", icon: Box },
];

const CONDITIONS = [
  "Any Condition",
  "Brand New",
  "Like New",
  "1 Sem Used",
  "2 Sem Used",
];

const SORT_OPTIONS = [
  "Newest First",
  "Price: Low to High",
  "Price: High to Low",
  "Most Popular",
];

// ─── HELPERS ─────────────────────────────────────────────────────────
// ✅ FIXED: ek hi jagah se image URL banao — consistent
const backendBase =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:5000";

function getImgSrc(listing) {
  const img = listing.images?.[0] || listing.image;
  if (!img) return "/placeholder.png";
  if (img.startsWith("http")) return img;
  return `${backendBase}/uploads/${img}`;
}

// ─── PILL BUTTON ─────────────────────────────────────────────────────
const Pill = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: "6px 16px",
      borderRadius: 9999,
      fontSize: 13,
      fontWeight: 600,
      border: active ? "1.5px solid #f97316" : "1.5px solid #e2e8f0",
      background: active ? "#f97316" : "#fff",
      color: active ? "#fff" : "#475569",
      cursor: "pointer",
      whiteSpace: "nowrap",
      transition: "all 0.18s",
    }}
  >
    {children}
  </button>
);

// ─── LISTING CARD ────────────────────────────────────────────────────
const ListingCard = ({ listing, wishlisted, onWishlist }) => {
  const [hovered, setHovered] = useState(false);

  const price = Number(listing.price);
  const original = listing.originalPrice ? Number(listing.originalPrice) : null;
  const discount = original ? Math.round((1 - price / original) * 100) : null;

  // ✅ FIXED: getImgSrc helper use karo — ek consistent jagah se image URL
  const imgSrc = getImgSrc(listing);

  return (
    <Link
      href={`/marketplace/${listing._id}`}
      style={{ textDecoration: "none", color: "inherit", display: "block" }}
    >
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #f1f5f9",
          overflow: "hidden",
          cursor: "pointer",
          position: "relative",
          boxShadow: hovered
            ? "0 12px 32px rgba(249,115,22,0.13)"
            : "0 2px 10px rgba(0,0,0,0.05)",
          transition: "box-shadow 0.25s",
        }}
      >
        {/* ── Image ── */}
        <div
          style={{
            position: "relative",
            height: 176,
            background: "#fff7ed",
            overflow: "hidden",
          }}
        >
          {/* ✅ FIXED: getImgSrc(listing) use karo — pehle NEXT_PUBLIC_API_URL aur
              NEXT_PUBLIC_BACKEND_URL dono mix ho rahe the, ab ek helper se sab sahi */}
          <img
            src={imgSrc}
            alt={listing.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => { e.target.src = "/placeholder.png"; }}
          />

          {/* Badges top-left */}
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            {listing.hot && (
              <span
                style={{
                  background: "#f97316",
                  color: "#fff",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: 9999,
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <Flame size={9} /> HOT
              </span>
            )}
            {listing.type === "rent" && (
              <span
                style={{
                  background: "#dcfce7",
                  color: "#16a34a",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: 9999,
                }}
              >
                Rent
              </span>
            )}
          </div>

          {/* Discount badge */}
          {discount && (
            <div
              style={{
                position: "absolute",
                top: 10,
                right: 40,
                background: "#f97316",
                color: "#fff",
                fontSize: 10,
                fontWeight: 800,
                padding: "2px 8px",
                borderRadius: 9999,
              }}
            >
              {discount}% off
            </div>
          )}

          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              onWishlist(listing._id);
            }}
            style={{
              position: "absolute",
              top: 10,
              right: 10,
              width: 30,
              height: 30,
              background: "#fff",
              border: "1px solid #e2e8f0",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "transform 0.15s",
            }}
          >
            <Heart
              size={13}
              fill={wishlisted ? "#f97316" : "none"}
              style={{ color: wishlisted ? "#f97316" : "#94a3b8" }}
            />
          </button>

          {/* Hover quick actions */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: 10,
                  right: 10,
                  display: "flex",
                  gap: 8,
                }}
              >
                <button
                  onClick={(e) => e.preventDefault()}
                  style={{
                    flex: 1,
                    background: "#f97316",
                    color: "#fff",
                    border: "none",
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "8px 0",
                    borderRadius: 12,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                  }}
                >
                  <Eye size={12} /> Quick View
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const sellerId = listing.seller?._id || listing.seller;
                    const sellerName = encodeURIComponent(
                      listing.seller?.name || "Seller",
                    );
                    window.location.href = `/message?sellerId=${sellerId}&listingId=${listing._id}&sellerName=${sellerName}`;
                  }}
                  style={{
                    flex: 1,
                    background: "#fff",
                    color: "#475569",
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                    fontWeight: 700,
                    padding: "8px 0",
                    borderRadius: 12,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                  }}
                >
                  <MessageCircle size={12} /> Chat
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: "14px 14px 12px" }}>
          {/* Price */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 8,
              marginBottom: 4,
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 800, color: "#0f172a" }}>
              ₹{price.toLocaleString("en-IN")}
            </span>
            {original && (
              <span
                style={{
                  fontSize: 12,
                  color: "#94a3b8",
                  textDecoration: "line-through",
                  fontWeight: 500,
                }}
              >
                ₹{original.toLocaleString("en-IN")}
              </span>
            )}
            {listing.type === "rent" && (
              <span style={{ fontSize: 12, color: "#16a34a", fontWeight: 600 }}>
                /day
              </span>
            )}
          </div>

          {/* Title */}
          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "#1e293b",
              margin: "0 0 8px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {listing.title}
          </p>

          {/* Condition + Rating */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 6,
            }}
          >
            {listing.condition && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  padding: "2px 8px",
                  borderRadius: 9999,
                  background: "#f1f5f9",
                  color: "#64748b",
                }}
              >
                {listing.condition}
              </span>
            )}
            {listing.rating && (
              <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
                <Star size={11} fill="#fbbf24" style={{ color: "#fbbf24" }} />
                <span
                  style={{ fontSize: 11, fontWeight: 700, color: "#475569" }}
                >
                  {listing.rating}
                </span>
              </div>
            )}
          </div>

          {/* Location */}
          {listing.location && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                color: "#94a3b8",
              }}
            >
              <MapPin size={11} />
              <span style={{ fontSize: 11, fontWeight: 500 }}>
                {listing.location}
              </span>
            </div>
          )}

          {/* Seller */}
          {listing.seller?.name && (
            <div
              style={{
                marginTop: 4,
                fontSize: 11,
                color: "#94a3b8",
                fontWeight: 500,
              }}
            >
              🧑 {listing.seller.name}
            </div>
          )}
        </div>
      </motion.div>
    </Link>
  );
};

// ─── MAIN PAGE ───────────────────────────────────────────────────────
function MarketplacePageContent() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);


  // Filters
  const [search, setSearch] = useState("");
    const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("");
  const [activeCondition, setActiveCondition] = useState("Any Condition");
  const [sortBy, setSortBy] = useState("Newest First");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [activeType, setActiveType] = useState("all");

  // UI State
  const [wishlisted, setWishlisted] = useState(new Set());
  const [showMobileFilters, setShowMobileFilters] = useState(false);

   useEffect(() => {
    const urlSearch = searchParams.get("search");

    if (urlSearch) {
      setSearch(urlSearch);
    }
  }, [searchParams]);
  // ── Fetch listings ──
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (activeCategory) params.set("category", activeCategory);

    fetch(`${backendBase}/api/listings?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        setListings(Array.isArray(data) ? data : data.listings || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [search, activeCategory]);

  const toggleWishlist = (id) => {
    setWishlisted((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // ── Client-side filtering + sorting ──
  const filtered = useMemo(() => {
    let list = [...listings];

    if (activeCondition !== "Any Condition")
      list = list.filter((i) => i.condition === activeCondition);
    if (activeType !== "all") list = list.filter((i) => i.type === activeType);
    if (priceMin)
      list = list.filter((i) => Number(i.price) >= Number(priceMin));
    if (priceMax)
      list = list.filter((i) => Number(i.price) <= Number(priceMax));

    if (sortBy === "Price: Low to High")
      list.sort((a, b) => Number(a.price) - Number(b.price));
    else if (sortBy === "Price: High to Low")
      list.sort((a, b) => Number(b.price) - Number(a.price));
    else if (sortBy === "Most Popular")
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return list;
  }, [listings, activeCondition, activeType, priceMin, priceMax, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("");
    setActiveCondition("Any Condition");
    setSortBy("Newest First");
    setPriceMin("");
    setPriceMax("");
    setActiveType("all");
  };

  // ── Sidebar ──
  const renderSidebar = (onClose) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Categories */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 12,
          }}
        >
          Categories
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => {
                  setActiveCategory(cat.value);
                  onClose?.();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 12px",
                  borderRadius: 12,
                  border: "none",
                  background: active ? "#f97316" : "transparent",
                  color: active ? "#fff" : "#475569",
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.18s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <cat.icon size={15} />
                  {cat.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 12,
          }}
        >
          Price Range (₹)
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => setPriceMin(e.target.value)}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 10,
              border: "1.5px solid #e2e8f0",
              fontSize: 13,
              color: "#1e293b",
              background: "#fff",
              outline: "none",
            }}
          />
          <span style={{ color: "#94a3b8", fontSize: 13, fontWeight: 500 }}>
            –
          </span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => setPriceMax(e.target.value)}
            style={{
              width: "100%",
              padding: "8px 10px",
              borderRadius: 10,
              border: "1.5px solid #e2e8f0",
              fontSize: 13,
              color: "#1e293b",
              background: "#fff",
              outline: "none",
            }}
          />
        </div>
      </div>

      {/* Condition */}
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: "#94a3b8",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 12,
          }}
        >
          Condition
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {CONDITIONS.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCondition(c)}
              style={{
                padding: "8px 12px",
                borderRadius: 10,
                border: "none",
                background: activeCondition === c ? "#fff7ed" : "transparent",
                color: activeCondition === c ? "#f97316" : "#475569",
                fontWeight: activeCondition === c ? 700 : 600,
                fontSize: 13,
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.15s",
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      <button
        onClick={() => {
          resetFilters();
          onClose?.();
        }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          padding: "10px 0",
          borderRadius: 12,
          border: "1.5px solid #e2e8f0",
          fontSize: 13,
          fontWeight: 700,
          color: "#64748b",
          background: "transparent",
          cursor: "pointer",
          transition: "all 0.15s",
        }}
      >
        <RotateCcw size={14} /> Reset Filters
      </button>

      {/* Promo card */}
      <div
        style={{
          background: "linear-gradient(135deg, #f97316, #fbbf24)",
          borderRadius: 16,
          padding: 16,
          color: "#fff",
        }}
      >
        <Sparkles size={20} style={{ marginBottom: 8 }} />
        <p style={{ fontWeight: 800, fontSize: 14, margin: "0 0 4px" }}>
          Sell & Earn!
        </p>
        <p style={{ fontSize: 12, opacity: 0.85, margin: "0 0 12px" }}>
          List your unused items in under 2 mins.
        </p>
        <Link href="/sell">
          <button
            style={{
              background: "#fff",
              color: "#f97316",
              border: "none",
              fontSize: 12,
              fontWeight: 800,
              padding: "6px 16px",
              borderRadius: 9999,
              cursor: "pointer",
            }}
          >
            + Sell Item
          </button>
        </Link>
      </div>
    </div>
  );

  // ─── RENDER ───────────────────────────────────────────────────────
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fdf9f5",
        fontFamily: "'DM Sans', 'Segoe UI', Arial, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* ── TOP SEARCH BAR ── */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(255,255,255,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #fed7aa",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ flex: 1, maxWidth: 640, position: "relative" }}>
          <Search
            size={15}
            style={{
              position: "absolute",
              left: 14,
              top: "50%",
              transform: "translateY(-50%)",
              color: "#94a3b8",
            }}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search books, electronics, essentials..."
            style={{
              width: "100%",
              padding: "10px 40px",
              borderRadius: 9999,
              background: "#f8fafc",
              border: "1.5px solid #e2e8f0",
              fontSize: 14,
              color: "#1e293b",
              outline: "none",
              transition: "border 0.18s",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{
                position: "absolute",
                right: 14,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#94a3b8",
                lineHeight: 1,
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            background: "#fff",
            border: "1.5px solid #e2e8f0",
            borderRadius: 9999,
            padding: "9px 16px",
            fontSize: 13,
            fontWeight: 500,
            color: "#475569",
            cursor: "pointer",
          }}
        >
          <ArrowUpDown size={13} style={{ color: "#f97316" }} />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              outline: "none",
              color: "#475569",
              fontSize: 13,
            }}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowMobileFilters(true)}
          style={{
            display: "none",
            alignItems: "center",
            gap: 6,
            background: "#f97316",
            color: "#fff",
            padding: "10px 16px",
            borderRadius: 9999,
            fontSize: 13,
            fontWeight: 700,
            border: "none",
            cursor: "pointer",
          }}
          className="mobile-filter-btn"
        >
          <SlidersHorizontal size={14} /> Filters
        </button>
      </div>

      {/* ── TYPE + CONDITION PILLS ── */}
      <div
        style={{
          padding: "14px 24px 12px",
          display: "flex",
          alignItems: "center",
          gap: 10,
          overflowX: "auto",
          borderBottom: "1px solid #fff7ed",
        }}
        className="scrollbar-hide"
      >
        {[
          { key: "all", label: "🛒 All Items" },
          { key: "sell", label: "🏷️ For Sale" },
          { key: "rent", label: "🔄 For Rent" },
        ].map((t) => (
          <Pill
            key={t.key}
            active={activeType === t.key}
            onClick={() => setActiveType(t.key)}
          >
            {t.label}
          </Pill>
        ))}

        <div
          style={{
            width: 1,
            height: 20,
            background: "#e2e8f0",
            margin: "0 4px",
            flexShrink: 0,
          }}
        />

        {["Brand New", "Like New", "1 Sem Used"].map((c) => (
          <Pill
            key={c}
            active={activeCondition === c}
            onClick={() =>
              setActiveCondition(activeCondition === c ? "Any Condition" : c)
            }
          >
            {c}
          </Pill>
        ))}
      </div>

      {/* ── BODY ── */}
      <div style={{ display: "flex", maxWidth: 1400, margin: "0 auto" }}>
        {/* ── SIDEBAR ── */}
        <aside
          style={{
            width: 240,
            flexShrink: 0,
            padding: "24px 20px",
            position: "sticky",
            top: 110,
            height: "fit-content",
          }}
        >
          {renderSidebar()}
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main style={{ flex: 1, padding: "24px 20px", minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                All Listings{" "}
                <span style={{ color: "#f97316" }}>({filtered.length})</span>
              </h1>
              {(activeCategory ||
                activeCondition !== "Any Condition" ||
                search) && (
                <p
                  style={{
                    fontSize: 12,
                    color: "#94a3b8",
                    marginTop: 2,
                    fontWeight: 500,
                  }}
                >
                  Filtered results{search && ` for "${search}"`}
                </p>
              )}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#64748b",
                  background: "#fff",
                  border: "1px solid #f1f5f9",
                  padding: "6px 12px",
                  borderRadius: 9999,
                }}
              >
                <Flame size={12} style={{ color: "#f97316" }} />{" "}
                {listings.filter((l) => l.hot).length} Hot deals
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#64748b",
                  background: "#fff",
                  border: "1px solid #f1f5f9",
                  padding: "6px 12px",
                  borderRadius: 9999,
                }}
              >
                <Clock size={12} style={{ color: "#60a5fa" }} /> Updated today
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#64748b",
                  background: "#fff",
                  border: "1px solid #f1f5f9",
                  padding: "6px 12px",
                  borderRadius: 9999,
                }}
              >
                <ShieldCheck size={12} style={{ color: "#34d399" }} /> Verified
                sellers
              </div>
            </div>
          </div>

          {/* Grid / Loading / Empty */}
          <AnimatePresence mode="popLayout">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  textAlign: "center",
                  padding: "80px 20px",
                  color: "#94a3b8",
                  fontSize: 15,
                }}
              >
                Loading listings...
              </motion.div>
            ) : filtered.length > 0 ? (
              <motion.div
                key="grid"
                layout
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                  gap: 16,
                }}
              >
                {filtered.map((listing) => (
                  <ListingCard
                    key={listing._id}
                    listing={listing}
                    wishlisted={wishlisted.has(listing._id)}
                    onWishlist={toggleWishlist}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "80px 20px",
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: 56, marginBottom: 16 }}>🔍</span>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#334155",
                    marginBottom: 8,
                  }}
                >
                  No listings found
                </h3>
                <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 24 }}>
                  Try changing filters or search terms
                </p>
                <button
                  onClick={resetFilters}
                  style={{
                    background: "#f97316",
                    color: "#fff",
                    padding: "10px 24px",
                    borderRadius: 9999,
                    fontWeight: 700,
                    fontSize: 14,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ── MOBILE FILTER DRAWER ── */}
      <AnimatePresence>
        {showMobileFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileFilters(false)}
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.3)",
                zIndex: 50,
              }}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28 }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                bottom: 0,
                width: 280,
                background: "#fff",
                zIndex: 51,
                padding: 24,
                overflowY: "auto",
                boxShadow: "4px 0 24px rgba(0,0,0,0.12)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 24,
                }}
              >
                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: 18,
                    color: "#0f172a",
                    margin: 0,
                  }}
                >
                  Filters
                </h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "#94a3b8",
                  }}
                >
                  <X size={20} />
                </button>
              </div>
              {renderSidebar(() => setShowMobileFilters(false))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
export default function MarketplacePage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: "80px 20px", color: "#94a3b8" }}>Loading...</div>}>
      <MarketplacePageContent />
    </Suspense>
  );
}