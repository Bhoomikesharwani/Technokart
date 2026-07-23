"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Clock, 
  Calendar, 
  Wallet, 
  MessageCircle, 
  AlertTriangle,
  ArrowUpRight,
  RefreshCw,
  ExternalLink
} from "lucide-react";
import RentalTimeline from "./RentalTimeline";
import ReminderSettings from "./ReminderSettings";
import LateFeeWarning from "./LateFeeWarning";

const RentalCard = ({ rental, onExtend, onReturn, onReport }) => {
  const { product, status, startDate, endDate, depositAmount, dailyRate, nextReminderAt } = rental;
  
  // Mock countdown timer
  const [timeLeft, setTimeLeft] = React.useState("12h 45m 20s");
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'booked': return 'bg-blue-100 text-blue-700';
      case 'overdue': return 'bg-red-100 text-red-700';
      default: return 'bg-orange-100 text-orange-700';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl border border-orange-100 shadow-soft hover:shadow-premium transition-all duration-500 overflow-hidden group"
    >
      <div className="flex flex-col md:flex-row">
        {/* Product Image Section */}
        <div className="md:w-1/3 relative h-48 md:h-auto overflow-hidden">
          <img 
            src={product.image || "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400"} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm ${getStatusColor(status)}`}>
              {status.replace('_', ' ')}
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4 md:hidden">
            <h3 className="text-white font-bold text-lg">{product.name}</h3>
            <p className="text-white/80 text-xs">{product.category}</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="md:w-2/3 p-6 flex flex-col">
          <div className="hidden md:flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors">{product.name}</h3>
              <p className="text-sm text-text-secondary">{product.category}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-text-muted font-medium mb-1">Return in</p>
              <div className="flex items-center gap-1.5 text-primary font-bold bg-primary-light px-3 py-1 rounded-lg">
                <Clock size={14} />
                <span className="tabular-nums">{timeLeft}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-surface-cream rounded-xl text-text-muted">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-text-muted tracking-wider">Due Date</p>
                <p className="text-sm font-semibold">{new Date(endDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-surface-cream rounded-xl text-text-muted">
                <Wallet size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-text-muted tracking-wider">Security Deposit</p>
                <p className="text-sm font-semibold text-green-600">₹{depositAmount} <span className="text-[10px] text-text-muted">(Refundable)</span></p>
              </div>
            </div>
          </div>

          <RentalTimeline currentStatus={status} />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <ReminderSettings nextReminder="12 hours" />
            <LateFeeWarning daysLeft={1} fee={50} />
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button 
              onClick={() => onExtend(rental)}
              className="flex-1 min-w-[140px] btn-primary py-2.5 text-sm"
            >
              <RefreshCw size={16} /> Extend Rental
            </button>
            <button 
              onClick={() => onReturn(rental)}
              className="flex-1 min-w-[140px] btn-secondary py-2.5 text-sm"
            >
              <ArrowUpRight size={16} /> Return Product
            </button>
            <div className="flex gap-2 w-full sm:w-auto">
              <button 
                onClick={() => onReport(rental)}
                className="p-2.5 rounded-xl border border-gray-100 hover:bg-red-50 hover:text-red-500 transition-colors flex-1 sm:flex-none flex items-center justify-center gap-2 text-xs font-bold text-text-muted"
              >
                <AlertTriangle size={16} /> Report
              </button>
              <button 
                className="p-2.5 rounded-xl border border-gray-100 hover:bg-blue-50 hover:text-blue-500 transition-colors flex-1 sm:flex-none flex items-center justify-center gap-2 text-xs font-bold text-text-muted"
              >
                <MessageCircle size={16} /> Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RentalCard;
