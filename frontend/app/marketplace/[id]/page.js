"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getListingById } from "@/lib/listingsService";
import { useAuth } from "@/context/AuthContext";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export default function ListingDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImg, setActiveImg] = useState(0);

  const [showPhone, setShowPhone] = useState(false);

  const [msgText, setMsgText] = useState("Hi, is this still available?");
  const [msgSending, setMsgSending] = useState(false);
  const [msgSent, setMsgSent] = useState(false);
  const [msgError, setMsgError] = useState("");

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // ✅ Rental booking states
  const [showRentModal, setShowRentModal] = useState(false);
  const [rentStart, setRentStart] = useState("");
  const [rentEnd, setRentEnd] = useState("");
  const [renting, setRenting] = useState(false);
  const [rentError, setRentError] = useState("");

  const [showOffer, setShowOffer] = useState(false);
  const [offerAmt, setOfferAmt] = useState("");
  const [offerSent, setOfferSent] = useState(false);

  const [toast, setToast] = useState(null);

  // ── Fetch listing ─────────────────────────
  // useEffect(() => {
  //   if (!id) return;
  //   setLoading(true);
  //   getListingById(id)
  //     .then((data) => { setListing(data); setLoading(false); })
  //     .catch(() => { setError("Listing nahi mila."); setLoading(false); });
  // }, [id]);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    const fetchListing = async () => {
      setLoading(true);
      try {
        const data = await getListingById(id);
        if (!cancelled) {
          setListing(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError("Listing nahi mila.");
          setLoading(false);
        }
      }
    };

    fetchListing();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // ✅ Check if already liked/saved — /api/auth/me se
  useEffect(() => {
    if (!user || !id) return;
    const token = localStorage.getItem("token");
    fetch(`${BACKEND}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((u) => {
        // liked array mein id hai?
        if (Array.isArray(u.liked)) {
          setLiked(
            u.liked.some(
              (l) => l === id || l?._id === id || l?.toString() === id,
            ),
          );
        }
        // saved array mein id hai?
        if (Array.isArray(u.saved)) {
          setSaved(
            u.saved.some(
              (s) => s === id || s?._id === id || s?.toString() === id,
            ),
          );
        }
      })
      .catch(() => {});
  }, [user, id]);

  // ✅ Rental booking submit
  async function handleRent() {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!rentStart || !rentEnd) {
      setRentError("Start aur end date dono daalo");
      return;
    }
    if (new Date(rentEnd) <= new Date(rentStart)) {
      setRentError("End date start date ke baad honi chahiye");
      return;
    }

    setRenting(true);
    setRentError("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BACKEND}/api/rentals`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          listingId: listing._id,
          startDate: rentStart,
          endDate: rentEnd,
        }),
      });
      const data = await res.json();
      if (!data.success) {
        setRentError(data.message || "Rent karne mein dikkat aayi");
        return;
      }
      showToast("✅ Rental booked! Apni Rentals page pe dekho.");
      setShowRentModal(false);
      setTimeout(() => router.push("/rentals"), 1200);
    } catch {
      setRentError("Kuch galat ho gaya, dobara try karo");
    } finally {
      setRenting(false);
    }
  }

  function showToast(msg, type = "success") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  // ✅ Like toggle — /api/auth/like/:listingId
  async function handleLike() {
    if (!user) {
      router.push("/login");
      return;
    }
    setActionLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BACKEND}/api/auth/like/${id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setLiked(data.liked);
      showToast(data.liked ? "❤️ Liked!" : "Like hataya!");
    } catch {
      showToast("Like nahi hua.", "error");
    } finally {
      setActionLoading(false);
    }
  }

  // ✅ Save toggle — /api/auth/save/:listingId
  async function handleSave() {
    if (!user) {
      router.push("/login");
      return;
    }
    setActionLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BACKEND}/api/auth/save/${id}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setSaved(data.saved);
      showToast(data.saved ? "🔖 Saved!" : "Save hataya!");
    } catch {
      showToast("Save nahi hua.", "error");
    } finally {
      setActionLoading(false);
    }
  }

  async function handleSendMessage() {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!msgText.trim()) return;
    setMsgSending(true);
    setMsgError("");
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${BACKEND}/api/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          listingId: listing._id,
          receiverId: listing.seller?._id,
          text: msgText,
        }),
      });
      if (!res.ok) throw new Error();
      setMsgSent(true);
      showToast("Message bhej diya! Redirect ho raha hai...");
      setTimeout(() => router.push("/message"), 1500);
    } catch {
      setMsgError("Message send nahi hua. Dobara try karo.");
    } finally {
      setMsgSending(false);
    }
  }

  async function handleOffer() {
    if (!user) {
      router.push("/login");
      return;
    }
    if (!offerAmt || Number(offerAmt) <= 0) return;
    try {
      const token = localStorage.getItem("token");
      await fetch(`${BACKEND}/api/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          listingId: listing._id,
          receiverId: listing.seller?._id,
          text: `🤝 Offer: Maine ₹${Number(offerAmt).toLocaleString("en-IN")} ka offer bheja hai "${listing.title}" ke liye.`,
        }),
      });
      setOfferSent(true);
      showToast(
        `Offer ₹${Number(offerAmt).toLocaleString("en-IN")} bhej diya!`,
      );
      setTimeout(() => {
        setShowOffer(false);
        setOfferSent(false);
        setOfferAmt("");
      }, 2000);
    } catch {
      showToast("Offer nahi gaya.", "error");
    }
  }

  function getImgSrc(img) {
    if (!img) return "/placeholder.png";
    if (img.startsWith("http")) return img;
    return `${BACKEND}/uploads/${img}`;
  }

  if (loading)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 20px",
          color: "#888",
          fontSize: "1.1rem",
        }}
      >
        Loading...
      </div>
    );
  if (error)
    return (
      <div
        style={{ textAlign: "center", padding: "80px 20px", color: "#e74c3c" }}
      >
        {error}
      </div>
    );
  if (!listing) return null;

  const images = listing.images?.length
    ? listing.images
    : listing.image
      ? [listing.image]
      : [];
  const sellerSince = listing.seller?.createdAt
    ? new Date(listing.seller.createdAt).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      })
    : "N/A";
  const isMine =
    user &&
    listing.seller?._id?.toString() === (user._id || user.id)?.toString();

  return (
    <>
      <style>{`
        *{box-sizing:border-box}
        .d-root{min-height:100vh;background:#f2f4f5;font-family:'Segoe UI',Arial,sans-serif;color:#002f34}
        .d-toast{position:fixed;top:16px;right:16px;z-index:9999;padding:12px 20px;border-radius:10px;
          font-size:.9rem;font-weight:600;box-shadow:0 4px 20px rgba(0,0,0,.15);animation:slideIn .3s ease}
        .d-toast.success{background:#27ae60;color:#fff}
        .d-toast.error{background:#e74c3c;color:#fff}
        @keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}
        .d-container{max-width:1100px;margin:0 auto;padding:24px 16px}
        .d-back{display:inline-flex;align-items:center;gap:6px;color:#002f34;font-size:.95rem;
          text-decoration:none;font-weight:500;margin-bottom:18px}
        .d-back:hover{text-decoration:underline}
        .d-grid{display:grid;grid-template-columns:1fr 340px;gap:20px;align-items:start}
        @media(max-width:800px){.d-grid{grid-template-columns:1fr}}
        .d-gallery{background:#fff;border-radius:12px;overflow:hidden;
          box-shadow:0 1px 4px rgba(0,0,0,.08);margin-bottom:16px}
        .d-main-img{width:100%;height:340px;object-fit:cover;display:block;background:#eee}
        .d-no-img{width:100%;height:340px;display:flex;align-items:center;justify-content:center;
          background:#f8f8f8;color:#bbb;font-size:3rem}
        .d-thumbs{display:flex;gap:8px;padding:10px;overflow-x:auto}
        .d-thumb{width:64px;height:50px;object-fit:cover;border-radius:6px;
          border:2px solid transparent;cursor:pointer;flex-shrink:0;transition:border-color .2s}
        .d-thumb.active{border-color:#002f34}
        .d-card{background:#fff;border-radius:12px;padding:20px 22px;
          box-shadow:0 1px 4px rgba(0,0,0,.08);margin-bottom:16px}
        .d-price{font-size:1.75rem;font-weight:700;color:#002f34;margin-bottom:6px}
        .d-title{font-size:1.15rem;font-weight:600;margin-bottom:12px}
        .d-tags{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
        .d-tag{background:#f2f4f5;border-radius:20px;padding:3px 12px;font-size:.82rem;color:#555;font-weight:500}
        .d-overview{display:flex;gap:24px;flex-wrap:wrap;
          border-top:1px solid #f2f4f5;border-bottom:1px solid #f2f4f5;padding:14px 0;margin-bottom:14px}
        .d-ov label{font-size:.75rem;color:#888;display:block;margin-bottom:2px}
        .d-ov span{font-size:.95rem;font-weight:600;color:#002f34}
        .d-sec-title{font-size:1rem;font-weight:700;margin-bottom:8px;color:#002f34}
        .d-desc{font-size:.95rem;color:#444;line-height:1.7;white-space:pre-line}
        .d-posted{font-size:.8rem;color:#aaa;margin-top:10px;text-align:right}
        .d-right{display:flex;flex-direction:column;gap:16px}
        .d-price-card{background:#fff;border-radius:12px;padding:18px 20px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
        .d-price-card .d-price{font-size:2rem;margin-bottom:14px}
        .d-btn-primary{width:100%;padding:13px 0;background:#002f34;color:#fff;border:none;
          border-radius:8px;font-size:1rem;font-weight:700;cursor:pointer;margin-bottom:10px;
          letter-spacing:.5px;transition:background .2s}
        .d-btn-primary:hover{background:#004d54}
        .d-action-row{display:flex;gap:10px;margin-bottom:10px}
        .d-btn-like{flex:1;padding:12px 0;border-radius:8px;font-size:1rem;font-weight:700;
          cursor:pointer;border:2px solid #e74c3c;background:#fff;color:#e74c3c;transition:all .2s}
        .d-btn-like.active{background:#e74c3c;color:#fff}
        .d-btn-like:hover{background:#ffeaea}
        .d-btn-like.active:hover{background:#c0392b}
        .d-btn-save{flex:1;padding:12px 0;border-radius:8px;font-size:1rem;font-weight:700;
          cursor:pointer;border:2px solid #002f34;background:#fff;color:#002f34;transition:all .2s}
        .d-btn-save.active{background:#002f34;color:#fff}
        .d-btn-save:hover{background:#f2f4f5}
        .d-btn-save.active:hover{background:#004d54}
        .d-btn-like:disabled,.d-btn-save:disabled{opacity:.6;cursor:not-allowed}
        .d-seller-card{background:#fff;border-radius:12px;padding:18px 20px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
        .d-seller-head{display:flex;align-items:center;gap:12px;margin-bottom:14px;
          padding-bottom:12px;border-bottom:1px solid #f2f4f5}
        .d-avatar{width:48px;height:48px;border-radius:50%;background:#002f34;color:#fff;
          display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:700;flex-shrink:0}
        .d-seller-name{font-weight:700;font-size:1rem;margin-bottom:2px}
        .d-seller-since{font-size:.8rem;color:#888}
        .d-phone-btn{width:100%;padding:12px 0;background:#fff;color:#002f34;border:2px solid #002f34;
          border-radius:8px;font-size:.97rem;font-weight:700;cursor:pointer;margin-bottom:10px;
          display:flex;align-items:center;justify-content:center;gap:8px;transition:background .2s}
        .d-phone-btn:hover{background:#f2f4f5}
        .d-phone-revealed{font-size:1.05rem;font-weight:700;text-align:center;padding:10px;
          border:2px solid #23e5db;border-radius:8px;margin-bottom:10px;color:#002f34;letter-spacing:1px}
        .d-chat-card{background:#fff;border-radius:12px;padding:18px 20px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
        .d-chat-title{font-size:1rem;font-weight:700;margin-bottom:10px}
        .d-chat-textarea{width:100%;border:1.5px solid #ddd;border-radius:8px;padding:10px;
          font-size:.93rem;font-family:inherit;resize:vertical;min-height:80px;outline:none;
          transition:border-color .2s}
        .d-chat-textarea:focus{border-color:#002f34}
        .d-chat-send{width:100%;margin-top:8px;padding:11px 0;background:#23e5db;color:#002f34;
          border:none;border-radius:8px;font-size:.97rem;font-weight:700;cursor:pointer;transition:background .2s}
        .d-chat-send:hover{background:#1bc8bf}
        .d-chat-send:disabled{opacity:.6;cursor:not-allowed}
        .d-msg-sent{color:#27ae60;font-size:.9rem;margin-top:6px;text-align:center}
        .d-msg-error{color:#e74c3c;font-size:.85rem;margin-top:6px}
        .d-loc-card{background:#fff;border-radius:12px;padding:18px 20px;box-shadow:0 1px 4px rgba(0,0,0,.08)}
        .d-loc-name{font-size:.97rem;font-weight:600;margin-bottom:10px}
        .d-map{width:100%;height:160px;border:none;border-radius:8px;background:#eee}
        .d-overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:1000;
          display:flex;align-items:center;justify-content:center;padding:20px}
        .d-modal{background:#fff;border-radius:16px;padding:28px;width:100%;max-width:400px;
          box-shadow:0 8px 40px rgba(0,0,0,.2)}
        .d-modal h3{font-size:1.1rem;font-weight:700;margin-bottom:4px}
        .d-modal p{font-size:.85rem;color:#888;margin-bottom:16px}
        .d-offer-input{width:100%;padding:12px 14px;border:1.5px solid #ddd;border-radius:8px;
          font-size:1rem;outline:none;margin-bottom:12px}
        .d-offer-input:focus{border-color:#002f34}
        .d-modal-btns{display:flex;gap:10px}
        .d-modal-cancel{flex:1;padding:11px 0;background:#f2f4f5;color:#555;border:none;
          border-radius:8px;font-size:.95rem;font-weight:600;cursor:pointer}
        .d-modal-send{flex:2;padding:11px 0;background:#002f34;color:#fff;border:none;
          border-radius:8px;font-size:.95rem;font-weight:700;cursor:pointer;transition:background .2s}
        .d-modal-send:hover{background:#004d54}
        .d-offer-success{color:#27ae60;font-weight:600;text-align:center;padding:8px 0}
        .d-edit-btn{width:100%;padding:11px 0;background:#f39c12;color:#fff;border:none;
          border-radius:8px;font-size:.97rem;font-weight:700;cursor:pointer;margin-bottom:10px;transition:background .2s}
        .d-edit-btn:hover{background:#e67e22}
      `}</style>

      {toast && <div className={`d-toast ${toast.type}`}>{toast.msg}</div>}

      {showOffer && (
        <div className="d-overlay" onClick={() => setShowOffer(false)}>
          <div className="d-modal" onClick={(e) => e.stopPropagation()}>
            <h3>🤝 Make an Offer</h3>
            <p>
              Listing Price: ₹{Number(listing.price).toLocaleString("en-IN")}
            </p>
            {offerSent ? (
              <div className="d-offer-success">
                ✅ Offer seller ko bhej diya gaya!
              </div>
            ) : (
              <>
                <input
                  className="d-offer-input"
                  type="number"
                  placeholder="Apna offer amount daalo (₹)"
                  value={offerAmt}
                  onChange={(e) => setOfferAmt(e.target.value)}
                  min="1"
                />
                <div className="d-modal-btns">
                  <button
                    className="d-modal-cancel"
                    onClick={() => setShowOffer(false)}
                  >
                    Cancel
                  </button>
                  <button className="d-modal-send" onClick={handleOffer}>
                    Send Offer 🚀
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showRentModal && (
        <div className="d-overlay" onClick={() => setShowRentModal(false)}>
          <div className="d-modal" onClick={(e) => e.stopPropagation()}>
            <h3>📅 Rent This Item</h3>
            <p>₹{Number(listing.price).toLocaleString("en-IN")}/day</p>
            <label
              style={{
                display: "block",
                fontSize: ".82rem",
                fontWeight: 600,
                marginBottom: 4,
                color: "#555",
              }}
            >
              Start Date
            </label>
            <input
              className="d-offer-input"
              type="date"
              value={rentStart}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setRentStart(e.target.value)}
            />
            <label
              style={{
                display: "block",
                fontSize: ".82rem",
                fontWeight: 600,
                marginBottom: 4,
                color: "#555",
              }}
            >
              End Date
            </label>
            <input
              className="d-offer-input"
              type="date"
              value={rentEnd}
              min={rentStart || new Date().toISOString().split("T")[0]}
              onChange={(e) => setRentEnd(e.target.value)}
            />
            {rentStart &&
              rentEnd &&
              new Date(rentEnd) > new Date(rentStart) && (
                <p
                  style={{
                    fontSize: ".85rem",
                    color: "#002f34",
                    fontWeight: 600,
                    marginBottom: 10,
                  }}
                >
                  Total: ₹
                  {(
                    Math.ceil(
                      (new Date(rentEnd) - new Date(rentStart)) / 86400000,
                    ) * listing.price
                  ).toLocaleString("en-IN")}{" "}
                  (
                  {Math.ceil(
                    (new Date(rentEnd) - new Date(rentStart)) / 86400000,
                  )}{" "}
                  din)
                </p>
              )}
            {rentError && (
              <div className="d-msg-error" style={{ marginBottom: 10 }}>
                {rentError}
              </div>
            )}
            <div className="d-modal-btns">
              <button
                className="d-modal-cancel"
                onClick={() => setShowRentModal(false)}
              >
                Cancel
              </button>
              <button
                className="d-modal-send"
                onClick={handleRent}
                disabled={renting}
              >
                {renting ? "Booking..." : "Confirm Rent 🚀"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="d-root">
        <div className="d-container">
          <Link href="/marketplace" className="d-back">
            ← Back to Marketplace
          </Link>

          <div className="d-grid">
            {/* LEFT */}
            <div>
              <div className="d-gallery">
                {images.length > 0 ? (
                  <img
                    src={getImgSrc(images[activeImg])}
                    alt={listing.title}
                    className="d-main-img"
                    onError={(e) => (e.target.src = "/placeholder.png")}
                  />
                ) : (
                  <div className="d-no-img">📷</div>
                )}
                {images.length > 1 && (
                  <div className="d-thumbs">
                    {images.map((img, i) => (
                      <img
                        key={i}
                        src={getImgSrc(img)}
                        className={`d-thumb${activeImg === i ? " active" : ""}`}
                        onClick={() => setActiveImg(i)}
                        alt=""
                        onError={(e) => (e.target.src = "/placeholder.png")}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="d-card">
                <div className="d-price">
                  ₹{Number(listing.price).toLocaleString("en-IN")}
                </div>
                <div className="d-title">{listing.title}</div>
                <div className="d-tags">
                  {listing.category && (
                    <span className="d-tag">{listing.category}</span>
                  )}
                  {listing.condition && (
                    <span className="d-tag">{listing.condition}</span>
                  )}
                  {listing.type && (
                    <span className="d-tag">{listing.type}</span>
                  )}
                </div>
                <div className="d-overview">
                  {listing.location && (
                    <div className="d-ov">
                      <label>Location</label>
                      <span>{listing.location}</span>
                    </div>
                  )}
                  {listing.year && (
                    <div className="d-ov">
                      <label>Year</label>
                      <span>{listing.year}</span>
                    </div>
                  )}
                </div>
                <div className="d-sec-title">Description</div>
                <div className="d-desc">
                  {listing.description || "No description provided."}
                </div>
                <div className="d-posted">
                  Posted:{" "}
                  {listing.createdAt
                    ? new Date(listing.createdAt).toLocaleDateString("en-IN")
                    : "N/A"}
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="d-right">
              <div className="d-price-card">
                <div className="d-price">
                  ₹{Number(listing.price).toLocaleString("en-IN")}
                </div>
                {isMine ? (
                  <button
                    className="d-edit-btn"
                    onClick={() => router.push(`/sell?editId=${listing._id}`)}
                  >
                    ✏️ Edit My Listing
                  </button>
                ) : listing.type === "rent" ? (
                  <>
                    <button
                      className="d-btn-primary"
                      onClick={() => setShowRentModal(true)}
                    >
                      📅 Rent This Item
                    </button>
                    <div className="d-action-row">
                      <button
                        className={`d-btn-like${liked ? " active" : ""}`}
                        onClick={handleLike}
                        disabled={actionLoading}
                      >
                        {liked ? "❤️ Liked" : "🤍 Like"}
                      </button>
                      <button
                        className={`d-btn-save${saved ? " active" : ""}`}
                        onClick={handleSave}
                        disabled={actionLoading}
                      >
                        {saved ? "🔖 Saved" : "📌 Save"}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <button
                      className="d-btn-primary"
                      onClick={() => setShowOffer(true)}
                    >
                      🤝 Make Offer
                    </button>
                    {/* ✅ Like + Save buttons side by side */}
                    <div className="d-action-row">
                      <button
                        className={`d-btn-like${liked ? " active" : ""}`}
                        onClick={handleLike}
                        disabled={actionLoading}
                      >
                        {liked ? "❤️ Liked" : "🤍 Like"}
                      </button>
                      <button
                        className={`d-btn-save${saved ? " active" : ""}`}
                        onClick={handleSave}
                        disabled={actionLoading}
                      >
                        {saved ? "🔖 Saved" : "📌 Save"}
                      </button>
                    </div>
                  </>
                )}
              </div>

              <div className="d-seller-card">
                <div className="d-sec-title">Seller Details</div>
                <div className="d-seller-head">
                  <div className="d-avatar">
                    {(listing.seller?.name || "S")[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="d-seller-name">
                      {listing.seller?.name || "Seller"}
                    </div>
                    <div className="d-seller-since">
                      Member since {sellerSince}
                    </div>
                  </div>
                </div>
                {showPhone ? (
                  <div className="d-phone-revealed">
                    📞 {listing.seller?.phone || "Not provided"}
                  </div>
                ) : (
                  <button
                    className="d-phone-btn"
                    onClick={() => {
                      if (!user) {
                        router.push("/login");
                        return;
                      }
                      setShowPhone(true);
                    }}
                  >
                    📞 Show Phone Number
                  </button>
                )}
              </div>

              {!isMine && (
                <div className="d-chat-card">
                  <div className="d-chat-title">💬 Chat with Seller</div>
                  {msgSent ? (
                    <div className="d-msg-sent">
                      ✅ Message bhej diya! Redirect ho raha hai...
                    </div>
                  ) : (
                    <>
                      <textarea
                        className="d-chat-textarea"
                        placeholder="Hi, is this still available?"
                        value={msgText}
                        onChange={(e) => setMsgText(e.target.value)}
                      />
                      {msgError && (
                        <div className="d-msg-error">{msgError}</div>
                      )}
                      <button
                        className="d-chat-send"
                        onClick={handleSendMessage}
                        disabled={msgSending}
                      >
                        {msgSending ? "Sending..." : "Send Message"}
                      </button>
                    </>
                  )}
                </div>
              )}

              {listing.location && (
                <div className="d-loc-card">
                  <div className="d-sec-title">Location</div>
                  <div className="d-loc-name">📍 {listing.location}</div>
                  <iframe
                    className="d-map"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(listing.location)}&output=embed`}
                    allowFullScreen
                    loading="lazy"
                    title="map"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
