"use client";

import React from "react";
import { motion } from "framer-motion";

const StatsCard = ({ label, value, icon, colorClass, delay = 0 }) => {
  // Map bg-* to matching text-* safely
  const textColorClass = colorClass.replace("bg-", "text-");
  // Map bg-* to matching bg-*/10 for icon background
  const bgLightClass = `${colorClass}/10`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`p-6 rounded-3xl bg-white border border-orange-100 shadow-soft relative overflow-hidden group hover:shadow-premium transition-all duration-300`}
    >
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 group-hover:scale-125 transition-transform duration-500 ${colorClass}`}></div>
      
      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className={`p-3 rounded-2xl ${bgLightClass}`}>
          {React.cloneElement(icon, { size: 24, className: textColorClass })}
        </div>
      </div>
      
      <div className="relative z-10">
        <h3 className="text-text-secondary text-sm font-medium mb-1">{label}</h3>
        <p className="text-3xl font-bold text-text-primary">{value}</p>
      </div>
    </motion.div>
  );
};

export default StatsCard;
