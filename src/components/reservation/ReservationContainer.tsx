'use client';

import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useReservation } from './ReservationContext';
import { StepIndicator } from './StepIndicator';
import { Step1RhythmDate } from './Step1RhythmDate';
import { Step2TimeExperience } from './Step2TimeExperience';
import { Step3TableAtmosphere } from './Step3TableAtmosphere';
import { Step4CulinaryExperience } from './Step4CulinaryExperience';
import { Step5GuestDetails } from './Step5GuestDetails';
import { Step6ConfirmationTicket } from './Step6ConfirmationTicket';
import { LiveSummaryDrawer } from './LiveSummaryDrawer';

export function ReservationContainer() {
  const { currentStep } = useReservation();

  return (
    <div id="reservation-section" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Editorial Section Frame Container */}
      <div className="relative rounded-[2.5rem] bg-[#071320]/75 backdrop-blur-2xl border border-[#d4af37]/25 p-6 sm:p-10 md:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.7),0_0_40px_rgba(212,175,55,0.08)]">
        {/* Subtle Inner Corner Accents */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[#d4af37]/40 rounded-tl pointer-events-none" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-[#d4af37]/40 rounded-tr pointer-events-none" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-[#d4af37]/40 rounded-bl pointer-events-none" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[#d4af37]/40 rounded-br pointer-events-none" />

        {/* Step Flow Indicator */}
        <StepIndicator />

        {/* Dynamic Animated Step View */}
        <div className="relative min-h-[450px]">
          <AnimatePresence mode="wait">
            {currentStep === 1 && <Step1RhythmDate key="step-1" />}
            {currentStep === 2 && <Step2TimeExperience key="step-2" />}
            {currentStep === 3 && <Step3TableAtmosphere key="step-3" />}
            {currentStep === 4 && <Step4CulinaryExperience key="step-4" />}
            {currentStep === 5 && <Step5GuestDetails key="step-5" />}
            {currentStep === 6 && <Step6ConfirmationTicket key="step-6" />}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Bottom Summary Pill / Dock */}
      <LiveSummaryDrawer />
    </div>
  );
}
