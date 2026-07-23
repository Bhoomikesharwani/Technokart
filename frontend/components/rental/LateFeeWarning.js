"use client";

import React from "react";
import { AlertCircle, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const LateFeeWarning = ({ daysLeft, fee }) => {
  if (daysLeft > 2) return null;

  const isOverdue = daysLeft <= 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`p-3 rounded-xl border flex items-center gap-3 ${
        isOverdue 
        ? "bg-red-50 border-red-100 text-red-700" 
        : "bg-amber-50 border-amber-100 text-amber-700"
      }`}
    >
      <div className={`p-1.5 rounded-lg ${isOverdue ? "bg-red-100" : "bg-amber-100"}`}>
        <AlertCircle size={16} />
      </div>
      <div className="flex-1">
        <p className="text-xs font-bold leading-tight">
          {isOverdue ? `Overdue! Late fee applied.` : `Due soon! Late fee starts tomorrow.`}
        </p>
        <p className="text-[10px] opacity-80 flex items-center gap-1 mt-0.5">
          <TrendingUp size={10} /> ₹{fee}/day after deadline
        </p>
      </div>
    </motion.div>
  );
};

export default LateFeeWarning;
