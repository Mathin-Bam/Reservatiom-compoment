'use client';

import React from 'react';
import { Check, Sparkles, Calendar, Clock, MapPin, Wine, User, Ticket } from 'lucide-react';
import { useReservation } from './ReservationContext';

const STEPS = [
  { step: 1, label: 'Rhythm & Date', short: 'Date', icon: Calendar, quote: 'Choose your rhythm by the sea' },
  { step: 2, label: 'Sunset & Time', short: 'Time', icon: Clock, quote: 'Golden hour & twilight reservations' },
  { step: 3, label: 'Table & Atmosphere', short: 'Table', icon: MapPin, quote: 'Seating zones & wave proximity' },
  { step: 4, label: 'Maritime Add-ons', short: 'Gastronomy', icon: Wine, quote: 'Caviar, champagne & pairings' },
  { step: 5, label: 'Guest & Concierge', short: 'Details', icon: User, quote: 'VIP arrival & special occasions' },
];

export function StepIndicator() {
  const { currentStep, goToStep, isStepValid } = useReservation();

  if (currentStep === 6) {
    return (
      <div className="w-full max-w-4xl mx-auto px-4 mb-8">
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#091827]/80 border border-[#d4af37]/40 shadow-[0_0_30px_rgba(212,175,55,0.15)]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d4af37] to-[#f3e5ab] text-[#030a10] flex items-center justify-center font-bold">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#d4af37] uppercase tracking-widest">Reservation Confirmed</div>
              <h3 className="font-editorial text-lg sm:text-xl text-[#fff2cc]">Pier88 Official Digital Guest Pass</h3>
            </div>
          </div>
          <button
            onClick={() => goToStep(1)}
            className="text-xs font-mono text-[#94a3b8] hover:text-[#d4af37] underline transition-colors"
          >
            Modify Booking
          </button>
        </div>
      </div>
    );
  }

  const currentStepData = STEPS.find((s) => s.step === currentStep) || STEPS[0];
  const progressPercent = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 mb-10">
      {/* Progress Bar with Golden Shimmer */}
      <div className="relative w-full h-1 bg-[#0f2338] rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-gradient-to-r from-[#0ea5e9] via-[#d4af37] to-[#f3e5ab] transition-all duration-700 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
        <div className="absolute inset-0 animate-shimmer pointer-events-none" />
      </div>

      {/* Step Numbers & Tabs */}
      <div className="grid grid-cols-5 gap-2 sm:gap-4">
        {STEPS.map((item) => {
          const isCompleted = currentStep > item.step;
          const isCurrent = currentStep === item.step;
          const isClickable = item.step < currentStep || isStepValid(item.step - 1);
          const Icon = item.icon;

          return (
            <button
              key={item.step}
              type="button"
              disabled={!isClickable && !isCurrent}
              onClick={() => isClickable && goToStep(item.step)}
              className={`group flex flex-col items-center text-center transition-all duration-300 ${
                isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
              }`}
            >
              <div
                className={`relative w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-300 text-xs sm:text-sm font-mono ${
                  isCurrent
                    ? 'bg-gradient-to-tr from-[#d4af37] to-[#f59e0b] text-[#030a10] font-bold shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-110'
                    : isCompleted
                    ? 'bg-[#0f2d48] border border-[#d4af37]/60 text-[#d4af37]'
                    : 'bg-[#0a1827] border border-white/10 text-[#64748b] group-hover:border-white/20'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 text-[#d4af37]" />
                ) : (
                  <Icon className={`w-4 h-4 ${isCurrent ? 'text-[#030a10]' : 'text-current'}`} />
                )}

                {isCurrent && (
                  <span className="absolute -inset-1 rounded-full border border-[#d4af37] animate-ping opacity-30" />
                )}
              </div>

              <div className="mt-2 hidden sm:block">
                <span
                  className={`text-[11px] tracking-wider uppercase font-medium block ${
                    isCurrent ? 'text-[#fff2cc]' : isCompleted ? 'text-[#cbd5e1]' : 'text-[#64748b]'
                  }`}
                >
                  {item.label}
                </span>
                <span className="text-[9px] font-mono text-[#64748b]">Step 0{item.step}</span>
              </div>

              {/* Mobile Short Label */}
              <span
                className={`mt-1 sm:hidden text-[10px] uppercase font-mono ${
                  isCurrent ? 'text-[#d4af37] font-semibold' : 'text-[#64748b]'
                }`}
              >
                {item.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Step Quote Banner */}
      <div className="mt-6 text-center">
        <span className="text-xs font-mono text-[#d4af37] tracking-[0.2em] uppercase">
          Step 0{currentStep} / 05 — {currentStepData.label}
        </span>
        <p className="font-editorial text-lg sm:text-xl text-[#f1f5f9] italic font-light mt-0.5">
          "{currentStepData.quote}"
        </p>
      </div>
    </div>
  );
}
