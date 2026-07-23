"use client";

import { useAuth } from "@/context/AuthContext";
import React, { useState } from "react";
import { CheckCircle, Rocket, Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    college: "",
    year: "",
    department: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!form.name || !form.email || !form.password) {
      return setError("Sab required fields bharo");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Passwords match nahi kar rahe");
    }
    if (form.password.length < 6) {
      return setError("Password kam se kam 6 characters ka hona chahiye");
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          college: form.college,
          year: form.year,
          department: form.department,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      // Token aur user save karo
      localStorage.setItem("token", data.token);
      login(data.user, data.token);

      // Marketplace pe bhejo
      router.push("/marketplace");
    } catch (err) {
      setError("Server se connect nahi ho pa raha. Backend chalu hai?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans bg-white">
      {/* Left Branding */}
      <div className="w-full md:w-1/2 bg-[#0B192E] p-8 md:p-16 flex flex-col justify-start pt-16 text-white relative overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-96 h-96 bg-orange-600/5 rounded-full blur-3xl"></div>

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
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-4">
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
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              Create Account <span className="animate-bounce">🚀</span>
            </h2>
            <p className="text-gray-500 mt-1">Join the campus marketplace</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 placeholder:text-gray-300"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@college.ac.in"
                className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 placeholder:text-gray-300"
              />
              <p className="text-[10px] text-gray-400 italic mt-1">
                Use your .edu/.ac.in email for verified badge ✓
              </p>
            </div>

            {/* Password */}
            <div className="grid grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                  Password
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Min 6 chars"
                  className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 placeholder:text-gray-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 bottom-3 text-gray-300 hover:text-gray-500"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                  Confirm
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter"
                  className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* College */}
            <div>
              <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                College / University
              </label>
              <input
                type="text"
                name="college"
                value={form.college}
                onChange={handleChange}
                placeholder="e.g., SIRT Bhopal"
                className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 placeholder:text-gray-300"
              />
            </div>

            {/* Year & Department */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                  Year
                </label>
                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 bg-transparent cursor-pointer"
                >
                  <option value="">Select</option>
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-500 uppercase mb-1 tracking-widest">
                  Department
                </label>
                <input
                  type="text"
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  placeholder="e.g., CSE"
                  className="w-full border-b-2 border-gray-100 py-2 focus:border-orange-500 outline-none transition-colors text-gray-700 placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#FF6B00] hover:bg-[#e66000] disabled:bg-orange-300 text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-orange-100 transition-all active:scale-[0.98]"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-gray-500">
            Already have an account?{" "}
            <a href="/login" className="text-black font-bold hover:underline">
              Log in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
