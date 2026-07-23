"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Calendar as CalendarIcon, 
  Plus, 
  Minus, 
  Info,
  CheckCircle2
} from "lucide-react";

const ExtensionModal = ({ isOpen, onClose, rental, onConfirm }) => {
  const [days, setDays] = useState(3);
  
  if (!rental) return null;

  const extraCharge = days * rental.dailyRate;
  const newDate = new Date(new Date(rental.endDate).getTime() + days * 24 * 60 * 60 * 1000);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-text-primary/40 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-premium overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-primary p-6 text-white flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Extend Rental</h2>
                <p className="text-white/80 text-xs mt-1">Request extra time for {rental.product.name}</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-8">
              {/* Duration Selector */}
              <div className="mb-8">
                <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest mb-4 block">Select Extra Duration</label>
                <div className="flex items-center justify-between bg-surface-cream p-4 rounded-2xl border border-orange-100">
                  <button 
                    onClick={() => setDays(Math.max(1, days - 1))}
                    className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm hover:shadow-md active:scale-90 transition-all"
                  >
                    <Minus size={20} />
                  </button>
                  <div className="text-center">
                    <span className="text-4xl font-bold text-text-primary">{days}</span>
                    <span className="text-sm font-semibold text-text-secondary ml-2">Days</span>
                  </div>
                  <button 
                    onClick={() => setDays(days + 1)}
                    className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm hover:shadow-md active:scale-90 transition-all"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-primary-light/30 p-4 rounded-2xl border border-primary/10">
                  <div className="flex items-center gap-2 text-primary mb-1">
                    <CalendarIcon size={14} />
                    <span className="text-[10px] font-bold uppercase">New Return</span>
                  </div>
                  <p className="text-sm font-bold text-text-primary">{newDate.toLocaleDateString()}</p>
                </div>
                <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                  <div className="flex items-center gap-2 text-green-600 mb-1">
                    <Info size={14} />
                    <span className="text-[10px] font-bold uppercase">Extra Charge</span>
                  </div>
                  <p className="text-sm font-bold text-text-primary">₹{extraCharge}</p>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 flex gap-3 items-start mb-8">
                <div className="mt-0.5 text-blue-500"><CheckCircle2 size={16} /></div>
                <div>
                  <p className="text-xs font-bold text-blue-800">Available Status</p>
                  <p className="text-[11px] text-blue-700/80 mt-0.5">Product is currently available for extension on these dates.</p>
                </div>
              </div>

              {/* Action */}
              <button 
                onClick={() => onConfirm(days)}
                className="w-full btn-primary py-4 text-lg"
              >
                Confirm Extension
              </button>
              <p className="text-center text-[10px] text-text-muted mt-4">
                Note: Extension requests are subject to approval by the owner.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ExtensionModal;
