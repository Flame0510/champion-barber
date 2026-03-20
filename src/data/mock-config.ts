import { AdminConfig } from "@/types";

export const mockConfig: AdminConfig = {
  businessHours: [
    { day: 1, open: "09:00", close: "19:00", isOpen: true }, // Lunedì
    { day: 2, open: "09:00", close: "19:00", isOpen: true }, // Martedì
    { day: 3, open: "09:00", close: "19:00", isOpen: true }, // Mercoledì
    { day: 4, open: "09:00", close: "19:00", isOpen: true }, // Giovedì
    { day: 5, open: "09:00", close: "19:00", isOpen: true }, // Venerdì
    { day: 6, open: "09:00", close: "13:00", isOpen: true }, // Sabato
    { day: 0, open: "00:00", close: "00:00", isOpen: false }, // Domenica
  ],
  closedDates: [],
  slotDurationMinutes: 30,
};
