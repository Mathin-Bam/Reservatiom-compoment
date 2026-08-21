'use client';

import React from 'react';
import { Sparkles, Calendar, Clock, Waves, ArrowDown, ChevronRight, Sun, Wine, Music, GlassWater } from 'lucide-react';
import { useReservation } from './ReservationContext';
import { SPECIAL_EVENTS, RHYTHM_OPTIONS } from './mockData';

interface EditorialHeroProps {
  onStartReservation: () => void;
}

export function EditorialHero({ onStartReservation }: EditorialHeroProps) {
  const { setDate, setRhythm, goToStep } = useReservation();

  const handleSelectEvent = (eventDate: string) => {
    setDate(eventDate);
    setRhythm('sunset-gathering');
    goToStep(1);
    onStartReservation();
  };

  return (
    <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Top Editorial Monogram */}
      <div className="text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#0a1b2a]/90 border border-[#d4af37]/30 text-xs tracking-[0.25em] text-[#d4af37] uppercase font-light">
          <Waves className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>Almaza Bay, Mediterranean Shore</span>
          <span className="h-1 w-1 rounded-full bg-[#d4af37]" />
          <span className="text-[#94a3b8]">Est. 2008</span>
        </div>

        {/* Hero Main Headline with Editorial Font */}
        <h1 className="font-editorial text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#fff2cc] font-light leading-[1.05]">
          Destinations Defined <br />
          <span className="italic font-normal gold-gradient-text">by the Coast</span>
        </h1>

        <p className="text-[#94a3b8] text-base sm:text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed pt-2">
          Arrival begins where the coast opens up: sea air, late light, and tables set close to the water introduce Pier88 in Almaza as a place for long lunches, sunset aperitivo, and easy nights by the shore.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
          <button
            onClick={onStartReservation}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_35px_rgba(212,175,55,0.35)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center space-x-2"
          >
            <span>Book Your Table by the Waves</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <a
            href="#events"
            className="px-6 py-4 rounded-full bg-[#0a1b2a]/70 hover:bg-[#0f243a] border border-[#d4af37]/25 text-[#f8fafc] hover:text-[#d4af37] font-light text-xs sm:text-sm tracking-[0.18em] uppercase transition-all"
          >
            View August Series Calendar
          </a>
        </div>
      </div>

      {/* Editorial Editorial Pillars from pier88coast.com */}
      <div id="rhythms" className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-20">
        {[
          {
            title: 'Beach Mornings',
            tag: '09:00 — 12:30',
            desc: 'Arrive early for calm water, open loungers, and the softest light of the day.',
            icon: Sun,
            accent: 'from-amber-500/10 to-transparent',
          },
          {
            title: 'Long Lunches',
            tag: '13:00 — 16:30',
            desc: 'Gather around the table for generous plates, cold drinks, and nowhere else to be.',
            icon: GlassWater,
            accent: 'from-sky-500/10 to-transparent',
          },
          {
            title: 'Sunset Hours',
            tag: '17:00 — 19:30',
            desc: 'Stay as the light softens and the first round turns an afternoon into an evening.',
            icon: Wine,
            accent: 'from-orange-500/10 to-transparent',
          },
          {
            title: 'Your Occasion',
            tag: '20:00 — Late',
            desc: 'Bring everyone together for birthdays, private dinners, and moments worth marking.',
            icon: Music,
            accent: 'from-indigo-500/10 to-transparent',
          },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`p-6 rounded-2xl glass-panel glass-panel-hover relative overflow-hidden group border border-white/5 hover:border-[#d4af37]/30 transition-all duration-500`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${item.accent} rounded-bl-full pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity`} />
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-mono tracking-widest text-[#d4af37] uppercase">{item.tag}</span>
                <Icon className="w-4 h-4 text-[#94a3b8] group-hover:text-[#d4af37] transition-colors" />
              </div>
              <h3 className="font-editorial text-2xl text-[#fff2cc] font-normal mb-2">{item.title}</h3>
              <p className="text-xs text-[#94a3b8] leading-relaxed font-light">{item.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Special August Event Strip */}
      <div id="events" className="mt-16 p-6 sm:p-8 rounded-3xl glass-panel border border-[#d4af37]/20 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-[#d4af37] uppercase">
              <Calendar className="w-3.5 h-3.5" />
              <span>Seven Dates Beside the Water</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#fff2cc] mt-1">
              August by the Sea
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#94a3b8] max-w-md font-light">
            From golden-hour gatherings to wine, live music, and nights with friends. Choose your date and meet us by the water.
          </p>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPECIAL_EVENTS.slice(0, 4).map((evt) => (
            <div
              key={evt.date}
              onClick={() => handleSelectEvent(evt.date)}
              className="p-5 rounded-2xl bg-[#081522]/90 border border-white/5 hover:border-[#d4af37]/50 hover:bg-[#0c1f33] cursor-pointer transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-[#38bdf8]">
                    {new Date(evt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                  <span 
                    className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: `${evt.badgeColor}20`, color: evt.badgeColor }}
                  >
                    {evt.series}
                  </span>
                </div>
                <h4 className="font-editorial text-xl text-[#f8fafc] group-hover:text-[#d4af37] transition-colors mb-2">
                  {evt.title}
                </h4>
                <p className="text-xs text-[#94a3b8] font-light line-clamp-2 mb-4">
                  {evt.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-[#d4af37]">
                <span className="font-mono text-[11px] text-[#cbd5e1]">{evt.performer}</span>
                <span className="group-hover:translate-x-1 transition-transform">Book Date →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
