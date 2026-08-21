'use client';

import React from 'react';
import { ReservationProvider } from '@/components/reservation/ReservationContext';
import { Pier88Background } from '@/components/reservation/Pier88Background';
import { ReservationNavbar } from '@/components/reservation/ReservationNavbar';
import { EditorialHero } from '@/components/reservation/EditorialHero';
import { ReservationContainer } from '@/components/reservation/ReservationContainer';
import { EditorialMenuHighlight, EditorialSpacesShowcase, EditorialFooter } from '@/components/reservation/EditorialSections';

export default function Home() {
  const scrollToReservation = () => {
    const el = document.getElementById('reservation-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <ReservationProvider>
      <main className="relative min-h-screen bg-[#030a10] text-[#f8fafc] overflow-x-hidden selection:bg-[#d4af37]/30 selection:text-[#fff2cc]">
        {/* Animated Coastal Waves & Ambient Lights Background */}
        <Pier88Background />

        {/* Brand Editorial Navigation Bar */}
        <ReservationNavbar 
          onScrollToWorkflow={scrollToReservation}
        />

        {/* Editorial Storytelling Hero matching pier88coast.com */}
        <EditorialHero 
          onStartReservation={scrollToReservation}
        />

        {/* The Production-Ready Animated Reservation Workflow Component */}
        <ReservationContainer />

        {/* Editorial Menu Showcase */}
        <EditorialMenuHighlight 
          onReserve={scrollToReservation}
        />

        {/* Spaces & Atmosphere Gallery */}
        <EditorialSpacesShowcase />

        {/* Editorial Brand Footer */}
        <EditorialFooter />
      </main>
    </ReservationProvider>
  );
}

