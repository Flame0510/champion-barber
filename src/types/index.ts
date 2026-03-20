export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';

export interface Service {
  id: string;
  name: string;
  description: string;
  durationMinutes: number; // multiplo di 30
  price: number;
  active: boolean;
}

export interface TimeSlot {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  date: string;
  startTime: string;
  endTime: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  status: BookingStatus;
  createdAt: string;
}

export interface BusinessHours {
  day: number; // 0=domenica, 1=lunedì...6=sabato
  open: string; // HH:mm
  close: string; // HH:mm
  isOpen: boolean;
}

export interface AdminConfig {
  businessHours: BusinessHours[];
  closedDates: string[];
  slotDurationMinutes: number; // 30
}
