'use client';

import React, { createContext, useContext, useState, useMemo, useEffect, ReactNode } from 'react';
import { ReservationFormData, RhythmType, SeatingZoneId, TableItem, SeatingZone, SpecialEvent } from './types';
import { RHYTHM_OPTIONS, SEATING_ZONES, TABLES_MAP, SPECIAL_EVENTS, CULINARY_ADDONS } from './mockData';
import { sounds } from './SoundEffects';

interface ReservationContextType {
  currentStep: number;
  formData: ReservationFormData;
  setFormData: React.Dispatch<React.SetStateAction<ReservationFormData>>;
  updateFormData: (data: Partial<ReservationFormData>) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  
  // Specific modifiers
  setRhythm: (rhythm: RhythmType) => void;
  setDate: (date: string) => void;
  setGuestCount: (count: number) => void;
  setTimeSlot: (time: string, isGolden: boolean) => void;
  setZoneId: (zone: SeatingZoneId) => void;
  setSelectedTableId: (tableId: string | null) => void;
  toggleAddon: (addonId: string, quantityDelta: number) => void;
  toggleDietary: (option: string) => void;
  
  // Derived state
  selectedZone: SeatingZone;
  selectedTable: TableItem | null;
  activeSpecialEvent: SpecialEvent | null;
  estimatedTotal: number;
  isStepValid: (step: number) => boolean;
  
  // Sound controls
  isSoundMuted: boolean;
  toggleSound: () => void;
  
  // Workflow
  isSubmitting: boolean;
  isConfirmed: boolean;
  submitReservation: () => Promise<void>;
  resetReservation: () => void;
}

const initialFormData: ReservationFormData = {
  rhythm: 'sunset-gathering',
  date: '2026-08-21',
  guestCount: 4,
  timeSlot: '18:00',
  isGoldenHour: true,
  zoneId: 'oceanfront-terrace',
  selectedTableId: 'T-02',
  selectedAddons: {
    'addon-caviar-welcome': 1,
  },
  dietaryPreferences: [],
  customDietaryNote: '',
  fullName: 'Alexander Vance',
  email: 'alexander.vance@lifestyle.luxury',
  phone: '+1 (555) 234-8900',
  countryCode: '+1',
  occasion: 'Casual Golden Hour Gathering',
  specialRequests: 'Would love an unobstructed view of the sunset and a quiet corner for table conversation.',
  vipConcierge: true,
  valetArrival: true,
  dockArrival: false,
  bookingReference: 'P88-ALM-8892',
  createdAt: new Date().toISOString(),
};

const ReservationContext = createContext<ReservationContextType | undefined>(undefined);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<ReservationFormData>(initialFormData);
  const [isSoundMuted, setIsSoundMuted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  // Sync sound mute setting with engine
  const toggleSound = () => {
    const nextState = !isSoundMuted;
    setIsSoundMuted(nextState);
    sounds.setMuted(nextState);
    if (!nextState) sounds.playClick();
  };

  const updateFormData = (updates: Partial<ReservationFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const setRhythm = (rhythm: RhythmType) => {
    sounds.playSelect();
    updateFormData({ rhythm });
  };

  const setDate = (date: string) => {
    sounds.playClick();
    updateFormData({ date });
  };

  const setGuestCount = (guestCount: number) => {
    sounds.playClick();
    updateFormData({ guestCount });
  };

  const setTimeSlot = (timeSlot: string, isGoldenHour: boolean) => {
    sounds.playSelect();
    updateFormData({ timeSlot, isGoldenHour });
  };

  const setZoneId = (zoneId: SeatingZoneId) => {
    sounds.playSelect();
    // Auto-select first available table in this zone or null
    const firstTable = TABLES_MAP.find((t) => t.zoneId === zoneId && t.isAvailable);
    updateFormData({ 
      zoneId, 
      selectedTableId: firstTable ? firstTable.id : null 
    });
  };

  const setSelectedTableId = (selectedTableId: string | null) => {
    sounds.playSelect();
    updateFormData({ selectedTableId });
  };

  const toggleAddon = (addonId: string, delta: number) => {
    sounds.playClick();
    setFormData((prev) => {
      const currentQty = prev.selectedAddons[addonId] || 0;
      const newQty = Math.max(0, currentQty + delta);
      const updated = { ...prev.selectedAddons };
      if (newQty === 0) {
        delete updated[addonId];
      } else {
        updated[addonId] = newQty;
      }
      return { ...prev, selectedAddons: updated };
    });
  };

  const toggleDietary = (option: string) => {
    sounds.playClick();
    setFormData((prev) => {
      const exists = prev.dietaryPreferences.includes(option);
      const dietaryPreferences = exists
        ? prev.dietaryPreferences.filter((item) => item !== option)
        : [...prev.dietaryPreferences, option];
      return { ...prev, dietaryPreferences };
    });
  };

  const selectedZone = useMemo(() => {
    return SEATING_ZONES.find((z) => z.id === formData.zoneId) || SEATING_ZONES[0];
  }, [formData.zoneId]);

  const selectedTable = useMemo(() => {
    if (!formData.selectedTableId) return null;
    return TABLES_MAP.find((t) => t.id === formData.selectedTableId) || null;
  }, [formData.selectedTableId]);

  const activeSpecialEvent = useMemo(() => {
    return SPECIAL_EVENTS.find((e) => e.date === formData.date) || null;
  }, [formData.date]);

  // Calculate estimated total based on minimum spend + addons
  const estimatedTotal = useMemo(() => {
    let total = 0;
    
    // Zone or table min spend
    const minSpendGuest = selectedZone.minSpendPerGuest || 50;
    const tableMinSpend = selectedTable?.minSpend || (minSpendGuest * formData.guestCount);
    total += tableMinSpend;

    // Addons
    Object.entries(formData.selectedAddons).forEach(([id, qty]) => {
      const item = CULINARY_ADDONS.find((a) => a.id === id);
      if (item) {
        total += item.price * qty;
      }
    });

    return total;
  }, [selectedZone, selectedTable, formData.guestCount, formData.selectedAddons]);

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!formData.rhythm && !!formData.date && formData.guestCount > 0;
      case 2:
        return !!formData.timeSlot;
      case 3:
        return !!formData.zoneId;
      case 4:
        return true; // Optional culinary selections
      case 5:
        return (
          formData.fullName.trim().length >= 2 &&
          formData.email.includes('@') &&
          formData.phone.trim().length >= 6
        );
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (currentStep < 6 && isStepValid(currentStep)) {
      sounds.playStep();
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      sounds.playClick();
      setCurrentStep((prev) => prev - 1);
    }
  };

  const goToStep = (step: number) => {
    if (step >= 1 && step <= 6) {
      sounds.playClick();
      setCurrentStep(step);
    }
  };

  const submitReservation = async () => {
    setIsSubmitting(true);
    sounds.playStep();

    // Generate random luxury reference code
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const bookingReference = `P88-ALM-${randomNum}`;

    await new Promise((resolve) => setTimeout(resolve, 1400));

    updateFormData({
      bookingReference,
      createdAt: new Date().toISOString(),
    });

    setIsSubmitting(false);
    setIsConfirmed(true);
    setCurrentStep(6);
    sounds.playSuccessChime();
  };

  const resetReservation = () => {
    setFormData({
      ...initialFormData,
      bookingReference: `P88-ALM-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    });
    setCurrentStep(1);
    setIsConfirmed(false);
    sounds.playClick();
  };

  return (
    <ReservationContext.Provider
      value={{
        currentStep,
        formData,
        setFormData,
        updateFormData,
        nextStep,
        prevStep,
        goToStep,
        setRhythm,
        setDate,
        setGuestCount,
        setTimeSlot,
        setZoneId,
        setSelectedTableId,
        toggleAddon,
        toggleDietary,
        selectedZone,
        selectedTable,
        activeSpecialEvent,
        estimatedTotal,
        isStepValid,
        isSoundMuted,
        toggleSound,
        isSubmitting,
        isConfirmed,
        submitReservation,
        resetReservation,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error('useReservation must be used within a ReservationProvider');
  }
  return context;
}
