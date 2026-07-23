"use client";

import React, { useState, useRef, useEffect } from "react";
import { Bell, Check, Info, Clock, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const NotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const notifications = [
    { id: 1, type: 'reminder', title: 'Due Tomorrow', message: 'Your Casio FX-991ES is due tomorrow.', time: '2h ago', read: false },
    { id: 2, type: 'extension', title: 'Extension Approved', message: 'MacBook Pro extension approved for 5 days.', time: '5h ago', read: false },
    { id: 3, type: 'general', title: 'Welcome to Rentor', message: 'Start exploring affordable campus rentals.', time: '1d ago', read: true },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'reminder': return <Clock size={16} className="text-primary" />;
      case 'extension': return <Check size={16} className="text-green-500" />;
      case 'general': return <Info size={16} className="text-blue-500" />;
      default: return <Bell size={16} className="text-text-muted" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-10 w-10 rounded-xl bg-surface-cream flex items-center justify-center text-text-secondary hover:bg-primary-light hover:text-primary transition-all"
      >
        <Bell size={20} />
        <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary border-2 border-white rounded-full"></span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-premium border border-orange-100 overflow-hidden z-50"
          >
            <div className="p-4 border-b border-orange-50 flex items-center justify-between">
              <h3 className="font-bold text-text-primary">Notifications</h3>
              <button className="text-xs text-primary font-semibold hover:underline">Mark all as read</button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {notifications.length > 0 ? (
                notifications.map((notif) => (
                  <div 
                    key={notif.id} 
                    className={`p-4 hover:bg-orange-50/50 transition-colors cursor-pointer border-b border-orange-50 last:border-0 ${!notif.read ? 'bg-primary-light/30' : ''}`}
                  >
                    <div className="flex gap-3">
                      <div className="mt-1">{getIcon(notif.type)}</div>
                      <div className="flex-1">
                        <p className={`text-sm font-semibold text-text-primary ${!notif.read ? 'pr-3' : ''}`}>
                          {notif.title}
                          {!notif.read && <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full ml-2"></span>}
                        </p>
                        <p className="text-xs text-text-secondary mt-0.5 line-clamp-2">{notif.message}</p>
                        <p className="text-[10px] text-text-muted mt-2 uppercase font-medium">{notif.time}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center">
                  <Bell size={40} className="mx-auto text-orange-100 mb-3" />
                  <p className="text-sm text-text-muted font-medium">No notifications yet</p>
                </div>
              )}
            </div>
            
            <div className="p-3 text-center bg-orange-50/30">
              <button className="text-xs font-bold text-text-secondary hover:text-primary transition-colors">View All Notifications</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationCenter;
