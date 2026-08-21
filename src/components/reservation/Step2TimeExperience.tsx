'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sunset, Sun, Moon, Sparkles, ChevronLeft, ChevronRight, Check, Flame } from 'lucide-react';
import { useReservation } from './ReservationContext';
import { TimeSlot } from './types';

const TIME_SLOTS: TimeSlot[] = [
  // Afternoon
  { time: '13:00', period: 'afternoon', isAvailable: true, remainingTables: 5, highlightText: 'Chilled Rosé Lunch' },
  { time: '14:00', period: 'afternoon', isAvailable: true, remainingTables: 4, highlightText: 'Seafood Sharing Plates' },
  { time: '15:30', period: 'afternoon', isAvailable: true, remainingTables: 6, highlightText: 'Late Beach Lunch' },
  
  // Golden Hour Sunset
  { time: '17:30', period: 'sunset', isGoldenHour: true, isAvailable: true, remainingTables: 3, highlightText: 'First Light Softening' },
  { time: '18:00', period: 'sunset', isGoldenHour: true, isAvailable: true, remainingTables: 2, highlightText: 'Prime Mediterranean Sunset (18:24)' },
  { time: '18:30', period: 'sunset', isGoldenHour: true, isAvailable: true, remainingTables: 1, highlightText: 'Golden Hour Peak / Live Music' },
  { time: '19:00', period: 'sunset', isGoldenHour: true, isAvailable: true, remainingTables: 4, highlightText: 'Dusk Aperitivo' },

  // Twilight Evening
  { time: '20:00', period: 'twilight', isAvailable: true, remainingTables: 5, highlightText: 'Dinner by Candlelight' },
  { time: '20:30', period: 'twilight', isAvailable: true, remainingTables: 3, highlightText: 'Wild Sea Bass Catch' },
  { time: '21:00', period: 'twilight', isAvailable: true, remainingTables: 4, highlightText: 'Sommelier Wine Pours' },
  
  // Late Night
  { time: '22:30', period: 'late-night', isAvailable: true, remainingTables: 7, highlightText: 'After Dark Cocktails & DJ' },
  { time: '23:15', period: 'late-night', isAvailable: true, remainingTables: 5, highlightText: 'Midnight Oyster Bar' },
];

export function Step2TimeExperience() {
  const { formData, setTimeSlot, nextStep, prevStep } = useReservation();

  const periods = [
    { id: 'sunset', title: 'Golden Hour & Sunset Gathering', icon: Sunset, subtitle: '17:30 — 19:30 • The sky turns gold over Almaza Bay', featured: true },
    { id: 'twilight', title: 'Coastal Twilight & Dinner', icon: Moon, subtitle: '20:00 — 21:30 • Tables close to the water, candlelit ambience' },
    { id: 'afternoon', title: 'Afternoon Long Lunch', icon: Sun, subtitle: '13:00 — 16:00 • Fresh crudo, pasta & barefoot relaxed rhythm' },
    { id: 'late-night', title: 'After Dark & Disco', icon: Sparkles, subtitle: '22:30 — Late • Tempo changes, cocktails & vinyl beats' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* Golden Hour Live Atmosphere Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#3b2308]/80 via-[#1a2c42]/80 to-[#0c1e30]/80 border border-[#d4af37]/40 relative overflow-hidden shadow-[0_0_40px_rgba(212,175,55,0.15)]">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-gradient-to-br from-[#f59e0b]/20 to-transparent blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/40 text-[11px] font-mono text-[#f59e0b] uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5" />
              <span>Mediterranean Golden Hour Window</span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl text-[#fff2cc]">
              Sunset in Almaza Bay at 18:24
            </h3>
            <p className="text-xs sm:text-sm text-[#cbd5e1] font-light max-w-xl">
              "Stay as the light softens and the first round turns an afternoon into an evening. We recommend arriving 30 minutes prior to sunset."
            </p>
          </div>

          <div className="flex items-center space-x-4 p-4 rounded-2xl bg-[#06111d]/90 border border-white/10 self-start md:self-auto">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#d4af37] to-[#f97316] text-[#030a10] flex items-center justify-center font-bold">
              <Sunset className="w-6 h-6" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-[#94a3b8]">Golden Window</div>
              <div className="text-lg font-mono text-[#fff2cc] font-bold">17:30 — 19:00</div>
              <div className="text-[10px] font-mono text-[#38bdf8]">High Demand • Fast Booking</div>
            </div>
          </div>
        </div>
      </div>

      {/* Time Slot Groups */}
      <div className="space-y-8">
        {periods.map((period) => {
          const slotsInPeriod = TIME_SLOTS.filter((s) => s.period === period.id);
          const Icon = period.icon;

          return (
            <div key={period.id} className="p-6 rounded-3xl glass-panel border border-white/10">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-xl ${period.featured ? 'bg-[#d4af37]/20 text-[#d4af37]' : 'bg-white/5 text-[#94a3b8]'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-editorial text-xl text-[#fff2cc]">{period.title}</h4>
                    <p className="text-xs text-[#94a3b8] font-light">{period.subtitle}</p>
                  </div>
                </div>
                {period.featured && (
                  <span className="hidden sm:inline-block text-[10px] font-mono text-[#d4af37] px-2.5 py-1 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 uppercase tracking-widest">
                    Signature Experience
                  </span>
                )}
              </div>

              {/* Grid of slots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {slotsInPeriod.map((slot) => {
                  const isSelected = formData.timeSlot === slot.time;

                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.isAvailable}
                      onClick={() => setTimeSlot(slot.time, !!slot.isGoldenHour)}
                      className={`group p-4 rounded-2xl text-left transition-all duration-200 border relative overflow-hidden flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#0f2c47] border-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.3)] scale-[1.02]'
                          : 'bg-[#081523]/80 border-white/5 hover:border-[#d4af37]/40 hover:bg-[#0c1f33]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xl font-bold text-[#fff2cc] tracking-wide">
                          {slot.time}
                        </span>

                        {slot.isGoldenHour && (
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30">
                            Golden Glow
                          </span>
                        )}
                        {isSelected && !slot.isGoldenHour && (
                          <Check className="w-4 h-4 text-[#d4af37]" />
                        )}
                      </div>

                      <div className="space-y-1">
                        <div className="text-xs text-[#cbd5e1] font-light group-hover:text-[#f8fafc] transition-colors">
                          {slot.highlightText}
                        </div>
                        <div className="text-[10px] font-mono text-[#38bdf8]">
                          {slot.remainingTables} tables remaining
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={prevStep}
          className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-xs tracking-[0.18em] uppercase text-[#cbd5e1] hover:text-white transition-all flex items-center space-x-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Date</span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_45px_rgba(212,175,55,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
        >
          <span>Continue to Table & Floorplan</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
