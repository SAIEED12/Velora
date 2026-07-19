"use client";
import { FiCheckCircle, FiPackage, FiTruck, FiBox, FiXCircle } from "react-icons/iconBase"; // Need exact react-icons import
import { FiCheck, FiClock } from "react-icons/fi";

const statusIcons = {
  Pending: FiClock,
  Processing: FiPackage, // replace if not standard
  Shipped: FiTruck, // replace if not standard
  Delivered: FiBox, // replace if not standard
  Cancelled: FiXCircle
};

import { FiLoader } from "react-icons/fi";

// fallback icons
export default function OrderTimeline({ statusHistory = [], currentStatus }) {
  const steps = ["Pending", "Processing", "Shipped", "Delivered"];
  
  if (currentStatus === "Cancelled") {
    return (
      <div className="flex items-center justify-center p-8 bg-red-500/10 rounded-xl border border-red-500/20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
             <FiXCircle size={32} />
          </div>
          <h3 className="text-red-600 font-bold text-xl">Order Cancelled</h3>
        </div>
      </div>
    );
  }

  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="w-full py-8">
      <div className="relative flex justify-between items-center w-full">
        {/* Background Track */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-800 rounded-full z-0"></div>
        
        {/* Active Track */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[var(--accent-primary)] rounded-full z-0 transition-all duration-500"
          style={{ width: `${(Math.max(0, currentIndex) / (steps.length - 1)) * 100}%` }}
        ></div>

        {/* Steps */}
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isFuture = index > currentIndex;
          
          let historyItem = statusHistory.find(h => h.status === step);

          return (
            <div key={step} className="relative z-10 flex flex-col items-center group">
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                  ${isCompleted ? 'bg-[var(--accent-primary)] border-[var(--accent-primary)] text-black' : ''}
                  ${isCurrent ? 'bg-[var(--bg-secondary)] border-[var(--accent-primary)] text-[var(--accent-primary)] animate-pulse-glow' : ''}
                  ${isFuture ? 'bg-[var(--bg-secondary)] border-gray-700 text-[var(--text-on-dark-muted)]' : ''}
                `}
              >
                {isCompleted ? <FiCheck size={20} /> : <div className="w-3 h-3 rounded-full bg-current"></div>}
              </div>
              
              <div className="absolute top-14 flex flex-col items-center w-32 text-center">
                <span className={`font-medium text-sm ${isFuture ? 'text-[var(--text-on-dark-muted)]' : 'text-[var(--text-on-dark)]'}`}>
                  {step}
                </span>
                {historyItem && historyItem.date && (
                  <span className="text-xs text-[var(--text-on-dark-muted)] mt-1">
                    {new Date(historyItem.date).toLocaleDateString()}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
