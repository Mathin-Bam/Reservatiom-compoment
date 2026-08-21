'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Compass, Waves, Sparkles, Anchor, PhoneCall } from 'lucide-react';
import { useReservation } from './ReservationContext';

interface ReservationNavbarProps {
  onOpenBookingModal?: () => void;
  onScrollToWorkflow?: () => void;
}

export function ReservationNavbar({ onOpenBookingModal, onScrollToWorkflow }: ReservationNavbarProps) {
  const { isSoundMuted, toggleSound, currentStep } = useReservation();
  const [localTime, setLocalTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      // Cairo / Mediterranean Time (UTC+3 / Eastern European Summer Time)
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Africa/Cairo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setLocalTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#d4af37]/15 bg-[#030a10]/85 backdrop-blur-xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Editorial Location */}
        <div className="flex items-center space-x-6">
          <a href="#" className="group flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="font-editorial text-2xl sm:text-3xl tracking-[0.22em] text-[#fff2cc] font-medium group-hover:text-[#d4af37] transition-colors">
                PIER 88
              </span>
              <span className="h-1 w-1 rounded-full bg-[#d4af37] animate-pulse" />
              <span className="text-[10px] tracking-[0.3em] font-mono text-[#d4af37] uppercase bg-[#d4af37]/10 px-2 py-0.5 rounded border border-[#d4af37]/20">
                COAST
              </span>
            </div>
            <span className="text-[11px] tracking-[0.25em] text-[#94a3b8] uppercase font-light -mt-0.5">
              Almaza Bay • Mediterranean Shore
            </span>
          </a>
        </div>

        {/* Editorial Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs tracking-[0.2em] uppercase font-light text-[#cbd5e1]">
          <a href="#about" className="hover:text-[#d4af37] transition-colors duration-200">
            Our Story
          </a>
          <a href="#rhythms" className="hover:text-[#d4af37] transition-colors duration-200">
            The Rhythms
          </a>
          <a href="#menu" className="hover:text-[#d4af37] transition-colors duration-200">
            Seafood & Menu
          </a>
          <a href="#events" className="hover:text-[#d4af37] transition-colors duration-200 flex items-center space-x-1">
            <span>August Calendar</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b] animate-ping" />
          </a>
          <a href="#spaces" className="hover:text-[#d4af37] transition-colors duration-200">
            The Spaces
          </a>
        </nav>

        {/* Right Action Tools: Time, Audio Toggle & Reservation CTA */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Almaza Bay Live Clock */}
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#0a1b2a]/80 border border-[#d4af37]/20 text-[11px] text-[#94a3b8] font-mono">
            <Compass className="w-3.5 h-3.5 text-[#38bdf8] animate-spin" style={{ animationDuration: '18s' }} />
            <span className="text-[#f8fafc]">{localTime || '19:45:00'}</span>
            <span className="text-[#d4af37] text-[10px]">EET (Shore Time)</span>
          </div>

          {/* Haptic & Sound Effects Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle luxury sound effects"
            title={isSoundMuted ? 'Unmute luxury sound effects' : 'Mute luxury sound effects'}
            className="p-2.5 rounded-full bg-[#0a1b2a]/80 border border-white/10 hover:border-[#d4af37]/40 text-[#94a3b8] hover:text-[#d4af37] transition-all hover:scale-105 active:scale-95"
          >
            {isSoundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#d4af37]" />}
          </button>

          {/* Book / Step CTA */}
          <button
            onClick={onScrollToWorkflow}
            className="relative group overflow-hidden px-4 sm:px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs tracking-[0.18em] uppercase shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-[0_0_30px_rgba(212,175,55,0.45)] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="relative z-10 flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#030a10]" />
              <span>{currentStep === 6 ? 'View Pass' : 'Reserve Table'}</span>
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-white/30 skew-x-12" />
          </button>
        </div>
      </div>
    </header>
  );
}
