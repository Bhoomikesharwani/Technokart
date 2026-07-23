"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ChevronRight, Star, ShoppingCart } from "lucide-react";

const RecommendationSection = ({ products }) => {
  return (
    <div className="py-12 border-t border-orange-100">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 text-amber-600 rounded-lg">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-text-primary">Recommended For You</h2>
            <p className="text-sm text-text-secondary">Based on your recent activity</p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-primary font-bold text-sm hover:gap-2 transition-all">
          View All <ChevronRight size={16} />
        </button>
      </div>

      <div className="flex overflow-x-auto pb-6 -mx-2 hide-scrollbar">
        {products.map((product, idx) => (
          <RecommendationCard key={product.id || idx} product={product} />
        ))}
      </div>
    </div>
  );
};

const RecommendationCard = ({ product }) => (
  <motion.div 
    whileHover={{ y: -8 }}
    className="min-w-[280px] md:min-w-[320px] p-2"
  >
    <div className="bg-white rounded-2xl border border-orange-100 p-4 h-full shadow-soft hover:shadow-premium transition-all">
      <div className="relative rounded-xl overflow-hidden aspect-[4/3] mb-4">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold text-amber-600">
          <Star size={10} fill="currentColor" /> 4.9
        </div>
      </div>
      
      <div className="px-1">
        <p className="text-[10px] uppercase font-bold text-primary tracking-widest mb-1">{product.category}</p>
        <h3 className="font-bold text-text-primary mb-3 line-clamp-1">{product.name}</h3>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-text-muted font-medium">Starting from</p>
            <p className="text-lg font-bold text-text-primary">₹{product.pricePerDay}<span className="text-xs font-normal text-text-secondary">/day</span></p>
          </div>
          <button className="w-10 h-10 rounded-xl bg-primary-light text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

export default RecommendationSection;
