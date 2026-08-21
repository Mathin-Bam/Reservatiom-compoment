'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Heart, Sparkles, Anchor, Car, Shield, ChevronLeft, Lock, Loader2, Check } from 'lucide-react';
import { useReservation } from './ReservationContext';
import { OCCASIONS } from './mockData';

const COUNTRY_CODES = [
  { code: '+1', country: 'US / CA' },
  { code: '+20', country: 'Egypt (EG)' },
  { code: '+971', country: 'UAE (AE)' },
  { code: '+44', country: 'UK (GB)' },
  { code: '+33', country: 'France (FR)' },
  { code: '+39', country: 'Italy (IT)' },
  { code: '+49', country: 'Germany (DE)' },
  { code: '+966', country: 'Saudi (SA)' },
];

export function Step5GuestDetails() {
  const {
    formData,
    updateFormData,
    selectedZone,
    selectedTable,
    estimatedTotal,
    activeSpecialEvent,
    isSubmitting,
    submitReservation,
    prevStep,
    isStepValid,
  } = useReservation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isStepValid(5)) {
      submitReservation();
    }
  };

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
        <span className="text-[11px] font-mono tracking-widest text-[#d4af37] uppercase">Pillar V</span>
        <h3 className="font-editorial text-3xl sm:text-4xl text-[#fff2cc]">
          Guest Details & VIP Concierge
        </h3>
        <p className="text-xs sm:text-sm text-[#94a3b8] font-light leading-relaxed">
          "Every detail reflects a destination designed for long afternoons and memorable evenings."
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Guest Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Contact Fields Box */}
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-[#d4af37]/20 space-y-5">
            <h4 className="font-editorial text-2xl text-[#fff2cc] flex items-center space-x-2">
              <User className="w-5 h-5 text-[#d4af37]" />
              <span>Primary Guest Information</span>
            </h4>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-mono text-[#cbd5e1] uppercase mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => updateFormData({ fullName: e.target.value })}
                  placeholder="e.g. Lord Alexander Vance"
                  className="w-full px-4 py-3.5 pl-11 rounded-2xl bg-[#06111e] border border-white/10 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] focus:outline-none text-sm text-[#f8fafc] placeholder-[#64748b] transition-all"
                />
                <User className="w-4 h-4 text-[#94a3b8] absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Email & Phone Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#cbd5e1] uppercase mb-1.5">
                  Email Address *
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateFormData({ email: e.target.value })}
                    placeholder="guest@domain.com"
                    className="w-full px-4 py-3.5 pl-11 rounded-2xl bg-[#06111e] border border-white/10 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] focus:outline-none text-sm text-[#f8fafc] placeholder-[#64748b] transition-all"
                  />
                  <Mail className="w-4 h-4 text-[#94a3b8] absolute left-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#cbd5e1] uppercase mb-1.5">
                  Phone / WhatsApp *
                </label>
                <div className="flex space-x-2">
                  <select
                    value={formData.countryCode}
                    onChange={(e) => updateFormData({ countryCode: e.target.value })}
                    className="px-3 py-3.5 rounded-2xl bg-[#06111e] border border-white/10 text-xs font-mono text-[#fff2cc] focus:border-[#d4af37] focus:outline-none"
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code} className="bg-[#0a1724]">
                        {c.code} ({c.country})
                      </option>
                    ))}
                  </select>

                  <div className="relative flex-1">
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => updateFormData({ phone: e.target.value })}
                      placeholder="123 456 7890"
                      className="w-full px-4 py-3.5 pl-10 rounded-2xl bg-[#06111e] border border-white/10 focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] focus:outline-none text-sm text-[#f8fafc] placeholder-[#64748b] transition-all"
                    />
                    <Phone className="w-4 h-4 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>
            </div>

            {/* Occasion Selector */}
            <div>
              <label className="block text-xs font-mono text-[#cbd5e1] uppercase mb-2 flex items-center space-x-1.5">
                <Heart className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Marking a Special Occasion?</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {OCCASIONS.map((occ) => {
                  const isSelected = formData.occasion === occ;

                  return (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => updateFormData({ occasion: occ })}
                      className={`p-2.5 rounded-xl text-left text-xs font-mono transition-all border ${
                        isSelected
                          ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#fff2cc] font-semibold'
                          : 'bg-white/5 border-white/5 hover:border-white/15 text-[#94a3b8]'
                      }`}
                    >
                      {isSelected ? '✓ ' : ''}{occ}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <label className="block text-xs font-mono text-[#cbd5e1] uppercase mb-1.5">
                Special Table Notes & Requests for the Maître D'
              </label>
              <textarea
                rows={3}
                value={formData.specialRequests}
                onChange={(e) => updateFormData({ specialRequests: e.target.value })}
                placeholder="e.g. Celebrating a milestone anniversary; please coordinate with sommelier for a private welcome toast."
                className="w-full px-4 py-3 rounded-2xl bg-[#06111e] border border-white/10 focus:border-[#d4af37] focus:outline-none text-xs text-[#f8fafc] placeholder-[#64748b] transition-all resize-none"
              />
            </div>
          </div>

          {/* VIP Arrival Services */}
          <div className="p-6 rounded-3xl glass-panel border border-[#d4af37]/20 space-y-4">
            <h4 className="font-editorial text-xl text-[#fff2cc] flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span>Complimentary Coastal Hospitality Services</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Valet */}
              <div
                onClick={() => updateFormData({ valetArrival: !formData.valetArrival })}
                className={`p-3.5 rounded-2xl cursor-pointer border transition-all ${
                  formData.valetArrival
                    ? 'bg-[#0e273f] border-[#38bdf8] text-[#fff2cc]'
                    : 'bg-white/5 border-white/10 text-[#94a3b8]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Car className="w-4 h-4 text-[#38bdf8]" />
                  {formData.valetArrival && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                </div>
                <div className="text-xs font-mono font-bold">Valet Parking</div>
                <div className="text-[10px] text-[#94a3b8]">Main Almaza Gate</div>
              </div>

              {/* Yacht / Dock Arrival */}
              <div
                onClick={() => updateFormData({ dockArrival: !formData.dockArrival })}
                className={`p-3.5 rounded-2xl cursor-pointer border transition-all ${
                  formData.dockArrival
                    ? 'bg-[#0e273f] border-[#38bdf8] text-[#fff2cc]'
                    : 'bg-white/5 border-white/10 text-[#94a3b8]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Anchor className="w-4 h-4 text-[#38bdf8]" />
                  {formData.dockArrival && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                </div>
                <div className="text-xs font-mono font-bold">Marina Dock Tender</div>
                <div className="text-[10px] text-[#94a3b8]">Direct Bay Arrival</div>
              </div>

              {/* Dedicated Concierge */}
              <div
                onClick={() => updateFormData({ vipConcierge: !formData.vipConcierge })}
                className={`p-3.5 rounded-2xl cursor-pointer border transition-all ${
                  formData.vipConcierge
                    ? 'bg-[#0e273f] border-[#38bdf8] text-[#fff2cc]'
                    : 'bg-white/5 border-white/10 text-[#94a3b8]'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Shield className="w-4 h-4 text-[#38bdf8]" />
                  {formData.vipConcierge && <Check className="w-3.5 h-3.5 text-[#38bdf8]" />}
                </div>
                <div className="text-xs font-mono font-bold">WhatsApp Butler</div>
                <div className="text-[10px] text-[#94a3b8]">Direct Table Line</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Complete Summary & Instant Submit */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-[#d4af37]/40 shadow-[0_0_30px_rgba(212,175,55,0.15)] flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase">
                    Pier88 Coast Reservation Summary
                  </span>
                  <h4 className="font-editorial text-2xl text-[#fff2cc] mt-0.5">
                    Seaside Booking Breakdown
                  </h4>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-mono text-[#94a3b8]">Status</div>
                  <div className="text-xs font-mono text-[#38bdf8] font-bold">Pending Confirmation</div>
                </div>
              </div>

              {/* Itinerary Rows */}
              <div className="space-y-3.5 py-5 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center justify-between">
                  <span className="text-[#94a3b8]">Date:</span>
                  <span className="text-[#f8fafc] font-bold">
                    {new Date(formData.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#94a3b8]">Time & Atmosphere:</span>
                  <span className="text-[#d4af37] font-bold">
                    {formData.timeSlot} {formData.isGoldenHour ? '(Golden Hour Sunset)' : ''}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#94a3b8]">Party Size:</span>
                  <span className="text-[#f8fafc]">{formData.guestCount} Guests</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#94a3b8]">Seating Zone:</span>
                  <span className="text-[#38bdf8]">{selectedZone.name}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#94a3b8]">Allocated Table:</span>
                  <span className="text-[#fff2cc] font-bold">
                    {selectedTable ? `Table #${selectedTable.number}` : 'Zone Assigned on Arrival'}
                  </span>
                </div>

                {activeSpecialEvent && (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-[#f59e0b]/15 text-[#f59e0b]">
                    <span>Event Series:</span>
                    <span className="font-bold">{activeSpecialEvent.title}</span>
                  </div>
                )}
              </div>

              {/* Gastronomy & Minimum Spend breakdown */}
              <div className="space-y-2 py-4 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center justify-between text-[#94a3b8]">
                  <span>Table Experience Minimum:</span>
                  <span className="text-[#fff2cc]">
                    ${selectedTable?.minSpend || (selectedZone.minSpendPerGuest || 50) * formData.guestCount}
                  </span>
                </div>

                {Object.keys(formData.selectedAddons).length > 0 && (
                  <div className="space-y-1 pt-1">
                    <span className="text-[10px] text-[#38bdf8] uppercase">Selected Culinary Add-ons:</span>
                    {Object.entries(formData.selectedAddons).map(([addonId, qty]) => (
                      <div key={addonId} className="flex items-center justify-between text-[11px] text-[#cbd5e1]">
                        <span>{qty}x {addonId.replace('addon-', '').replace('-', ' ')}</span>
                        <span className="text-[#d4af37]">Added</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 text-sm font-bold">
                  <span className="text-[#fff2cc]">Estimated Total:</span>
                  <span className="text-xl font-editorial text-[#d4af37]">${estimatedTotal} USD</span>
                </div>
              </div>

              {/* Cancellation & Policy Notice */}
              <div className="pt-4 text-[11px] text-[#94a3b8] font-light leading-relaxed flex items-start space-x-2">
                <Lock className="w-3.5 h-3.5 text-[#d4af37] mt-0.5 shrink-0" />
                <span>
                  No immediate pre-payment charged. Reservations are held for 20 minutes from the reserved time slot. Smart casual beachwear dress code.
                </span>
              </div>
            </div>

            {/* Submission CTA */}
            <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
              <button
                type="submit"
                disabled={isSubmitting || !isStepValid(5)}
                className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-sm tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.7)] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#030a10]" />
                    <span>Confirming Table by the Waves...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#030a10]" />
                    <span>Confirm Reservation</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={prevStep}
                className="w-full py-2.5 text-xs font-mono uppercase tracking-wider text-[#94a3b8] hover:text-[#d4af37] transition-colors"
              >
                Modify Culinary Add-ons
              </button>
            </div>
          </div>
        </div>
      </form>
    </motion.div>
  );
}
