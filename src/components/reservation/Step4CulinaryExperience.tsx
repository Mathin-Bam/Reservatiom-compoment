'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Wine, Utensils, Sparkles, Plus, Minus, Check, ChevronLeft, ChevronRight, AlertCircle, HeartHandshake } from 'lucide-react';
import { useReservation } from './ReservationContext';
import { CULINARY_ADDONS, DIETARY_OPTIONS } from './mockData';

export function Step4CulinaryExperience() {
  const { formData, toggleAddon, toggleDietary, updateFormData, nextStep, prevStep } = useReservation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-[11px] font-mono tracking-widest text-[#d4af37] uppercase">Pillar IV</span>
        <h3 className="font-editorial text-3xl sm:text-4xl text-[#fff2cc]">
          From the Kitchen to the Table
        </h3>
        <p className="text-xs sm:text-sm text-[#94a3b8] font-light leading-relaxed">
          "Fresh catches, handmade pasta, and generous plates arrive at the centre, ready to pass around the table."
        </p>
      </div>

      {/* 1. Gastronomic Enhancements Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider">
            <Wine className="w-4 h-4" />
            <span>Curated Welcome & Table Enhancements (Optional)</span>
          </div>
          <span className="text-xs text-[#94a3b8]">Prepared upon arrival</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CULINARY_ADDONS.map((addon) => {
            const currentQuantity = formData.selectedAddons[addon.id] || 0;
            const isAdded = currentQuantity > 0;

            return (
              <div
                key={addon.id}
                className={`group relative rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isAdded
                    ? 'bg-[#0f2d48] border-[#d4af37] shadow-[0_0_25px_rgba(212,175,55,0.25)] scale-[1.01]'
                    : 'bg-[#081726]/85 border-white/10 hover:border-[#d4af37]/40 hover:bg-[#0c2033]'
                }`}
              >
                {/* Background Food Photo */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 transition-opacity"
                  style={{ backgroundImage: `url(${addon.image})` }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#38bdf8] uppercase tracking-wider">
                      {addon.serves || 'For the table'}
                    </span>
                    {addon.badge && (
                      <span className="text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#f3e5ab] border border-[#d4af37]/30">
                        {addon.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="font-editorial text-xl text-[#fff2cc] font-medium leading-snug">
                    {addon.title}
                  </h4>
                  <p className="text-xs font-mono text-[#d4af37] mt-1">{addon.subtitle}</p>
                  <p className="text-xs text-[#94a3b8] font-light mt-2 line-clamp-3 leading-relaxed">
                    {addon.description}
                  </p>
                </div>

                {/* Price & Quantity Controls */}
                <div className="relative z-10 pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-editorial font-bold text-[#fff2cc]">${addon.price}</span>
                    <span className="text-[10px] font-mono text-[#94a3b8] ml-1">USD</span>
                  </div>

                  {isAdded ? (
                    <div className="flex items-center space-x-2 bg-[#040e18] border border-[#d4af37]/50 rounded-xl p-1">
                      <button
                        type="button"
                        onClick={() => toggleAddon(addon.id, -1)}
                        className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 text-[#cbd5e1] hover:text-white flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center font-mono text-xs font-bold text-[#fff2cc]">
                        {currentQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleAddon(addon.id, 1)}
                        className="w-7 h-7 rounded-lg bg-[#d4af37] text-[#030a10] flex items-center justify-center font-bold transition-transform hover:scale-105"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toggleAddon(addon.id, 1)}
                      className="px-4 py-1.5 rounded-xl bg-white/5 hover:bg-[#d4af37] hover:text-[#030a10] border border-white/15 hover:border-[#d4af37] text-xs font-mono text-[#cbd5e1] transition-all flex items-center space-x-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Experience</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Dietary Preferences & Chef's Notes */}
      <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-[#d4af37]/20 space-y-6">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#d4af37] uppercase tracking-wider mb-2">
            <Utensils className="w-4 h-4" />
            <span>Dietary Requirements & Kitchen Protocols</span>
          </div>
          <h4 className="font-editorial text-2xl text-[#fff2cc]">
            Tailored Culinary Accommodations
          </h4>
          <p className="text-xs text-[#94a3b8] font-light">
            Our executive chef and culinary brigade accommodate specific allergies and diets with precision.
          </p>
        </div>

        {/* Dietary Chips */}
        <div className="flex flex-wrap gap-2.5">
          {DIETARY_OPTIONS.map((opt) => {
            const isSelected = formData.dietaryPreferences.includes(opt);

            return (
              <button
                key={opt}
                type="button"
                onClick={() => toggleDietary(opt)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 flex items-center space-x-2 border ${
                  isSelected
                    ? 'bg-[#d4af37] text-[#030a10] border-[#d4af37] font-semibold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                    : 'bg-[#081523]/80 hover:bg-[#0c1f33] border-white/10 text-[#cbd5e1]'
                }`}
              >
                {isSelected && <Check className="w-3.5 h-3.5" />}
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Custom Dietary Notes */}
        <div>
          <label className="block text-xs font-mono text-[#94a3b8] uppercase mb-2">
            Additional Dietary Notes or Allergy Details for the Brigade:
          </label>
          <input
            type="text"
            value={formData.customDietaryNote}
            onChange={(e) => updateFormData({ customDietaryNote: e.target.value })}
            placeholder="e.g. Severe crustacean allergy for 1 guest, table prefers extra lemon and olive oil"
            className="w-full px-4 py-3 rounded-2xl bg-[#06111e] border border-white/10 focus:border-[#d4af37] focus:outline-none text-xs text-[#f8fafc] placeholder-[#64748b] transition-all"
          />
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={prevStep}
          className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-xs tracking-[0.18em] uppercase text-[#cbd5e1] hover:text-white transition-all flex items-center space-x-2"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Table</span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_45px_rgba(212,175,55,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
        >
          <span>Continue to VIP Guest Details</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
