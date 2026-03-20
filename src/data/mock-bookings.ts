import { Booking } from "@/types";

export let mockBookings: Booking[] = [
  {
    id: 'b1',
    customerName: 'Salvatore Russo',
    customerEmail: 'salvo.russo@gmail.com',
    customerPhone: '3471234567',
    serviceId: '1',
    date: '2026-03-21',
    startTime: '09:00',
    endTime: '09:30',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  },
  {
    id: 'b2',
    customerName: 'Carmelo Motta',
    customerEmail: 'carmelo.motta@gmail.com',
    customerPhone: '3487654321',
    serviceId: '3',
    date: '2026-03-21',
    startTime: '10:00',
    endTime: '11:00',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  },
  {
    id: 'b3',
    customerName: 'Giuseppe Barbagallo',
    customerEmail: 'g.barbagallo@gmail.com',
    customerPhone: '3490001122',
    serviceId: '2',
    date: '2026-03-21',
    startTime: '11:30',
    endTime: '12:00',
    status: 'pending',
    createdAt: new Date().toISOString()
  },
  {
    id: 'b4',
    customerName: 'Marco Platania',
    customerEmail: 'm.platania@gmail.com',
    customerPhone: '3473334455',
    serviceId: '1',
    date: '2026-03-22',
    startTime: '14:00',
    endTime: '14:30',
    status: 'confirmed',
    createdAt: new Date().toISOString()
  },
  {
    id: 'b5',
    customerName: 'Luca Grasso',
    customerEmail: 'luca.grasso@gmail.com',
    customerPhone: '3456667788',
    serviceId: '4',
    date: '2026-03-22',
    startTime: '15:30',
    endTime: '16:00',
    status: 'pending',
    createdAt: new Date().toISOString()
  },
];

export const getBookings = () => mockBookings;

export const addBooking = (booking: Booking) => {
  mockBookings.push(booking);
};

export const updateBookingStatus = (id: string, status: Booking['status']) => {
  mockBookings = mockBookings.map(b => b.id === id ? { ...b, status } : b);
};
