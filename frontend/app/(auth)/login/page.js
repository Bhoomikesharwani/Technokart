"use client";

import { GoogleLogin } from "@react-oauth/google";
import React, { useState } from "react";
import { Rocket, Eye, EyeOff, CheckCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, googleLogin } = useAuth();

  // ── Email/Password login ──────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login fail hua");
      login(data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Google login ──────────────────────────────────────────────
  const handleGoogle = async (credentialResponse) => {
    setError("");
    const result = await googleLogin(credentialResponse.credential);
    if (!result.success) setError(result.message);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-white">
      {/* Left Branding */}
      <div className="w-full md:w-1/2 bg-[#0B192E] p-8 md:p-16 flex flex-col justify-start pt-16 text-white relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-5%] left-[-5%] w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-12">
            <div className="bg-orange-500 p-2 rounded-lg shadow-lg">
              <Rocket className="text-white" size={28} />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">TechnoKart</h1>
          </div>
          <h2 className="text-3xl md:text-4xl font-medium leading-tight mb-10 max-w-md text-slate-100">
            Your campus marketplace for buying, selling, and exchanging
            everything you need.
          </h2>
          <ul className="space-y-6 text-lg text-slate-300">
            {[
              "Buy & sell textbooks, electronics, and more.",
              "Exchange items directly with other students.",
              "Verified student profiles for safe transactions.",
              "Chat directly with buyers and sellers.",
            ].map((text) => (
              <li key={text} className="flex items-start gap-4">
                <CheckCircle
                  className="text-orange-500 shrink-0 mt-1"
                  size={24}
                />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center items-center">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-gray-800">
              Welcome back 👋
            </h2>
            <p className="text-gray-500 mt-2 text-lg">
              Sign in to your TechnoKart account
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-2 tracking-widest">
                Email
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full border-b-2 border-gray-100 py-3 focus:border-orange-500 outline-none transition-all text-gray-700 placeholder:text-gray-300 text-lg"
              />
            </div>

            <div className="relative">
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-2 tracking-widest">
                Password
              </label>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border-b-2 border-gray-100 py-3 focus:border-orange-500 outline-none transition-all text-gray-700 placeholder:text-gray-300 text-lg"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 bottom-4 text-gray-300 hover:text-gray-500 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF6B00] hover:bg-[#e66000] disabled:opacity-60 text-white font-bold py-4 rounded-xl mt-6 shadow-xl shadow-orange-100 transition-all active:scale-[0.98] text-lg"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100" />
            </div>
            <span className="relative px-4 bg-white text-sm text-gray-400 uppercase tracking-widest">
              or
            </span>
          </div>

          {/* GOOGLE LOGIN BUTTON */}
   {/* GOOGLE LOGIN */}
<div className="flex justify-center mt-6">
  <GoogleLogin
    onSuccess={handleGoogle}
    onError={() => setError("Google login failed")}
  />
</div>
          <p className="text-center mt-8 text-gray-600">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="text-[#FF6B00] font-bold hover:underline"
            >
              Create one
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
