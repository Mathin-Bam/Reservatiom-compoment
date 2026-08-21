'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Waves, Compass, Eye, ShieldCheck, ChevronLeft, ChevronRight, Check, Sparkles, AlertCircle } from 'lucide-react';
import { useReservation } from './ReservationContext';
import { SEATING_ZONES, TABLES_MAP } from './mockData';
import { SeatingZoneId, TableItem } from './types';

export function Step3TableAtmosphere() {
  const { formData, setZoneId, setSelectedTableId, selectedZone, selectedTable, nextStep, prevStep } = useReservation();
  const [hoveredTable, setHoveredTable] = useState<TableItem | null>(null);

  // Filter tables in active zone or show all on architectural map
  const activeZoneTables = TABLES_MAP.filter((t) => t.zoneId === formData.zoneId);

  const handleTableClick = (table: TableItem) => {
    if (!table.isAvailable) return;
    if (table.zoneId !== formData.zoneId) {
      setZoneId(table.zoneId);
    }
    setSelectedTableId(table.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* 1. Seating Zone Selector Tabs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#d4af37] uppercase">Pillar III</span>
            <h3 className="font-editorial text-2xl sm:text-3xl text-[#fff2cc]">Atmospheric Seating Zones</h3>
          </div>
          <span className="text-xs text-[#94a3b8] font-light hidden sm:inline">
            Each zone curated for unique views and acoustics
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SEATING_ZONES.map((zone) => {
            const isSelected = formData.zoneId === zone.id;

            return (
              <div
                key={zone.id}
                onClick={() => setZoneId(zone.id)}
                className={`group relative p-4 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col justify-between border overflow-hidden ${
                  isSelected
                    ? 'bg-[#0f2a44] border-[#d4af37] shadow-[0_0_25px_rgba(212,175,55,0.25)] scale-[1.02]'
                    : 'bg-[#081523]/80 border-white/10 hover:border-[#d4af37]/40 hover:bg-[#0c1f33]'
                }`}
              >
                {/* Zone Photo Background */}
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 transition-opacity"
                  style={{ backgroundImage: `url(${zone.image})` }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: zone.accentColor }}
                    />
                    {zone.badge && (
                      <span className="text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#f3e5ab] border border-[#d4af37]/30">
                        {zone.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="font-editorial text-lg text-[#fff2cc] font-medium leading-snug">
                    {zone.name}
                  </h4>
                  <p className="text-[11px] font-mono text-[#38bdf8] mt-0.5">{zone.distanceToWaves}</p>
                  <p className="text-xs text-[#94a3b8] font-light mt-2 line-clamp-2 leading-relaxed">
                    {zone.description}
                  </p>
                </div>

                <div className="relative z-10 pt-3 mt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#d4af37]">Min ${zone.minSpendPerGuest}/p</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#d4af37]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Codrops/Awwwards Architectural Blueprint Floorplan */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Floorplan Map */}
        <div className="lg:col-span-8 p-6 rounded-3xl glass-panel border border-[#d4af37]/30 relative overflow-hidden flex flex-col">
          {/* Blueprint Header */}
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
            <div className="flex items-center space-x-2">
              <Compass className="w-4 h-4 text-[#38bdf8] animate-spin" style={{ animationDuration: '30s' }} />
              <h4 className="font-editorial text-xl text-[#fff2cc]">Seaside Architectural Floorplan</h4>
            </div>

            <div className="flex items-center space-x-3 text-xs font-mono">
              <div className="flex items-center space-x-1 text-[#38bdf8]">
                <span className="w-2 h-2 rounded-full bg-[#38bdf8]" />
                <span>Available</span>
              </div>
              <div className="flex items-center space-x-1 text-[#d4af37]">
                <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                <span>Selected</span>
              </div>
              <div className="flex items-center space-x-1 text-[#64748b]">
                <span className="w-2 h-2 rounded-full bg-[#334155]" />
                <span>Reserved</span>
              </div>
            </div>
          </div>

          {/* Shoreline Top Indicator with Wave Animation */}
          <div className="relative w-full h-12 rounded-xl bg-gradient-to-b from-[#0284c7]/20 via-[#0369a1]/10 to-transparent border-t border-[#38bdf8]/40 flex items-center justify-center overflow-hidden mb-4">
            <div className="absolute inset-0 opacity-40 animate-pulse-glow" />
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.25em] text-[#38bdf8] relative z-10">
              <Waves className="w-4 h-4 text-[#38bdf8] animate-bounce" />
              <span>Mediterranean Waves & Shoreline Breeze (Almaza Bay)</span>
            </div>
          </div>

          {/* Interactive Table Grid Canvas Box */}
          <div className="relative w-full h-[400px] sm:h-[460px] rounded-2xl bg-[#040c16] border border-white/5 p-4 overflow-hidden select-none">
            {/* Architectural Grid Lines */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Zone Markers in Map */}
            <div className="absolute top-2 left-6 text-[10px] font-mono text-[#38bdf8]/60 uppercase tracking-widest pointer-events-none">
              [Zone A: Oceanfront Terrace Deck]
            </div>
            <div className="absolute top-36 left-4 text-[10px] font-mono text-[#fbbf24]/60 uppercase tracking-widest pointer-events-none">
              [Zone B: Private Cabanas]
            </div>
            <div className="absolute top-36 left-[38%] text-[10px] font-mono text-[#2dd4bf]/60 uppercase tracking-widest pointer-events-none">
              [Zone C: Sunken Sand Lounge]
            </div>
            <div className="absolute top-36 right-4 text-[10px] font-mono text-[#f43f5e]/60 uppercase tracking-widest pointer-events-none">
              [Zone D: Raw Bar & Counter]
            </div>
            <div className="absolute bottom-2 left-[36%] text-[10px] font-mono text-[#a855f7]/60 uppercase tracking-widest pointer-events-none">
              [Zone E: Central Solarium]
            </div>

            {/* Interactive Tables */}
            {TABLES_MAP.map((table) => {
              const isSelected = formData.selectedTableId === table.id;
              const isZoneMatch = table.zoneId === formData.zoneId;

              return (
                <button
                  key={table.id}
                  type="button"
                  disabled={!table.isAvailable}
                  onClick={() => handleTableClick(table)}
                  onMouseEnter={() => setHoveredTable(table)}
                  onMouseLeave={() => setHoveredTable(null)}
                  style={{
                    left: `${table.x}%`,
                    top: `${table.y}%`,
                    width: `${table.width}px`,
                    height: `${table.height}px`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  className={`absolute rounded-xl transition-all duration-200 flex flex-col items-center justify-center text-center font-mono ${
                    !table.isAvailable
                      ? 'bg-[#1e293b]/40 border border-slate-700/40 text-slate-500 cursor-not-allowed'
                      : isSelected
                      ? 'bg-gradient-to-tr from-[#d4af37] to-[#f59e0b] text-[#030a10] font-bold border-2 border-white shadow-[0_0_25px_rgba(212,175,55,0.8)] scale-110 z-20'
                      : isZoneMatch
                      ? 'bg-[#0e273f] hover:bg-[#163a5d] border-2 border-[#38bdf8] text-[#f8fafc] hover:scale-105 z-10 shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                      : 'bg-[#081523]/90 hover:bg-[#0f253a] border border-white/20 text-[#cbd5e1] hover:scale-105'
                  }`}
                >
                  <span className="text-[10px] sm:text-xs font-bold leading-tight">
                    {table.number}
                  </span>
                  <span className="text-[8px] opacity-80 leading-none">
                    {table.capacity}p
                  </span>

                  {table.isPremium && !isSelected && (
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#d4af37] animate-ping" />
                  )}
                </button>
              );
            })}

            {/* Hover Tooltip Card */}
            <AnimatePresence>
              {hoveredTable && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute bottom-4 right-4 p-4 rounded-xl bg-[#06121f]/95 border border-[#d4af37]/40 shadow-2xl backdrop-blur-md z-30 max-w-xs pointer-events-none"
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="text-[#fff2cc] font-bold">Table {hoveredTable.number}</span>
                    <span className={hoveredTable.isAvailable ? 'text-[#38bdf8]' : 'text-rose-400'}>
                      {hoveredTable.isAvailable ? 'Available' : 'Reserved'}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#cbd5e1]">Capacity: Up to {hoveredTable.capacity} guests</div>
                  <div className="text-[10px] font-mono text-[#d4af37] mt-1">Min Spend: ${hoveredTable.minSpend} total</div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {hoveredTable.features.map((f, i) => (
                      <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-[#94a3b8]">
                        {f}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Selected Zone & Table Feature Card */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div className="p-6 rounded-3xl glass-panel border border-[#d4af37]/20 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono tracking-widest text-[#38bdf8] uppercase">
                  Allocated Space
                </span>
                <span className="text-xs font-mono text-[#d4af37]">
                  {selectedTable ? `Table #${selectedTable.number}` : 'Zone Selected'}
                </span>
              </div>

              <h4 className="font-editorial text-3xl text-[#fff2cc]">{selectedZone.name}</h4>
              <p className="text-xs font-mono text-[#38bdf8] mt-1">{selectedZone.distanceToWaves}</p>
              <p className="text-xs text-[#cbd5e1] font-light mt-3 leading-relaxed">
                {selectedZone.description}
              </p>

              {/* Table Highlights */}
              <div className="mt-6 space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#94a3b8]">Selected Table:</span>
                  <span className="text-[#fff2cc] font-bold">
                    {selectedTable ? `Table ${selectedTable.number} (${selectedTable.capacity} seats)` : 'Auto-assign best table'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#94a3b8]">Table Min Spend:</span>
                  <span className="text-[#d4af37] font-bold">
                    ${selectedTable?.minSpend || (selectedZone.minSpendPerGuest || 50) * formData.guestCount}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#94a3b8]">Vibe & Acoustics:</span>
                  <span className="text-[#f8fafc]">{selectedZone.vibe.split(',')[0]}</span>
                </div>
              </div>

              {/* Features List */}
              {selectedTable && (
                <div className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-[#d4af37]">Table Features:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedTable.features.map((feat, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-[#0a1f33] border border-white/10 text-[#cbd5e1]">
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick table selector dropdown if user prefers list */}
            <div className="pt-6 border-t border-white/10 mt-6">
              <label className="block text-xs font-mono text-[#94a3b8] uppercase mb-2">
                Switch Table in {selectedZone.name}:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {activeZoneTables.map((tbl) => (
                  <button
                    key={tbl.id}
                    type="button"
                    disabled={!tbl.isAvailable}
                    onClick={() => handleTableClick(tbl)}
                    className={`py-2 px-3 rounded-xl text-xs font-mono transition-all ${
                      formData.selectedTableId === tbl.id
                        ? 'bg-[#d4af37] text-[#030a10] font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                        : tbl.isAvailable
                        ? 'bg-white/5 hover:bg-white/10 text-[#cbd5e1]'
                        : 'bg-white/5 opacity-30 cursor-not-allowed line-through text-slate-500'
                    }`}
                  >
                    T-{tbl.number} ({tbl.capacity}p)
                  </button>
                ))}
              </div>
            </div>
          </div>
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
          <span>Back to Sunset Time</span>
        </button>

        <button
          type="button"
          onClick={nextStep}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c5a059] text-[#030a10] font-medium text-xs sm:text-sm tracking-[0.2em] uppercase shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_45px_rgba(212,175,55,0.5)] transition-all hover:scale-105 active:scale-95 flex items-center space-x-2"
        >
          <span>Continue to Maritime Add-ons</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
