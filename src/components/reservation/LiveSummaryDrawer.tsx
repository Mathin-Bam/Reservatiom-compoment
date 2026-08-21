'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, ChevronUp, ChevronDown, Sparkles, ChevronRight } from 'lucide-react';
import { useReservation } from './ReservationContext';

export function LiveSummaryDrawer() {
  const { currentStep, formData, selectedZone, selectedTable, estimatedTotal, nextStep, isStepValid } = useReservation();
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Don't show floating dock on confirmation screen (step 6)
  if (currentStep === 6) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-3xl px-4 pointer-events-none">
      <div className="pointer-events-auto">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="rounded-3xl bg-[#071523]/90 backdrop-blur-2xl border border-[#d4af37]/35 shadow-[0_15px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(212,175,55,0.15)] overflow-hidden transition-all duration-300"
        >
          {/* Main Floating Pill Bar */}
          <div className="p-3 sm:p-4 flex items-center justify-between gap-2 sm:gap-4">
            {/* Left Badges */}
            <div
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center space-x-2 sm:space-x-4 cursor-pointer overflow-x-auto no-scrollbar"
            >
              {/* Date */}
              <div className="flex items-center space-x-1.5 text-xs font-mono text-[#fff2cc] shrink-0">
                <Calendar className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>
                  {new Date(formData.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>

              {/* Time */}
              <div className="flex items-center space-x-1.5 text-xs font-mono text-[#d4af37] shrink-0">
                <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{formData.timeSlot}</span>
              </div>

              {/* Guests */}
              <div className="flex items-center space-x-1.5 text-xs font-mono text-[#f8fafc] shrink-0">
                <Users className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>{formData.guestCount}p</span>
              </div>

              {/* Table / Zone */}
              <div className="hidden md:flex items-center space-x-1.5 text-xs font-mono text-[#94a3b8] shrink-0">
                <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span className="truncate max-w-[120px]">
                  {selectedTable ? `T-${selectedTable.number}` : selectedZone.name}
                </span>
              </div>

              <button
                type="button"
                className="p-1 rounded-full text-[#94a3b8] hover:text-[#d4af37] transition-colors"
              >
                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>

            {/* Right: Estimated Total + Quick Continue */}
            <div className="flex items-center space-x-3 shrink-0">
              <div className="text-right hidden sm:block">
                <div className="text-[9px] font-mono uppercase text-[#94a3b8]">Est. Total</div>
                <div className="text-sm font-mono font-bold text-[#d4af37]">${estimatedTotal}</div>
              </div>

              <button
                type="button"
                disabled={!isStepValid(currentStep)}
                onClick={nextStep}
                className="px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1.5"
              >
                <span>{currentStep === 5 ? 'Confirm' : 'Next'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Expandable Breakdown Drawer */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="border-t border-white/10 px-4 py-3 bg-[#040e18] text-xs font-mono space-y-2"
              >
                <div className="flex items-center justify-between text-[#94a3b8]">
                  <span>Zone / Table Allocation:</span>
                  <span className="text-[#fff2cc]">{selectedZone.name} ({selectedTable ? `Table ${selectedTable.number}` : 'Terrace Deck'})</span>
                </div>
                <div className="flex items-center justify-between text-[#94a3b8]">
                  <span>Table Experience Minimum:</span>
                  <span className="text-[#fff2cc]">${selectedTable?.minSpend || (selectedZone.minSpendPerGuest || 50) * formData.guestCount} USD</span>
                </div>
                {Object.entries(formData.selectedAddons).map(([addonId, qty]) => (
                  <div key={addonId} className="flex items-center justify-between text-[#cbd5e1]">
                    <span>{qty}x {addonId.replace('addon-', '').replace('-', ' ')}</span>
                    <span className="text-[#d4af37]">Added to Arrival</span>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-1 border-t border-white/5 font-bold text-[#d4af37]">
                  <span>Estimated Total (Paid at Table):</span>
                  <span>${estimatedTotal} USD</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
