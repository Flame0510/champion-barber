import { Booking } from "@/types";

export let mockBookings: Booking[] = [
  {
    id: "b1",
    serviceId: "1",
    date: "2026-03-21",
    startTime: "09:00",
    endTime: "09:30",
    customerName: "Marco Rossi",
    customerEmail: "marco@example.com",
    customerPhone: "3331234567",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "b2",
    serviceId: "3",
    date: "2026-03-21",
    startTime: "10:00",
    endTime: "11:00",
    customerName: "Luca Verdi",
    customerEmail: "luca@example.com",
    customerPhone: "3339876543",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "b3",
    serviceId: "2",
    date: "2026-03-21",
    startTime: "11:30",
    endTime: "12:00",
    customerName: "Giuseppe Bianchi",
    customerEmail: "giuseppe@example.com",
    customerPhone: "3330001122",
    status: "pending",
    createdAt: new Date().toISOString(),
  },
  {
    id: "b4",
    serviceId: "1",
    date: "2026-03-22",
    startTime: "15:00",
    endTime: "15:30",
    customerName: "Francesco Neri",
    customerEmail: "francesco@example.com",
    customerPhone: "3332223344",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "b5",
    serviceId: "4",
    date: "2026-03-22",
    startTime: "16:00",
    endTime: "16:30",
    customerName: "Antonio Bruni",
    customerEmail: "antonio@example.com",
    customerPhone: "3334445566",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
];

export const getBookings = () => mockBookings;

export const addBooking = (booking: Booking) => {
  mockBookings.push(booking);
};

export const updateBookingStatus = (id: string, status: Booking['status']) => {
  mockBookings = mockBookings.map(b => b.id === id ? { ...b, status } : b);
};
