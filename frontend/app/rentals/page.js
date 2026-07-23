// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import {
//   Box, Clock, CreditCard, ArrowUpRight, AlertCircle, Plus, Inbox,
//   Bell, Search, LayoutDashboard, Calendar, ArrowLeftRight,
//   CheckCircle2, Circle, Filter, ChevronDown, Sparkles, ChevronRight,
//   Star, ShoppingCart, Mail, MessageSquare, Phone, Settings2,
//   AlertTriangle, RefreshCw, Wallet, X, Minus, Info,
//   Shield, Zap, ArrowRight, Check,
// } from "lucide-react";

// /* ─────────────────────────────────────────
//    TAILWIND CUSTOM CLASSES — add to globals.css
//    .shadow-soft  { box-shadow: 0 2px 12px rgba(255,107,44,0.08); }
//    .shadow-premium { box-shadow: 0 8px 32px rgba(255,107,44,0.14); }
//    .bg-surface-cream { background: #FFF8F0; }
//    .bg-primary { background: #FF6B2C; }
//    .bg-primary-dark { background: #e55a1f; }
//    .bg-primary-light { background: #FFF0E8; }
//    .text-primary { color: #FF6B2C; }
//    .text-text-primary { color: #1A1A2E; }
//    .text-text-secondary { color: #6B7280; }
//    .text-text-muted { color: #9CA3AF; }
//    .border-primary { border-color: #FF6B2C; }
//    (These are already in your globals.css)
// ───────────────────────────────────────── */

// /* ══════════════════════════════════════════
//    DEMO DATA
// ══════════════════════════════════════════ */
// const RENTALS = [
//   {
//     id: "1",
//     product: {
//       name: "MacBook Pro M2",
//       category: "Laptops",
//       image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600",
//     },
//     status: "active",
//     startDate: "2026-05-01",
//     endDate: "2026-05-15",
//     dailyRate: 400,
//     depositAmount: 5000,
//   },
//   {
//     id: "2",
//     product: {
//       name: "Casio FX-991ES",
//       category: "Calculators",
//       image: "https://images.unsplash.com/photo-1574607383476-f517f220d1c0?auto=format&fit=crop&q=80&w=600",
//     },
//     status: "active",
//     startDate: "2026-05-08",
//     endDate: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(),
//     dailyRate: 10,
//     depositAmount: 200,
//   },
// ];

// const RECOMMENDATIONS = [
//   { name: "iPad Air", category: "Tablets", pricePerDay: 200, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400" },
//   { name: "Sony WH-1000XM5", category: "Audio", pricePerDay: 150, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400" },
//   { name: "Canon EOS R6", category: "Photography", pricePerDay: 500, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400" },
//   { name: "Scientific Drawing Set", category: "Stationery", pricePerDay: 5, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=400" },
// ];

// const NOTIFICATIONS = [
//   { id: 1, type: "reminder", title: "Due Tomorrow", message: "Your Casio FX-991ES is due tomorrow.", time: "2h ago", read: false },
//   { id: 2, type: "extension", title: "Extension Approved", message: "MacBook Pro extension approved for 5 days.", time: "5h ago", read: false },
//   { id: 3, type: "general", title: "Welcome to Rentor", message: "Start exploring affordable campus rentals.", time: "1d ago", read: true },
// ];

// const TIMELINE_STEPS = [
//   { id: "booked", label: "Booked" },
//   { id: "approved", label: "Approved" },
//   { id: "picked_up", label: "Picked Up" },
//   { id: "active", label: "Active" },
//   { id: "returning", label: "Returning" },
//   { id: "completed", label: "Completed" },
// ];

// /* ══════════════════════════════════════════
//    SUB-COMPONENTS
// ══════════════════════════════════════════ */

// /* ── Sidebar ── */
// function Sidebar() {
//   const navItems = [
//     { icon: <LayoutDashboard size={20} />, label: "Dashboard", active: true },
//     { icon: <Box size={20} />, label: "My Rentals" },
//     { icon: <ArrowLeftRight size={20} />, label: "Extensions" },
//     { icon: <Calendar size={20} />, label: "History" },
//   ];
//   return (
//     <aside className="hidden lg:flex w-72 flex-col bg-white border-r border-orange-100 p-6 fixed h-full z-20">
//       {/* Logo */}
//       <div className="flex items-center gap-3 mb-10 px-2">
//         <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-black text-xl">R</div>
//         <span className="text-2xl font-extrabold text-text-primary tracking-tight">Rentor</span>
//       </div>

//       {/* Nav */}
//       <nav className="flex-1 flex flex-col gap-1">
//         {navItems.map((item) => (
//           <button
//             key={item.label}
//             className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all text-left ${
//               item.active
//                 ? "bg-primary-light text-primary"
//                 : "text-text-secondary hover:bg-orange-50 hover:text-primary"
//             }`}
//           >
//             <span className={item.active ? "text-primary" : "text-text-muted"}>{item.icon}</span>
//             {item.label}
//           </button>
//         ))}
//       </nav>

//       {/* Upgrade card */}
//       <div className="mt-auto p-4 bg-primary-light rounded-2xl border border-primary/10">
//         <p className="text-sm font-bold text-primary mb-1">Premium Plan</p>
//         <p className="text-xs text-orange-700/70 mb-3 leading-relaxed">
//           Unlimited active rentals &amp; zero security deposit.
//         </p>
//         <button className="w-full py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-dark transition-colors">
//           Upgrade Now
//         </button>
//       </div>
//     </aside>
//   );
// }

// /* ── Notification Center ── */
// function NotificationCenter() {
//   const [open, setOpen] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const getIcon = (type) => {
//     if (type === "reminder") return <Clock size={15} className="text-primary" />;
//     if (type === "extension") return <Check size={15} className="text-green-500" />;
//     return <Info size={15} className="text-blue-500" />;
//   };

//   return (
//     <div className="relative" ref={ref}>
//       <button
//         onClick={() => setOpen(!open)}
//         className="relative h-10 w-10 rounded-xl bg-surface-cream flex items-center justify-center text-text-secondary hover:bg-primary-light hover:text-primary transition-all"
//       >
//         <Bell size={20} />
//         <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary border-2 border-white rounded-full" />
//       </button>

//       {open && (
//         <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-premium border border-orange-100 overflow-hidden z-50">
//           <div className="p-4 border-b border-orange-50 flex items-center justify-between">
//             <h3 className="font-bold text-text-primary">Notifications</h3>
//             <button className="text-xs text-primary font-semibold hover:underline">Mark all as read</button>
//           </div>
//           <div className="max-h-80 overflow-y-auto">
//             {NOTIFICATIONS.map((n) => (
//               <div key={n.id} className={`p-4 border-b border-orange-50 last:border-0 cursor-pointer hover:bg-orange-50/50 transition-colors ${!n.read ? "bg-primary-light/30" : ""}`}>
//                 <div className="flex gap-3">
//                   <div className="mt-0.5">{getIcon(n.type)}</div>
//                   <div className="flex-1">
//                     <p className="text-sm font-semibold text-text-primary flex items-center gap-1.5">
//                       {n.title}
//                       {!n.read && <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full" />}
//                     </p>
//                     <p className="text-xs text-text-secondary mt-0.5">{n.message}</p>
//                     <p className="text-[10px] text-text-muted mt-1.5 uppercase font-semibold">{n.time}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//           <div className="p-3 text-center bg-orange-50/30">
//             <button className="text-xs font-bold text-text-secondary hover:text-primary transition-colors">View All Notifications</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ── Stats Card ── */
// function StatsCard({ label, value, icon, colorClass }) {
//   const textColor = colorClass.replace("bg-", "text-");
//   const bgLight = colorClass + "/10";
//   return (
//     <div className="p-6 rounded-3xl bg-white border border-orange-100 shadow-soft relative overflow-hidden group hover:shadow-premium transition-all duration-300">
//       <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ${colorClass}`} />
//       <div className={`p-3 rounded-2xl ${bgLight} inline-flex mb-4 relative z-10`}>
//         {React.cloneElement(icon, { size: 22, className: textColor })}
//       </div>
//       <p className="text-text-secondary text-sm font-medium mb-1 relative z-10">{label}</p>
//       <p className="text-3xl font-bold text-text-primary relative z-10">{value}</p>
//     </div>
//   );
// }

// /* ── Rental Timeline ── */
// function RentalTimeline({ currentStatus }) {
//   const currentIndex = TIMELINE_STEPS.findIndex((s) => s.id === currentStatus);
//   const pct = (currentIndex / (TIMELINE_STEPS.length - 1)) * 100;
//   return (
//     <div className="w-full py-4">
//       <div className="relative flex justify-between items-center">
//         {/* Track */}
//         <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-gray-100 z-0">
//           <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${pct}%` }} />
//         </div>
//         {TIMELINE_STEPS.map((step, i) => {
//           const done = i < currentIndex;
//           const active = i === currentIndex;
//           return (
//             <div key={step.id} className="flex flex-col items-center z-10">
//               <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-500 ${
//                 done ? "bg-primary text-white" : active ? "bg-white border-2 border-primary text-primary animate-pulse" : "bg-white border-2 border-gray-200 text-gray-300"
//               }`}>
//                 {done ? <CheckCircle2 size={16} /> : <Circle size={10} fill={active ? "currentColor" : "none"} />}
//               </div>
//               <span className={`text-[9px] uppercase font-bold mt-1.5 tracking-wide ${active ? "text-primary" : "text-text-muted"}`}>
//                 {step.label}
//               </span>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// /* ── Reminder Settings ── */
// function ReminderSettings({ nextReminder }) {
//   const [open, setOpen] = useState(false);
//   const [channels, setChannels] = useState({ email: true, sms: false, whatsapp: false });
//   const ref = useRef(null);

//   useEffect(() => {
//     const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
//     document.addEventListener("mousedown", h);
//     return () => document.removeEventListener("mousedown", h);
//   }, []);

//   const toggle = (k) => setChannels((p) => ({ ...p, [k]: !p[k] }));

//   return (
//     <div className="relative" ref={ref}>
//       <div className="flex items-center gap-2 bg-primary-light/50 px-3 py-2 rounded-xl border border-primary/10 cursor-pointer" onClick={() => setOpen(!open)}>
//         <div className="flex -space-x-1">
//           {channels.email && <div className="w-6 h-6 rounded-full bg-white border border-primary/20 flex items-center justify-center"><Mail size={11} className="text-primary" /></div>}
//           {channels.sms && <div className="w-6 h-6 rounded-full bg-white border border-primary/20 flex items-center justify-center"><MessageSquare size={11} className="text-primary" /></div>}
//           {channels.whatsapp && <div className="w-6 h-6 rounded-full bg-white border border-primary/20 flex items-center justify-center"><Phone size={11} className="text-primary" /></div>}
//         </div>
//         <span className="text-[10px] font-bold text-primary uppercase tracking-wider">
//           {nextReminder ? `Next: ${nextReminder}` : "Reminders Active"}
//         </span>
//         <Settings2 size={13} className="text-primary" />
//       </div>

//       {open && (
//         <div className="absolute left-0 bottom-full mb-2 w-44 bg-white rounded-2xl shadow-premium border border-orange-100 p-4 z-20">
//           <h4 className="text-[10px] font-bold text-text-primary uppercase tracking-wider mb-3">Reminder Channels</h4>
//           <div className="space-y-3">
//             {[{ key: "email", icon: <Mail size={13} />, label: "Email" },
//               { key: "sms", icon: <MessageSquare size={13} />, label: "SMS" },
//               { key: "whatsapp", icon: <Phone size={13} />, label: "WhatsApp" }].map(({ key, icon, label }) => (
//               <div key={key} className="flex items-center justify-between cursor-pointer" onClick={() => toggle(key)}>
//                 <div className="flex items-center gap-2">
//                   <span className={channels[key] ? "text-primary" : "text-text-muted"}>{icon}</span>
//                   <span className={`text-xs font-medium ${channels[key] ? "text-text-primary" : "text-text-muted"}`}>{label}</span>
//                 </div>
//                 <div className={`w-8 h-4 rounded-full relative transition-colors ${channels[key] ? "bg-primary" : "bg-gray-200"}`}>
//                   <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${channels[key] ? "left-[18px]" : "left-0.5"}`} />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ── Late Fee Warning ── */
// function LateFeeWarning({ daysLeft, fee }) {
//   if (daysLeft > 2) return null;
//   const overdue = daysLeft <= 0;
//   return (
//     <div className={`flex items-center gap-3 px-3 py-2 rounded-xl border ${overdue ? "bg-red-50 border-red-100 text-red-700" : "bg-amber-50 border-amber-100 text-amber-700"}`}>
//       <div className={`p-1.5 rounded-lg ${overdue ? "bg-red-100" : "bg-amber-100"}`}>
//         <AlertCircle size={14} />
//       </div>
//       <div>
//         <p className="text-xs font-bold">{overdue ? "Overdue! Late fee applied." : "Due soon! Late fee starts tomorrow."}</p>
//         <p className="text-[10px] opacity-75">₹{fee}/day after deadline</p>
//       </div>
//     </div>
//   );
// }

// /* ── Rental Card Skeleton ── */
// function RentalCardSkeleton() {
//   return (
//     <div className="bg-white rounded-3xl border border-orange-50 p-6 animate-pulse mb-5">
//       <div className="flex flex-col md:flex-row gap-6">
//         <div className="md:w-1/3 h-48 bg-orange-50 rounded-2xl" />
//         <div className="md:w-2/3 space-y-4 flex flex-col justify-between">
//           <div className="flex justify-between gap-4">
//             <div className="space-y-2">
//               <div className="h-5 w-44 bg-orange-50 rounded-lg" />
//               <div className="h-3 w-24 bg-orange-50 rounded-lg" />
//             </div>
//             <div className="h-9 w-32 bg-orange-50 rounded-xl" />
//           </div>
//           <div className="grid grid-cols-2 gap-4">
//             <div className="h-12 bg-orange-50 rounded-xl" />
//             <div className="h-12 bg-orange-50 rounded-xl" />
//           </div>
//           <div className="h-3 w-full bg-orange-50 rounded-full" />
//           <div className="flex gap-3">
//             <div className="h-11 flex-1 bg-orange-50 rounded-xl" />
//             <div className="h-11 flex-1 bg-orange-50 rounded-xl" />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ── Rental Card ── */
// function RentalCard({ rental, onExtend, onReturn, onReport }) {
//   const { product, status, endDate, depositAmount } = rental;
//   const [timeLeft] = useState("12h 45m 20s");

//   const statusStyle = {
//     active: "bg-green-100 text-green-700",
//     booked: "bg-blue-100 text-blue-700",
//     overdue: "bg-red-100 text-red-700",
//   }[status] ?? "bg-orange-100 text-orange-700";

//   return (
//     <div className="bg-white rounded-3xl border border-orange-100 shadow-soft hover:shadow-premium transition-all duration-500 overflow-hidden group mb-5">
//       <div className="flex flex-col md:flex-row">
//         {/* Image */}
//         <div className="md:w-1/3 relative h-52 md:h-auto overflow-hidden">
//           <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
//           <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
//           <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow ${statusStyle}`}>
//             {status}
//           </span>
//           <div className="absolute bottom-4 left-4 md:hidden">
//             <p className="text-white font-bold text-lg leading-tight">{product.name}</p>
//             <p className="text-white/75 text-xs">{product.category}</p>
//           </div>
//         </div>

//         {/* Body */}
//         <div className="md:w-2/3 p-6 flex flex-col">
//           {/* Head */}
//           <div className="hidden md:flex justify-between items-start mb-5">
//             <div>
//               <h3 className="text-xl font-extrabold text-text-primary group-hover:text-primary transition-colors">{product.name}</h3>
//               <p className="text-sm text-text-secondary">{product.category}</p>
//             </div>
//             <div className="flex items-center gap-2 bg-primary-light text-primary px-3 py-1.5 rounded-xl font-bold text-sm">
//               <Clock size={14} /> <span className="tabular-nums">{timeLeft}</span>
//             </div>
//           </div>

//           {/* Meta */}
//           <div className="grid grid-cols-2 gap-4 mb-5">
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-surface-cream rounded-xl text-text-muted"><Calendar size={17} /></div>
//               <div>
//                 <p className="text-[10px] uppercase font-bold text-text-muted tracking-wider">Due Date</p>
//                 <p className="text-sm font-bold">{new Date(endDate).toLocaleDateString()}</p>
//               </div>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="p-2 bg-surface-cream rounded-xl text-text-muted"><Wallet size={17} /></div>
//               <div>
//                 <p className="text-[10px] uppercase font-bold text-text-muted tracking-wider">Security Deposit</p>
//                 <p className="text-sm font-bold text-green-600">₹{depositAmount} <span className="text-[10px] text-text-muted font-normal">(Refundable)</span></p>
//               </div>
//             </div>
//           </div>

//           {/* Timeline */}
//           <RentalTimeline currentStatus={status} />

//           {/* Reminder + Late fee */}
//           <div className="flex flex-wrap items-center justify-between gap-3 mt-2 mb-5">
//             <ReminderSettings nextReminder="12 hours" />
//             <LateFeeWarning daysLeft={1} fee={50} />
//           </div>

//           {/* Actions */}
//           <div className="flex flex-wrap gap-3">
//             <button onClick={() => onExtend(rental)} className="btn-primary flex-1 min-w-[130px] py-2.5 text-sm">
//               <RefreshCw size={15} /> Extend Rental
//             </button>
//             <button onClick={() => onReturn(rental)} className="btn-secondary flex-1 min-w-[130px] py-2.5 text-sm">
//               <ArrowUpRight size={15} /> Return Product
//             </button>
//             <div className="flex gap-2 w-full sm:w-auto">
//               <button onClick={() => onReport(rental)} className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-100 text-xs font-bold text-text-muted hover:bg-red-50 hover:text-red-500 transition-colors">
//                 <AlertTriangle size={14} /> Report
//               </button>
//               <button className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-gray-100 text-xs font-bold text-text-muted hover:bg-blue-50 hover:text-blue-500 transition-colors">
//                 <MessageSquare size={14} /> Contact
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ── Empty State ── */
// function EmptyState({ icon, title, message, actionLabel, onAction }) {
//   return (
//     <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-white rounded-3xl border-2 border-dashed border-orange-200">
//       <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center text-primary mb-5 animate-pulse">
//         {React.cloneElement(icon, { size: 36 })}
//       </div>
//       <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
//       <p className="text-text-secondary max-w-sm mb-8 text-sm leading-relaxed">{message}</p>
//       {actionLabel && (
//         <button onClick={onAction} className="btn-primary">{actionLabel}</button>
//       )}
//     </div>
//   );
// }

// /* ── Search Filter ── */
// function SearchFilter() {
//   return (
//     <div className="flex flex-wrap items-center gap-3 mb-7">
//       <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-orange-100 shadow-soft cursor-pointer hover:border-primary transition-colors">
//         <Filter size={15} className="text-primary" />
//         <span className="text-sm font-semibold text-text-primary">Filter By</span>
//       </div>
//       {["Category", "Status", "Due Date"].map((label) => (
//         <button key={label} className="flex items-center gap-1.5 bg-white px-4 py-2.5 rounded-xl border border-orange-100 shadow-soft hover:border-primary transition-colors">
//           <span className="text-xs text-text-secondary font-medium">{label}:</span>
//           <span className="text-sm font-bold text-text-primary">All</span>
//           <ChevronDown size={13} className="text-text-muted" />
//         </button>
//       ))}
//       <div className="ml-auto hidden md:flex items-center gap-2 text-xs font-bold text-text-muted">
//         <span>Sort by:</span>
//         <button className="text-primary flex items-center gap-1">Recent Activity <ChevronDown size={13} /></button>
//       </div>
//     </div>
//   );
// }

// /* ── Recommendation Section ── */
// function RecommendationSection({ products }) {
//   return (
//     <div className="pt-8 border-t border-orange-100">
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center gap-3">
//           <div className="p-2 bg-amber-100 text-amber-600 rounded-xl"><Sparkles size={18} /></div>
//           <div>
//             <h2 className="text-xl font-extrabold text-text-primary">Recommended For You</h2>
//             <p className="text-xs text-text-secondary">Based on your recent activity</p>
//           </div>
//         </div>
//         <button className="flex items-center gap-1 text-primary font-bold text-sm hover:gap-2 transition-all">
//           View All <ChevronRight size={15} />
//         </button>
//       </div>
//       <div className="flex overflow-x-auto pb-4 gap-4 -mx-1">
//         {products.map((product, idx) => (
//           <div key={idx} className="min-w-[270px] p-1 flex-shrink-0">
//             <div className="bg-white rounded-2xl border border-orange-100 p-4 shadow-soft hover:shadow-premium hover:-translate-y-2 transition-all duration-300">
//               <div className="relative rounded-xl overflow-hidden aspect-[4/3] mb-4">
//                 <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
//                 <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold text-amber-600">
//                   <Star size={9} fill="currentColor" /> 4.9
//                 </div>
//               </div>
//               <p className="text-[10px] uppercase font-extrabold text-primary tracking-widest mb-1">{product.category}</p>
//               <h3 className="font-bold text-text-primary mb-3 truncate">{product.name}</h3>
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="text-[10px] text-text-muted font-medium">Starting from</p>
//                   <p className="text-lg font-extrabold text-text-primary">₹{product.pricePerDay}<span className="text-xs font-normal text-text-secondary">/day</span></p>
//                 </div>
//                 <button className="w-9 h-9 rounded-xl bg-primary-light text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
//                   <ShoppingCart size={16} />
//                 </button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ── Extension Modal ── */
// function ExtensionModal({ isOpen, onClose, rental, onConfirm }) {
//   const [days, setDays] = useState(3);
//   if (!isOpen || !rental) return null;

//   const extraCharge = days * rental.dailyRate;
//   const newDate = new Date(new Date(rental.endDate).getTime() + days * 86400000);

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//       {/* Backdrop */}
//       <div className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm" onClick={onClose} />

//       <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-premium overflow-hidden z-10">
//         {/* Header */}
//         <div className="bg-primary p-6 text-white flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-bold">Extend Rental</h2>
//             <p className="text-white/75 text-xs mt-0.5">Request extra time for {rental.product.name}</p>
//           </div>
//           <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors"><X size={20} /></button>
//         </div>

//         <div className="p-8">
//           {/* Duration selector */}
//           <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest mb-4 block">Select Extra Duration</label>
//           <div className="flex items-center justify-between bg-surface-cream p-4 rounded-2xl border border-orange-100 mb-7">
//             <button onClick={() => setDays(Math.max(1, days - 1))} className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-soft hover:shadow-premium active:scale-90 transition-all">
//               <Minus size={20} />
//             </button>
//             <div className="text-center">
//               <span className="text-4xl font-black text-text-primary">{days}</span>
//               <span className="text-sm font-semibold text-text-secondary ml-2">Days</span>
//             </div>
//             <button onClick={() => setDays(days + 1)} className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-soft hover:shadow-premium active:scale-90 transition-all">
//               <Plus size={20} />
//             </button>
//           </div>

//           {/* Summary */}
//           <div className="grid grid-cols-2 gap-4 mb-6">
//             <div className="bg-primary-light/30 p-4 rounded-2xl border border-primary/10">
//               <div className="flex items-center gap-1.5 text-primary mb-1">
//                 <Calendar size={13} /><span className="text-[10px] font-bold uppercase">New Return</span>
//               </div>
//               <p className="text-sm font-bold text-text-primary">{newDate.toLocaleDateString()}</p>
//             </div>
//             <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
//               <div className="flex items-center gap-1.5 text-green-600 mb-1">
//                 <Info size={13} /><span className="text-[10px] font-bold uppercase">Extra Charge</span>
//               </div>
//               <p className="text-sm font-bold text-text-primary">₹{extraCharge}</p>
//             </div>
//           </div>

//           <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex gap-3 items-start mb-7">
//             <CheckCircle2 size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />
//             <div>
//               <p className="text-xs font-bold text-blue-800">Available Status</p>
//               <p className="text-[11px] text-blue-700/80 mt-0.5">Product is currently available for extension on these dates.</p>
//             </div>
//           </div>

//           <button onClick={() => onConfirm(days)} className="btn-primary w-full py-4 text-base justify-center">
//             Confirm Extension
//           </button>
//           <p className="text-center text-[10px] text-text-muted mt-3">
//             Extension requests are subject to approval by the owner.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ══════════════════════════════════════════
//    MAIN PAGE
// ══════════════════════════════════════════ */
// export default function RentalsPage() {
//   const [rentals, setRentals] = useState([]);
//   const [recommendations, setRecommendations] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedRental, setSelectedRental] = useState(null);
//   const [isExtensionModalOpen, setIsExtensionModalOpen] = useState(false);

//   useEffect(() => {
//     const t = setTimeout(() => {
//       setRentals(RENTALS);
//       setRecommendations(RECOMMENDATIONS);
//       setLoading(false);
//     }, 1000);
//     return () => clearTimeout(t);
//   }, []);

//   const handleExtend = (rental) => { setSelectedRental(rental); setIsExtensionModalOpen(true); };
//   const handleConfirmExtension = (extraDays) => {
//     console.log(`Extending rental ${selectedRental.id} by ${extraDays} days`);
//     setIsExtensionModalOpen(false);
//   };

//   return (
//     <div className="flex min-h-screen bg-surface-cream">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Main */}
//       <div className="flex-1 lg:ml-72 flex flex-col min-h-screen">

//         {/* Topbar */}
//         <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-orange-100 px-6 py-3 flex items-center justify-between gap-4">
//           <div className="relative flex-1 max-w-xl">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={17} />
//             <input
//               type="text"
//               placeholder="Search your rentals, products..."
//               className="w-full bg-surface-cream border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
//             />
//           </div>
//           <div className="flex items-center gap-3">
//             <NotificationCenter />
//             <div className="w-10 h-10 rounded-full border-2 border-white shadow-soft overflow-hidden cursor-pointer">
//               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Syed" alt="Avatar" className="w-full h-full object-cover" />
//             </div>
//           </div>
//         </header>

//         {/* Content */}
//         <div className="p-6 md:p-8 lg:p-10 max-w-6xl w-full mx-auto flex flex-col gap-0">

//           {/* Page Header */}
//           <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
//             <div>
//               <h1 className="text-4xl font-black text-text-primary mb-1">My Rentals</h1>
//               <p className="text-text-secondary text-sm">Track, manage and extend your active rentals with ease.</p>
//             </div>
//             <button className="btn-primary self-start md:self-auto">
//               <Plus size={18} /> Rent Something New
//             </button>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-9">
//             <StatsCard label="Active Rentals" value={rentals.length} icon={<Box />} colorClass="bg-primary" />
//             <StatsCard label="Due Soon" value="1" icon={<Clock />} colorClass="bg-amber-500" />
//             <StatsCard label="Total Spent" value="₹5,210" icon={<CreditCard />} colorClass="bg-green-500" />
//             <StatsCard label="Extensions" value="2" icon={<ArrowUpRight />} colorClass="bg-blue-500" />
//           </div>

//           {/* Filter */}
//           <SearchFilter />

//           {/* Rentals */}
//           {loading ? (
//             <><RentalCardSkeleton /><RentalCardSkeleton /></>
//           ) : rentals.length > 0 ? (
//             rentals.map((rental) => (
//               <RentalCard
//                 key={rental.id}
//                 rental={rental}
//                 onExtend={handleExtend}
//                 onReturn={(r) => console.log("Return", r)}
//                 onReport={(r) => console.log("Report", r)}
//               />
//             ))
//           ) : (
//             <EmptyState
//               icon={<Inbox />}
//               title="No active rentals found"
//               message="You haven't rented any products yet. Explore our marketplace to find what you need."
//               actionLabel="Explore Rentals"
//               onAction={() => console.log("Go to marketplace")}
//             />
//           )}

//           {/* Recommendations */}
//           <RecommendationSection products={recommendations} />

//           {/* Policy */}
//           <div className="bg-white/50 border border-orange-100 p-6 rounded-3xl flex items-start gap-4 mt-8">
//             <div className="p-2 bg-primary/10 text-primary rounded-xl mt-0.5 flex-shrink-0">
//               <AlertCircle size={18} />
//             </div>
//             <div>
//               <h4 className="font-bold text-text-primary mb-1">Rental Policy Reminder</h4>
//               <p className="text-sm text-text-secondary leading-relaxed">
//                 Security deposits are automatically refunded to your original payment method within 24–48 hours of successful product return and inspection. Late returns incur a fee of ₹50 per day.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Extension Modal */}
//       <ExtensionModal
//         isOpen={isExtensionModalOpen}
//         onClose={() => setIsExtensionModalOpen(false)}
//         rental={selectedRental}
//         onConfirm={handleConfirmExtension}
//       />
//     </div>
//   );
// }



"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  Box, Clock, CreditCard, ArrowUpRight, AlertCircle, Plus, Inbox,
  Calendar, RefreshCw, Wallet, X, Minus, Info, CheckCircle2, Circle,
  MessageSquare, AlertTriangle,
} from "lucide-react";

const B = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

const TIMELINE_STEPS = [
  { id: "booked", label: "Booked" },
  { id: "approved", label: "Approved" },
  { id: "picked_up", label: "Picked Up" },
  { id: "active", label: "Active" },
  { id: "returning", label: "Returning" },
  { id: "completed", label: "Completed" },
];

function getImg(img) {
  if (!img) return "/placeholder.png";
  if (img.startsWith("http")) return img;
  return `${B}/uploads/${img}`;
}

/* ── Stats Card ── */
function StatsCard({ label, value, icon, colorClass }) {
  const textColor = colorClass.replace("bg-", "text-");
  return (
    <div className="p-6 rounded-3xl bg-white border border-orange-100 shadow-sm relative overflow-hidden">
      <div className={`p-3 rounded-2xl ${colorClass}/10 inline-flex mb-4`}>
        {React.cloneElement(icon, { size: 22, className: textColor })}
      </div>
      <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

/* ── Rental Timeline ── */
function RentalTimeline({ currentStatus }) {
  const currentIndex = TIMELINE_STEPS.findIndex((s) => s.id === currentStatus);
  const pct = currentIndex >= 0 ? (currentIndex / (TIMELINE_STEPS.length - 1)) * 100 : 0;
  return (
    <div className="w-full py-3">
      <div className="relative flex justify-between items-center">
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-gray-100 z-0">
          <div className="h-full bg-orange-500 transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
        {TIMELINE_STEPS.map((step, i) => {
          const done = i < currentIndex;
          const active = i === currentIndex;
          return (
            <div key={step.id} className="flex flex-col items-center z-10">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                done ? "bg-orange-500 text-white" : active ? "bg-white border-2 border-orange-500 text-orange-500" : "bg-white border-2 border-gray-200 text-gray-300"
              }`}>
                {done ? <CheckCircle2 size={13} /> : <Circle size={8} fill={active ? "currentColor" : "none"} />}
              </div>
              <span className={`text-[9px] uppercase font-bold mt-1 tracking-wide ${active ? "text-orange-500" : "text-gray-400"}`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Extension Modal ── */
function ExtensionModal({ rental, onClose, onConfirm }) {
  const [days, setDays] = useState(3);
  if (!rental) return null;
  const extraCharge = days * rental.dailyRate;
  const newDate = new Date(new Date(rental.endDate).getTime() + days * 86400000);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-10">
        <div className="bg-orange-500 p-6 text-white flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Extend Rental</h2>
            <p className="text-white/75 text-xs mt-0.5">{rental.product?.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full"><X size={20} /></button>
        </div>
        <div className="p-6">
          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest mb-3 block">Extra Duration</label>
          <div className="flex items-center justify-between bg-orange-50 p-4 rounded-2xl border border-orange-100 mb-5">
            <button onClick={() => setDays(Math.max(1, days - 1))} className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-orange-500 shadow-sm">
              <Minus size={18} />
            </button>
            <div className="text-center">
              <span className="text-3xl font-black text-gray-900">{days}</span>
              <span className="text-sm font-semibold text-gray-500 ml-2">Days</span>
            </div>
            <button onClick={() => setDays(days + 1)} className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-orange-500 shadow-sm">
              <Plus size={18} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100">
              <div className="flex items-center gap-1.5 text-orange-500 mb-1"><Calendar size={12} /><span className="text-[10px] font-bold uppercase">New Return</span></div>
              <p className="text-sm font-bold text-gray-900">{newDate.toLocaleDateString("en-IN")}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-xl border border-green-100">
              <div className="flex items-center gap-1.5 text-green-600 mb-1"><Info size={12} /><span className="text-[10px] font-bold uppercase">Extra Charge</span></div>
              <p className="text-sm font-bold text-gray-900">₹{extraCharge}</p>
            </div>
          </div>
          <button onClick={() => onConfirm(days)} className="w-full py-3.5 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition">
            Confirm Extension
          </button>
          <p className="text-center text-[10px] text-gray-400 mt-3">Subject to approval by the owner.</p>
        </div>
      </div>
    </div>
  );
}

/* ── Rental Card ── */
function RentalCard({ rental, onExtend, onStatusChange, isOwnerView }) {
  const { product, status, endDate, startDate, dailyRate, depositAmount, owner, daysLeft, isOverdue } = rental;

  const statusStyle = {
    active: "bg-green-100 text-green-700",
    booked: "bg-blue-100 text-blue-700",
    approved: "bg-cyan-100 text-cyan-700",
    picked_up: "bg-purple-100 text-purple-700",
    returning: "bg-amber-100 text-amber-700",
    completed: "bg-gray-100 text-gray-600",
    overdue: "bg-red-100 text-red-700",
    cancelled: "bg-gray-100 text-gray-500",
  }[status] ?? "bg-orange-100 text-orange-700";

  const canExtend = !isOwnerView && ["active", "picked_up"].includes(status);
  const canApprove = isOwnerView && status === "booked";
  const canMarkPickedUp = !isOwnerView && status === "approved";
  const canMarkActive = !isOwnerView && status === "picked_up";
  const canMarkReturning = !isOwnerView && ["active", "picked_up"].includes(status);
  const canMarkCompleted = isOwnerView && status === "returning";
  const canCancel = !isOwnerView && ["booked", "approved"].includes(status);

  return (
    <div className="bg-white rounded-3xl border border-orange-100 shadow-sm hover:shadow-md transition-all overflow-hidden mb-5">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/3 relative h-44 md:h-auto overflow-hidden bg-gray-100">
          <img src={getImg(product?.image)} alt={product?.name} className="w-full h-full object-cover" />
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow ${statusStyle}`}>
            {status?.replace("_", " ")}
          </span>
        </div>

        <div className="md:w-2/3 p-5 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-extrabold text-gray-900">{product?.name}</h3>
              <p className="text-sm text-gray-500">{product?.category} · {isOwnerView ? "Renter" : "Owner"}: {owner?.name || "—"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 rounded-xl text-gray-400"><Calendar size={16} /></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wide">Due Date</p>
                <p className="text-sm font-bold">{new Date(endDate).toLocaleDateString("en-IN")}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 rounded-xl text-gray-400"><Wallet size={16} /></div>
              <div>
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wide">Daily Rate</p>
                <p className="text-sm font-bold text-orange-600">₹{dailyRate}/day</p>
              </div>
            </div>
          </div>

          <RentalTimeline currentStatus={status} />

          {isOverdue && (
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl border bg-red-50 border-red-100 text-red-700 mt-2 mb-2">
              <AlertCircle size={14} />
              <p className="text-xs font-bold">Overdue! Late fee applies — ₹{rental.lateFeePerDay}/day</p>
            </div>
          )}
          {!isOverdue && daysLeft != null && daysLeft <= 2 && ["active", "picked_up"].includes(status) && (
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl border bg-amber-50 border-amber-100 text-amber-700 mt-2 mb-2">
              <AlertCircle size={14} />
              <p className="text-xs font-bold">Due soon — {daysLeft} din bache hain</p>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mt-3">
            {canApprove && (
              <button onClick={() => onStatusChange(rental._id, "approved")} className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 text-white rounded-xl text-sm font-bold hover:bg-cyan-600 transition">
                <CheckCircle2 size={14} /> Approve Rental
              </button>
            )}
            {canExtend && (
              <button onClick={() => onExtend(rental)} className="flex items-center gap-1.5 px-4 py-2 bg-orange-500 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition">
                <RefreshCw size={14} /> Extend
              </button>
            )}
            {canMarkPickedUp && (
              <button onClick={() => onStatusChange(rental._id, "picked_up")} className="flex items-center gap-1.5 px-4 py-2 bg-purple-500 text-white rounded-xl text-sm font-bold hover:bg-purple-600 transition">
                Mark as Picked Up
              </button>
            )}
            {canMarkActive && (
              <button onClick={() => onStatusChange(rental._id, "active")} className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-xl text-sm font-bold hover:bg-green-700 transition">
                Start Using (Mark Active)
              </button>
            )}
            {canMarkReturning && (
              <button onClick={() => onStatusChange(rental._id, "returning")} className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-50 transition">
                <ArrowUpRight size={14} /> Return Product
              </button>
            )}
            {canMarkCompleted && (
              <button onClick={() => onStatusChange(rental._id, "completed")} className="flex items-center gap-1.5 px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-bold hover:bg-green-600 transition">
                Confirm Returned
              </button>
            )}
            {canCancel && (
              <button onClick={() => onStatusChange(rental._id, "cancelled")} className="flex items-center gap-1.5 px-4 py-2 border border-red-200 text-red-500 rounded-xl text-sm font-bold hover:bg-red-50 transition">
                <AlertTriangle size={14} /> Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Empty State ── */
function Empty({ router }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center bg-white rounded-3xl border-2 border-dashed border-orange-200">
      <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 mb-5">
        <Inbox size={36} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">No active rentals found</h3>
      <p className="text-gray-500 max-w-sm mb-8 text-sm">Marketplace mein "For Rent" items dekho aur rent karo.</p>
      <button onClick={() => router.push("/marketplace")} className="px-6 py-3 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition">
        Explore Rentals
      </button>
    </div>
  );
}

/* ══════════ MAIN PAGE ══════════ */
export default function RentalsPage() {
  const { user } = useAuth();
  const router = useRouter();

  const [tab, setTab] = useState("renting"); // renting | lending
  const [rentals, setRentals] = useState([]);
  const [ownerRentals, setOwnerRentals] = useState([]);
  const [stats, setStats] = useState({ activeRentals: 0, dueSoon: 0, completedRentals: 0, totalSpent: 0 });
  const [loading, setLoading] = useState(true);
  const [selectedRental, setSelectedRental] = useState(null);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchAll = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [rRes, oRes, sRes] = await Promise.all([
        fetch(`${B}/api/rentals`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${B}/api/rentals/owner`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${B}/api/rentals/stats`, { headers: { Authorization: `Bearer ${token}` } }),
      ]);
      const rData = await rRes.json();
      const oData = await oRes.json();
      const sData = await sRes.json();
      setRentals(rData.rentals || []);
      setOwnerRentals(oData.rentals || []);
      setStats(sData.stats || {});
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const handleStatusChange = async (id, status) => {
    try {
      await fetch(`${B}/api/rentals/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      });
      fetchAll();
    } catch (e) { console.error(e); }
  };

  const handleConfirmExtension = async (days) => {
    try {
      await fetch(`${B}/api/rentals/${selectedRental._id}/extend`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ days }),
      });
      setSelectedRental(null);
      fetchAll();
    } catch (e) { console.error(e); }
  };

  // ── Owner approve/reject extension request ──
  const handleApproveExt = async (rentalId, extId) => {
    await fetch(`${B}/api/rentals/${rentalId}/extensions/${extId}/approve`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchAll();
  };
  const handleRejectExt = async (rentalId, extId) => {
    await fetch(`${B}/api/rentals/${rentalId}/extensions/${extId}/reject`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchAll();
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-orange-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4 font-medium">Please login first</p>
          <button onClick={() => router.push("/login")} className="bg-orange-500 text-white px-6 py-2 rounded-xl font-semibold">Login</button>
        </div>
      </div>
    );
  }

  const activeList = tab === "renting" ? rentals : ownerRentals;
  const pendingExtensions = ownerRentals.flatMap((r) =>
    (r.extensionRequests || []).filter((e) => e.status === "pending").map((e) => ({ ...e, rental: r }))
  );

  // ✅ Tab ke hisaab se stats calculate karo — sirf renter stats API pe depend mat karo
  const computedStats = (() => {
    const list = activeList;
    const active = list.filter((r) => ["active", "picked_up"].includes(r.status)).length;
    const dueSoon = list.filter(
      (r) => ["active", "picked_up"].includes(r.status) && r.daysLeft != null && r.daysLeft <= 2
    ).length;
    const completed = list.filter((r) => r.status === "completed").length;
    const totalDeposit = list.reduce((sum, r) => sum + (r.depositAmount || 0), 0);
    return { active, dueSoon, completed, totalDeposit };
  })();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 mb-1">My Rentals</h1>
            <p className="text-gray-500 text-sm">Track, manage and extend your rentals.</p>
          </div>
          <button onClick={() => router.push("/marketplace")} className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 transition self-start">
            <Plus size={18} /> Rent Something New
          </button>
        </div>

        {/* Stats — current tab ke hisaab se */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          <StatsCard label={tab === "renting" ? "Active Rentals" : "Currently Rented Out"} value={computedStats.active} icon={<Box />} colorClass="bg-orange-500" />
          <StatsCard label="Due Soon" value={computedStats.dueSoon} icon={<Clock />} colorClass="bg-amber-500" />
          <StatsCard label="Completed" value={computedStats.completed} icon={<CheckCircle2 />} colorClass="bg-green-500" />
          <StatsCard label="Total Deposit" value={`₹${computedStats.totalDeposit}`} icon={<CreditCard />} colorClass="bg-blue-500" />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 bg-white p-1.5 rounded-2xl border border-gray-100 w-fit">
          <button
            onClick={() => setTab("renting")}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${tab === "renting" ? "bg-orange-500 text-white" : "text-gray-500 hover:bg-gray-50"}`}
          >
            Items I'm Renting ({rentals.length})
          </button>
          <button
            onClick={() => setTab("lending")}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${tab === "lending" ? "bg-orange-500 text-white" : "text-gray-500 hover:bg-gray-50"}`}
          >
            My Items Rented Out ({ownerRentals.length})
          </button>
        </div>

        {/* Pending extension requests — sirf lending tab pe */}
        {tab === "lending" && pendingExtensions.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6">
            <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
              <AlertCircle size={16} /> Pending Extension Requests
            </h3>
            {pendingExtensions.map((ext) => (
              <div key={ext._id} className="flex items-center justify-between bg-white rounded-xl p-3 mb-2 last:mb-0">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{ext.rental.product?.name}</p>
                  <p className="text-xs text-gray-500">+{ext.requestedDays} din · ₹{ext.extraCharge} extra</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleApproveExt(ext.rental._id, ext._id)} className="px-3 py-1.5 bg-green-500 text-white rounded-lg text-xs font-bold">Approve</button>
                  <button onClick={() => handleRejectExt(ext.rental._id, ext._id)} className="px-3 py-1.5 border border-red-200 text-red-500 rounded-lg text-xs font-bold">Reject</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rentals list */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading...</div>
        ) : activeList.length > 0 ? (
          activeList.map((rental) => (
            <RentalCard
              key={rental._id}
              rental={{
                ...rental,
                owner: tab === "renting" ? rental.owner : rental.user, // lending tab mein "renter" dikhao
              }}
              isOwnerView={tab === "lending"}
              onExtend={(r) => setSelectedRental(r)}
              onStatusChange={handleStatusChange}
            />
          ))
        ) : (
          <Empty router={router} />
        )}
      </div>

      {selectedRental && (
        <ExtensionModal
          rental={selectedRental}
          onClose={() => setSelectedRental(null)}
          onConfirm={handleConfirmExtension}
        />
      )}
    </div>
  );
}