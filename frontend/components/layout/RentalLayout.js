"use client";

import React from "react";
import { 
  Bell, 
  Search, 
  Menu, 
  User, 
  Box, 
  Calendar, 
  LayoutDashboard, 
  Clock,
  ArrowLeftRight
} from "lucide-react";
import NotificationCenter from "../notification/NotificationCenter";

const RentalLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex w-72 flex-col bg-white border-r border-orange-100 p-6 fixed h-full">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">
            R
          </div>
          <span className="text-2xl font-bold text-text-primary tracking-tight">Rentor</span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
          <SidebarItem icon={<Box size={20} />} label="My Rentals" />
          <SidebarItem icon={<ArrowLeftRight size={20} />} label="Extensions" />
          <SidebarItem icon={<Calendar size={20} />} label="History" />
        </nav>

        <div className="mt-auto p-4 bg-primary-light rounded-2xl border border-primary/10">
          <p className="text-sm font-semibold text-primary mb-1">Premium Plan</p>
          <p className="text-xs text-orange-700/70 mb-3">Unlimited active rentals & zero security deposit.</p>
          <button className="w-full py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-dark transition-colors">
            Upgrade Now
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 bg-surface-cream min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-orange-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search your rentals, products..." 
                className="w-full bg-surface-cream border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationCenter />
            <div className="h-10 w-10 rounded-full bg-accent-light flex items-center justify-center text-text-primary border-2 border-white shadow-sm overflow-hidden">
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Syed" 
                alt="Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        <div className="p-6 md:p-8 lg:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const SidebarItem = ({ icon, label, active = false }) => (
  <a 
    href="#" 
    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
      active 
      ? "bg-primary-light text-primary font-semibold" 
      : "text-text-secondary hover:bg-orange-50 hover:text-primary"
    }`}
  >
    <span className={`${active ? "text-primary" : "text-text-muted group-hover:text-primary"}`}>
      {icon}
    </span>
    {label}
  </a>
);

export default RentalLayout;
