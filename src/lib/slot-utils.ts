import { TimeSlot, Booking, AdminConfig } from "@/types";
import { format, addMinutes, parse, isBefore, startOfDay, isSameDay } from "date-fns";

export function generateTimeSlots(
  date: string,
  config: AdminConfig,
  bookings: Booking[],
  serviceDuration: number
): TimeSlot[] {
  const dayOfWeek = parse(date, "yyyy-MM-dd", new Date()).getDay();
  const dayConfig = config.businessHours.find((h) => h.day === dayOfWeek);

  if (!dayConfig || !dayConfig.isOpen) return [];

  const slots: TimeSlot[] = [];
  let currentTime = parse(dayConfig.open, "HH:mm", new Date());
  const endTime = parse(dayConfig.close, "HH:mm", new Date());

  const slotDuration = config.slotDurationMinutes;

  while (isBefore(currentTime, endTime)) {
    const slotStartTime = format(currentTime, "HH:mm");
    const slotEndTime = format(addMinutes(currentTime, slotDuration), "HH:mm");

    // Check if current slot is within business hours and doesn't exceed closing
    if (isBefore(addMinutes(currentTime, slotDuration), addMinutes(endTime, 1))) {
      // Check if slot is available
      const isAvailable = !bookings.some((b) => {
        if (b.date !== date || b.status === "cancelled") return false;
        
        const bStart = parse(b.startTime, "HH:mm", new Date());
        const bEnd = parse(b.endTime, "HH:mm", new Date());
        const sStart = currentTime;
        const sEnd = addMinutes(currentTime, slotDuration);

        return (
          (isBefore(sStart, bEnd) && !isBefore(sEnd, bStart)) ||
          (isSameDay(sStart, bStart) && format(sStart, "HH:mm") === format(bStart, "HH:mm"))
        );
      });

      slots.push({
        id: `${date}-${slotStartTime}`,
        date,
        startTime: slotStartTime,
        endTime: slotEndTime,
        isAvailable,
      });
    }

    currentTime = addMinutes(currentTime, slotDuration);
  }

  // Filter slots based on service duration (multi-slot requirement)
  if (serviceDuration > slotDuration) {
    const requiredSlots = Math.ceil(serviceDuration / slotDuration);
    return slots.map((slot, index) => {
      if (!slot.isAvailable) return slot;

      // Check if subsequent slots are also available
      let allAvailable = true;
      for (let i = 0; i < requiredSlots; i++) {
        if (!slots[index + i]?.isAvailable) {
          allAvailable = false;
          break;
        }
        // Ensure they are contiguous
        if (i > 0) {
           const prevEnd = slots[index + i - 1].endTime;
           const currentStart = slots[index + i].startTime;
           if (prevEnd !== currentStart) {
             allAvailable = false;
             break;
           }
        }
      }

      return { ...slot, isAvailable: allAvailable };
    });
  }

  return slots;
}
