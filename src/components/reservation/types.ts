export type RhythmType = 
  | 'beach-mornings' 
  | 'long-lunches' 
  | 'sunset-gathering' 
  | 'evening-waves' 
  | 'night-unfolds';

export interface RhythmOption {
  id: RhythmType;
  title: string;
  subtitle: string;
  tagline: string;
  timeRange: string;
  recommendedFor: string;
  icon: string;
  badge?: string;
  gradient: string;
  image: string;
}

export type SeatingZoneId = 
  | 'oceanfront-terrace' 
  | 'coastal-edge' 
  | 'sunset-cabana' 
  | 'maritime-counter' 
  | 'central-solarium';

export interface SeatingZone {
  id: SeatingZoneId;
  name: string;
  tagline: string;
  description: string;
  distanceToWaves: string;
  vibe: string;
  minSpendPerGuest?: number;
  availableTablesCount: number;
  badge?: string;
  image: string;
  accentColor: string;
}

export interface TableItem {
  id: string;
  number: string;
  zoneId: SeatingZoneId;
  capacity: number;
  isAvailable: boolean;
  isPremium?: boolean;
  minSpend?: number;
  features: string[];
  x: number; // percentage in floor plan
  y: number; // percentage in floor plan
  shape: 'round' | 'rectangle' | 'booth' | 'cabana';
  width: number;
  height: number;
}

export interface TimeSlot {
  time: string;
  period: 'afternoon' | 'sunset' | 'twilight' | 'late-night';
  isGoldenHour?: boolean;
  isAvailable: boolean;
  remainingTables: number;
  highlightText?: string;
}

export interface SpecialEvent {
  date: string; // YYYY-MM-DD
  title: string;
  series: string;
  description: string;
  performer?: string;
  requiresReservation: boolean;
  badgeColor: string;
}

export interface CulinaryAddon {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: number;
  category: 'welcome' | 'signature' | 'wine' | 'celebration';
  image: string;
  badge?: string;
  serves?: string;
}

export interface ReservationFormData {
  // Step 1
  rhythm: RhythmType;
  date: string; // YYYY-MM-DD
  guestCount: number;
  
  // Step 2
  timeSlot: string;
  isGoldenHour: boolean;
  
  // Step 3
  zoneId: SeatingZoneId;
  selectedTableId: string | null;
  
  // Step 4
  selectedAddons: { [addonId: string]: number }; // addonId -> quantity
  dietaryPreferences: string[];
  customDietaryNote: string;
  
  // Step 5
  fullName: string;
  email: string;
  phone: string;
  countryCode: string;
  occasion: string;
  specialRequests: string;
  vipConcierge: boolean;
  valetArrival: boolean;
  dockArrival: boolean;
  
  // Confirmation state
  bookingReference: string;
  createdAt: string;
}

export interface SoundSettings {
  muted: boolean;
  volume: number;
}
