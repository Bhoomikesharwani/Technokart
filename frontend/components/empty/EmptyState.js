"use client";

import React from "react";
import { motion } from "framer-motion";

const EmptyState = ({ icon, title, message, actionLabel, onAction }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center bg-white rounded-3xl border border-dashed border-orange-200"
    >
      <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center text-primary mb-6 animate-pulse">
        {React.cloneElement(icon, { size: 40 })}
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary max-w-sm mb-8">{message}</p>
      {actionLabel && (
        <button 
          onClick={onAction}
          className="btn-primary"
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
