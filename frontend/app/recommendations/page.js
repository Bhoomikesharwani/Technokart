"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import axios from "axios";

export default function RecommendationsPage() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [aiText, setAiText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const userId = user?.id || user?._id;

  useEffect(() => {
    if (userId) {
      fetchRecommendations(userId);
    } else if (user && !userId) {
      setError("User ID not found. Please login again.");
      setLoading(false);
    } else if (!user) {
      setLoading(false);
    }
  }, [user, userId]);

  const fetchRecommendations = async (id) => {
    try {
      setLoading(true);
      const backendUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      const res = await axios.get(`${backendUrl}/api/recommendations/${id}`);
      setProducts(res.data.recommendedProducts || []);
      setAiText(res.data.aiExplanation || "");
    } catch (err) {
      console.error(err);
      setError("Could not load recommendations. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#fdf9f5] flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">🤖</div>
          <p className="text-slate-500 text-lg animate-pulse">
            Finding best picks for you...
          </p>
        </div>
      </div>
    );
  }

  // Not logged in
  if (!user) {
    return (
      <div className="min-h-screen bg-[#fdf9f5] flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <p className="text-slate-600 text-lg font-medium mb-4">
            Please login to see recommendations.
          </p>
          <Link
            href="/login"
            className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition"
          >
            Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdf9f5] p-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        🤖 AI Recommendations
      </h1>
      <p className="text-slate-400 mb-6">
        Personalized picks for you, {user.name?.split(" ")[0]}
      </p>

      {/* AI Explanation Box */}
      {aiText && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 mb-8">
          <h2 className="text-lg font-bold text-orange-700 mb-2">
            ✨ Why these picks?
          </h2>
          <p className="text-slate-600 leading-7">{aiText}</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-red-500">{error}</p>
        </div>
      )}

      {/* Products Grid */}
      {products.length === 0 && !error ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-4">📦</div>
          <p className="text-slate-400 text-lg">
            No recommendations yet. Complete your profile!
          </p>
          <Link
            href="/profile"
            className="inline-block mt-4 bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:bg-orange-600 transition"
          >
            Complete Profile
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product._id}
              href={`/marketplace/${product._id}`}
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow block group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={
                    product.images?.[0]
                      ? product.images[0].startsWith("http")
                        ? product.images[0]
                        : `${process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000"}/uploads/${product.images[0]}`
                      : "/placeholder.png"
                  }
                  alt={product.title || product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => (e.target.src = "/placeholder.png")}
                />
                <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  ✅ For You
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-slate-900 mb-1 truncate">
                  {product.title || product.name}
                </h3>
                <p className="text-orange-500 font-bold text-lg">
                  ₹{Number(product.price).toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  📍 {product.location || "Location not specified"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  🏷️ {product.category || "General"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
