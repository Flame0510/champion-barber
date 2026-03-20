"use server";

import { Booking, BookingStatus } from "@/types";
import { addBooking, getBookings } from "@/data/mock-bookings";
import { revalidatePath } from "next/cache";

export async function createBooking(formData: {
  serviceId: string;
  date: string;
  startTime: string;
  endTime: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}) {
  const newBooking: Booking = {
    id: Math.random().toString(36).substring(2, 11),
    ...formData,
    status: 'confirmed' as BookingStatus,
    createdAt: new Date().toISOString(),
  };

  addBooking(newBooking);
  
  // In a real app we'd trigger Resend here
  console.log("Booking created:", newBooking);
  
  revalidatePath("/admin/bookings");
  return { success: true, bookingId: newBooking.id };
}
