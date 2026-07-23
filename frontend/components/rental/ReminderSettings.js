"use client";

import React, { useState } from "react";
import { Settings2, Mail, MessageSquare, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ReminderSettings = ({ nextReminder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [channels, setChannels] = useState({
    email: true,
    sms: false,
    whatsapp: false
  });

  const toggleChannel = (channel) => {
    setChannels(prev => ({ ...prev, [channel]: !prev[channel] }));
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-3 bg-primary-light/50 px-3 py-2 rounded-xl border border-primary/10">
        <div className="flex -space-x-1">
          {channels.email && <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-primary/20"><Mail size={12} className="text-primary" /></div>}
          {channels.sms && <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-primary/20"><MessageSquare size={12} className="text-primary" /></div>}
          {channels.whatsapp && <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-primary/20"><Phone size={12} className="text-primary" /></div>}
        </div>
        <div className="text-[10px] font-bold text-primary uppercase">
          {nextReminder ? `Next: ${nextReminder}` : "Reminders Active"}
        </div>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 hover:bg-white rounded-md transition-colors"
        >
          <Settings2 size={14} className="text-primary" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute right-0 bottom-full mb-2 w-48 bg-white rounded-2xl shadow-premium border border-orange-100 p-4 z-20"
          >
            <h4 className="text-xs font-bold text-text-primary mb-3 uppercase tracking-wider">Reminder Settings</h4>
            <div className="space-y-2">
              <ToggleRow 
                icon={<Mail size={14} />} 
                label="Email" 
                active={channels.email} 
                onClick={() => toggleChannel('email')} 
              />
              <ToggleRow 
                icon={<MessageSquare size={14} />} 
                label="SMS" 
                active={channels.sms} 
                onClick={() => toggleChannel('sms')} 
              />
              <ToggleRow 
                icon={<Phone size={14} />} 
                label="WhatsApp" 
                active={channels.whatsapp} 
                onClick={() => toggleChannel('whatsapp')} 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ToggleRow = ({ icon, label, active, onClick }) => (
  <div className="flex items-center justify-between group cursor-pointer" onClick={onClick}>
    <div className="flex items-center gap-2">
      <span className={active ? "text-primary" : "text-text-muted"}>{icon}</span>
      <span className={`text-xs font-medium ${active ? "text-text-primary" : "text-text-muted"}`}>{label}</span>
    </div>
    <div className={`w-8 h-4 rounded-full relative transition-colors ${active ? "bg-primary" : "bg-gray-200"}`}>
      <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${active ? "left-[18px]" : "left-0.5"}`}></div>
    </div>
  </div>
);

export default ReminderSettings;
