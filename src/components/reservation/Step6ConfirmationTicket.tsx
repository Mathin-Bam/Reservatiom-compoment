'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  Sparkles, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  QrCode, 
  Download, 
  Share2, 
  Compass, 
  Waves, 
  Phone, 
  RotateCcw,
  ShieldCheck,
  Wine
} from 'lucide-react';
import { useReservation } from './ReservationContext';

export function Step6ConfirmationTicket() {
  const { formData, selectedZone, selectedTable, activeSpecialEvent, resetReservation } = useReservation();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [copied, setCopied] = useState(false);

  // Trigger celebration golden confetti on mount
  useEffect(() => {
    const end = Date.now() + 1.2 * 1000;
    const colors = ['#d4af37', '#f3e5ab', '#38bdf8', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  }, []);

  // 3D Card tilt effect on mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  // Generate downloadable Calendar ICS file
  const handleDownloadCalendar = () => {
    const [year, month, day] = formData.date.split('-');
    const [hour, minute] = formData.timeSlot.split(':');
    const startIso = `${year}${month}${day}T${hour}${minute}00`;
    const endHour = String(parseInt(hour, 10) + 2).padStart(2, '0');
    const endIso = `${year}${month}${day}T${endHour}${minute}00`;

    const icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Pier88 Coast//Reservation//EN',
      'BEGIN:VEVENT',
      `SUMMARY:Pier88 Coast Reservation - ${selectedZone.name}`,
      `DESCRIPTION:Reservation for ${formData.fullName} (${formData.guestCount} Guests) at Pier88 Coast Almaza Bay. Booking Ref: ${formData.bookingReference}`,
      `LOCATION:Pier88 Coast, Almaza Bay, Mediterranean Shore, Egypt`,
      `DTSTART:${startIso}`,
      `DTEND:${endIso}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `Pier88-Reservation-${formData.bookingReference}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Share itinerary to WhatsApp
  const handleShareWhatsApp = () => {
    const text = `🌊 My reservation at Pier88 Coast Almaza Bay is confirmed!\n\n📅 Date: ${formData.date}\n⏰ Time: ${formData.timeSlot}\n📍 Zone: ${selectedZone.name} (Table ${selectedTable?.number || 'Reserved'})\n👥 Party: ${formData.guestCount} Guests\n🔖 Ref: ${formData.bookingReference}\n\nMeet me by the water! https://pier88coast.com/`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(formData.bookingReference);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-10 max-w-4xl mx-auto"
    >
      {/* Header Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#10b981]/15 border border-[#10b981]/30 text-xs font-mono text-[#10b981] uppercase tracking-wider">
          <CheckCircle2 className="w-4 h-4" />
          <span>Table Guaranteed by the Waves</span>
        </div>
        
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#fff2cc]">
          Your Table Awaits by the Waves
        </h2>
        <p className="text-xs sm:text-sm text-[#94a3b8] max-w-md mx-auto font-light">
          A confirmation SMS & email have been dispatched. Present this digital boarding pass upon arrival at Almaza Bay.
        </p>
      </div>

      {/* Luxury Holographic Guest Pass Card */}
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-3xl overflow-hidden border border-[#d4af37]/40 bg-gradient-to-b from-[#0e2438] via-[#081523] to-[#040b12] p-6 sm:p-10 shadow-[0_0_50px_rgba(212,175,55,0.25)] transition-transform duration-200 ease-out select-none"
      >
        {/* Holographic Shimmer Highlight */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#d4af37]/10 to-transparent opacity-60 pointer-events-none animate-shimmer" />

        {/* Card Top Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 relative z-10">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-editorial text-2xl sm:text-3xl tracking-[0.25em] text-[#fff2cc] font-medium">
                PIER 88
              </span>
              <span className="text-[10px] tracking-widest font-mono text-[#d4af37] uppercase bg-[#d4af37]/15 px-2 py-0.5 rounded border border-[#d4af37]/30">
                COAST VIP PASS
              </span>
            </div>
            <div className="text-[11px] font-mono text-[#94a3b8] tracking-widest uppercase mt-0.5">
              Almaza Bay • 31.0624° N, 27.5186° E
            </div>
          </div>

          {/* Booking Ref Badge */}
          <div
            onClick={handleCopyCode}
            className="cursor-pointer group flex items-center space-x-3 px-4 py-2 rounded-2xl bg-[#040e18] border border-[#d4af37]/40 hover:border-[#d4af37] transition-all self-start sm:self-auto"
          >
            <div>
              <div className="text-[9px] font-mono uppercase text-[#94a3b8]">Booking Reference</div>
              <div className="text-sm font-mono font-bold text-[#d4af37] tracking-wider">
                {formData.bookingReference}
              </div>
            </div>
            <span className="text-[10px] font-mono text-[#38bdf8] group-hover:underline">
              {copied ? 'Copied!' : 'Copy'}
            </span>
          </div>
        </div>

        {/* Ticket Body Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-b border-white/10 relative z-10">
          <div>
            <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase text-[#94a3b8] mb-1">
              <Calendar className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Date</span>
            </div>
            <div className="font-editorial text-xl sm:text-2xl text-[#fff2cc]">
              {new Date(formData.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </div>
            <div className="text-[10px] font-mono text-[#cbd5e1]">{formData.date}</div>
          </div>

          <div>
            <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase text-[#94a3b8] mb-1">
              <Clock className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Time Slot</span>
            </div>
            <div className="font-editorial text-xl sm:text-2xl text-[#d4af37]">
              {formData.timeSlot}
            </div>
            <div className="text-[10px] font-mono text-[#f59e0b]">
              {formData.isGoldenHour ? 'Golden Hour Sunset' : 'Seaside Service'}
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase text-[#94a3b8] mb-1">
              <Users className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Party Size</span>
            </div>
            <div className="font-editorial text-xl sm:text-2xl text-[#fff2cc]">
              {formData.guestCount} Guests
            </div>
            <div className="text-[10px] font-mono text-[#cbd5e1]">{formData.fullName}</div>
          </div>

          <div>
            <div className="flex items-center space-x-1.5 text-[10px] font-mono uppercase text-[#94a3b8] mb-1">
              <MapPin className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Allocated Table</span>
            </div>
            <div className="font-editorial text-xl sm:text-2xl text-[#fff2cc]">
              {selectedTable ? `Table ${selectedTable.number}` : 'Terrace Host'}
            </div>
            <div className="text-[10px] font-mono text-[#38bdf8] truncate">{selectedZone.name}</div>
          </div>
        </div>

        {/* Bottom Details & QR Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-6 relative z-10">
          <div className="space-y-2 text-left w-full md:w-auto">
            <div className="flex items-center space-x-2 text-xs font-mono text-[#d4af37]">
              <ShieldCheck className="w-4 h-4" />
              <span>VIP Services Active:</span>
            </div>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono text-[#cbd5e1]">
              {formData.valetArrival && (
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                  ✓ Valet Gate Access
                </span>
              )}
              {formData.dockArrival && (
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                  ✓ Yacht Marina Tender
                </span>
              )}
              {formData.vipConcierge && (
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                  ✓ WhatsApp Butler Line
                </span>
              )}
              {activeSpecialEvent && (
                <span className="px-2.5 py-1 rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/40 text-[#f59e0b]">
                  ★ {activeSpecialEvent.title}
                </span>
              )}
            </div>
          </div>

          {/* Holographic QR Code Box */}
          <div className="flex items-center space-x-4 p-3 rounded-2xl bg-[#030a10] border border-[#d4af37]/30 self-end md:self-auto">
            <div className="w-14 h-14 bg-white p-1 rounded-xl flex items-center justify-center">
              {/* SVG QR Code Simulation */}
              <svg viewBox="0 0 24 24" className="w-full h-full text-[#030a10] fill-current">
                <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 2h2v2h-2v-2zm-4-4h2v2h-2v-2zm2 4h2v4h-2v-4zm2-2h4v2h-4v-2zm-4 4h4v2h-4v-2zM5 5h2v2H5V5zm12 0h2v2h-2V5zM5 17h2v2H5v-2z" />
              </svg>
            </div>
            <div className="text-left font-mono">
              <div className="text-[9px] uppercase text-[#94a3b8]">Digital Pass</div>
              <div className="text-xs font-bold text-[#fff2cc]">SCAN AT GATE</div>
              <div className="text-[9px] text-[#10b981]">● Validated</div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <button
          type="button"
          onClick={handleDownloadCalendar}
          className="px-6 py-3.5 rounded-full bg-[#0a1f33] hover:bg-[#102e4c] border border-[#d4af37]/30 text-xs font-mono tracking-wider uppercase text-[#fff2cc] hover:text-[#d4af37] transition-all flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Add to Apple / Google Calendar (.ics)</span>
        </button>

        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="px-6 py-3.5 rounded-full bg-[#10b981]/20 hover:bg-[#10b981]/30 border border-[#10b981]/40 text-xs font-mono tracking-wider uppercase text-[#10b981] transition-all flex items-center space-x-2"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Pass on WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={resetReservation}
          className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-mono tracking-wider uppercase text-[#94a3b8] hover:text-white transition-all flex items-center space-x-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Book Another Table</span>
        </button>
      </div>
    </motion.div>
  );
}
