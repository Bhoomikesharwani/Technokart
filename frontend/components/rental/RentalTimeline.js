"use client";

import React from "react";
import { CheckCircle2, Circle } from "lucide-react";

const steps = [
  { id: 'booked', label: 'Booked' },
  { id: 'approved', label: 'Approved' },
  { id: 'picked_up', label: 'Picked Up' },
  { id: 'active', label: 'Active' },
  { id: 'returning', label: 'Returning' },
  { id: 'completed', label: 'Completed' }
];

const RentalTimeline = ({ currentStatus }) => {
  const currentIndex = steps.findIndex(step => step.id === currentStatus);
  
  return (
    <div className="w-full py-6">
      <div className="relative flex justify-between items-center">
        {/* Connector Line */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-gray-100 z-0">
          <div 
            className="h-full bg-primary transition-all duration-1000 ease-out" 
            style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
          ></div>
        </div>

        {steps.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isActive = index === currentIndex;
          
          return (
            <div key={step.id} className="flex flex-col items-center z-10">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                  isCompleted 
                    ? "bg-primary text-white" 
                    : isActive 
                      ? "bg-white border-2 border-primary text-primary animate-glow" 
                      : "bg-white border-2 border-gray-200 text-gray-300"
                }`}
              >
                {isCompleted ? <CheckCircle2 size={18} /> : <Circle size={12} fill={isActive ? "currentColor" : "none"} />}
              </div>
              <span className={`text-[10px] uppercase font-bold mt-2 tracking-wider ${
                isActive ? "text-primary" : "text-text-muted"
              }`}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RentalTimeline;
