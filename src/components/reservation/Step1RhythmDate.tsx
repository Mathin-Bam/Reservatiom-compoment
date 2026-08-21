'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Users, Sparkles, ChevronLeft, ChevronRight, Sun, Utensils, Sunset, Moon, Music, Check, Info } from 'lucide-react';
import { useReservation } from './ReservationContext';
import { RHYTHM_OPTIONS, SPECIAL_EVENTS } from './mockData';
import { RhythmType } from './types';

const iconMap: Record<string, React.ElementType> = {
  SunMedium: Sun,
  Utensils: Utensils,
  Sunset: Sunset,
  Moon: Moon,
  Sparkles: Music,
};

export function Step1RhythmDate() {
  const { formData, setRhythm, setDate, setGuestCount, nextStep, activeSpecialEvent } = useReservation();

  // Calendar State for August 2026
  const [currentYear] = useState(2026);
  const [currentMonth] = useState(7); // 0-indexed: 7 = August

  const daysInAugust = 31;
  const firstDayOffset = 5; // August 1 2026 is Saturday (offset 5 from Mon)

  const handleDateClick = (day: number) => {
    const formattedDay = String(day).padStart(2, '0');
    const fullDate = `${currentYear}-08-${formattedDay}`;
    setDate(fullDate);
  };

  const selectedDayNumber = parseInt(formData.date.split('-')[2] || '21', 10);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* 1. Choose Your Rhythm */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#d4af37] uppercase">Pillar I</span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#fff2cc]">Choose Your Rhythm</h3>
          </div>
          <span className="text-xs text-[#94a3b8] font-light hidden sm:inline">
            Each rhythm brings a distinct coastal atmosphere
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {RHYTHM_OPTIONS.map((item) => {
            const isSelected = formData.rhythm === item.id;
            const Icon = iconMap[item.icon] || Sunset;

            return (
              <div
                key={item.id}
                onClick={() => setRhythm(item.id)}
                className={`group relative p-4 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between overflow-hidden border ${
                  isSelected
                    ? 'bg-[#0f283e] border-[#d4af37] shadow-[0_0_25px_rgba(212,175,55,0.25)] scale-[1.02]'
                    : 'bg-[#071726]/80 border-white/10 hover:border-[#d4af37]/40 hover:bg-[#0c2032]'
                }`}
              >
                {/* Background image overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ backgroundImage: `url(${item.image})` }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2 rounded-xl ${
                        isSelected ? 'bg-[#d4af37] text-[#030a10]' : 'bg-white/5 text-[#d4af37]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    {item.badge && (
                      <span className="text-[9px] font-mono tracking-wide uppercase px-2 py-0.5 rounded-full bg-[#d4af37]/15 text-[#f3e5ab] border border-[#d4af37]/30">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="font-editorial text-lg text-[#fff2cc] font-medium leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] font-mono text-[#38bdf8] mt-0.5">{item.timeRange}</p>
                  <p className="text-xs text-[#94a3b8] font-light mt-2 line-clamp-2 leading-relaxed">
                    {item.tagline}
                  </p>
                </div>

                <div className="relative z-10 pt-4 mt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                  <span className="text-[#64748b] group-hover:text-[#cbd5e1] transition-colors">
                    {isSelected ? 'Selected' : 'Select'}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#d4af37]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Date Selection & Luxury Calendar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Calendar Section */}
        <div className="lg:col-span-7 p-6 rounded-3xl glass-panel border border-[#d4af37]/20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="w-4 h-4 text-[#d4af37]" />
              <h3 className="font-editorial text-2xl text-[#fff2cc]">August 2026</h3>
              <span className="text-[11px] font-mono text-[#94a3b8] uppercase tracking-wider ml-2">
                High Coast Season
              </span>
            </div>

            <div className="flex items-center space-x-1 text-xs font-mono text-[#94a3b8]">
              <button className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2">Almaza Shore</span>
              <button className="p-1.5 rounded-lg hover:bg-white/10 hover:text-white transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days of week header */}
          <div className="grid grid-cols-7 gap-2 mb-2 text-center text-[10px] font-mono uppercase tracking-widest text-[#64748b]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span className="text-[#d4af37]">Sat</span>
            <span className="text-[#d4af37]">Sun</span>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty slots for previous month offset */}
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <div key={`empty-${i}`} className="h-12 rounded-xl opacity-20 bg-white/5" />
            ))}

            {/* August days 1 to 31 */}
            {Array.from({ length: daysInAugust }).map((_, i) => {
              const day = i + 1;
              const dateStr = `2026-08-${String(day).padStart(2, '0')}`;
              const isSelected = selectedDayNumber === day;
              const hasEvent = SPECIAL_EVENTS.find((e) => e.date === dateStr);
              const isWeekend = (firstDayOffset + i) % 7 >= 5;

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDateClick(day)}
                  className={`relative h-12 sm:h-14 rounded-xl flex flex-col items-center justify-center transition-all duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#d4af37] to-[#aa8420] text-[#030a10] font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-105'
                      : hasEvent
                      ? 'bg-[#0e273f] border border-[#d4af37]/40 text-[#f8fafc] hover:border-[#d4af37]'
                      : 'bg-[#081523]/70 hover:bg-[#0c1f33] border border-white/5 text-[#cbd5e1]'
                  }`}
                >
                  <span className={`text-xs sm:text-sm font-mono ${isSelected ? 'font-bold' : ''}`}>
                    {day}
                  </span>

                  {hasEvent && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                        isSelected ? 'bg-[#030a10]' : 'bg-[#f59e0b] animate-ping'
                      }`}
                      title={hasEvent.title}
                    />
                  )}

                  {isWeekend && !hasEvent && (
                    <span className="text-[8px] font-mono text-[#38bdf8] opacity-75">Sun</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-[#94a3b8] mt-4 pt-4 border-t border-white/10 font-mono">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
              <span>Special August Series Event</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#38bdf8]" />
              <span>Prime Sunset Availability</span>
            </div>
          </div>
        </div>

        {/* Date Details & Guest Counter */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          {/* Active Event or Day Preview Card */}
          <div className="p-6 rounded-3xl glass-panel border border-[#d4af37]/20 flex-1 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase">
                Selected Experience Date
              </span>
              <h4 className="font-editorial text-3xl text-[#fff2cc] mt-1">
                {new Date(formData.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </h4>

              {activeSpecialEvent ? (
                <div className="mt-4 p-4 rounded-2xl bg-[#f59e0b]/10 border border-[#f59e0b]/30">
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#f59e0b] uppercase font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>Special Event: {activeSpecialEvent.series}</span>
                  </div>
                  <h5 className="font-editorial text-xl text-[#fff2cc] mt-1">{activeSpecialEvent.title}</h5>
                  <p className="text-xs text-[#cbd5e1] font-light mt-1">{activeSpecialEvent.description}</p>
                  <p className="text-[11px] font-mono text-[#38bdf8] mt-2">Featuring: {activeSpecialEvent.performer}</p>
                </div>
              ) : (
                <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex items-center space-x-2 text-xs font-mono text-[#d4af37] uppercase">
                    <Info className="w-3.5 h-3.5" />
                    <span>Regular Coastal Service</span>
                  </div>
                  <p className="text-xs text-[#94a3b8] font-light mt-1">
                    Fresh Mediterranean catches, handmade pasta, and tables set close to the shore.
                  </p>
                </div>
              )}
            </div>

            {/* Guest Count Stepper */}
            <div className="pt-6 border-t border-white/10 mt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2 text-xs font-mono text-[#d4af37] uppercase">
                  <Users className="w-4 h-4" />
                  <span>Party Size</span>
                </div>
                <span className="text-xs text-[#94a3b8]">
                  {formData.guestCount > 8 ? 'Large Gathering Setup' : 'Table Accommodations'}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => setGuestCount(Math.max(1, formData.guestCount - 1))}
                  className="w-12 h-12 rounded-2xl bg-[#0a1b2a] border border-white/10 hover:border-[#d4af37]/40 text-xl font-mono text-[#fff2cc] hover:text-[#d4af37] transition-all flex items-center justify-center"
                >
                  −
                </button>

                <div className="flex-1 py-3 px-4 rounded-2xl bg-[#07131f] border border-[#d4af37]/30 text-center">
                  <div className="text-2xl font-editorial font-bold text-[#fff2cc]">
                    {formData.guestCount} {formData.guestCount === 1 ? 'Guest' : 'Guests'}
                  </div>
                  <div className="text-[10px] font-mono text-[#94a3b8] uppercase">
                    {formData.guestCount >= 8 ? 'Private Cabana / Banquet' : 'Standard Seating Table'}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setGuestCount(Math.min(16, formData.guestCount + 1))}
                  className="w-12 h-12 rounded-2xl bg-[#0a1b2a] border border-white/10 hover:border-[#d4af37]/40 text-xl font-mono text-[#fff2cc] hover:text-[#d4af37] transition-all flex items-center justify-center"
                >
                  +
                </button>
              </div>

              {/* Quick Guest Selector Pills */}
              <div className="flex items-center justify-between gap-1.5 mt-3">
                {[2, 4, 6, 8, 12].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setGuestCount(num)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-mono transition-all ${
                      formData.guestCount === num
                        ? 'bg-[#d4af37] text-[#030a10] font-bold'
                        : 'bg-white/5 hover:bg-white/10 text-[#94a3b8]'
                    }`}
                  >
                    {num}p
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation CTA */}
      <div className="flex justify-end pt-4">
        <button
          type="button"
          onClick={nextStep}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_45px_rgba(212,175,55,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
        >
          <span>Continue to Sunset & Time</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
