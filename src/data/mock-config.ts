import { AdminConfig } from "@/types";

export const mockConfig: AdminConfig = {
  businessHours: [
    { day: 1, open: "00:00", close: "00:00", isOpen: false }, // Lunedì: chiuso
    { day: 2, open: "09:00", close: "20:00", isOpen: true }, // Martedì
    { day: 3, open: "09:00", close: "20:00", isOpen: true }, // Mercoledì
    { day: 4, open: "09:00", close: "20:00", isOpen: true }, // Giovedì
    { day: 5, open: "09:00", close: "20:00", isOpen: true }, // Venerdì
    { day: 6, open: "09:00", close: "20:00", isOpen: true }, // Sabato
    { day: 0, open: "10:00", close: "14:00", isOpen: true }, // Domenica
  ],
  closedDates: [],
  slotDurationMinutes: 30,
};
