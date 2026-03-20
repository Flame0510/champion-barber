"use client";

import { useState } from "react";
import { format, addDays, startOfDay } from "date-fns";
import { it } from "date-fns/locale";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CalendarPickerProps {
  onDateSelect: (date: string) => void;
  selectedDate: string;
}

export const CalendarPicker = ({ onDateSelect, selectedDate }: CalendarPickerProps) => {
  const [activeDate, setActiveDate] = useState(selectedDate);
  const next14Days = Array.from({ length: 14 }).map((_, i) => addDays(startOfDay(new Date()), i));

  const handleSelect = (date: Date) => {
    const formatted = format(date, "yyyy-MM-dd");
    setActiveDate(formatted);
    onDateSelect(formatted);
  };

  return (
    <div className="flex gap-3 overflow-x-auto pb-6 -mx-4 px-4 no-scrollbar">
      {next14Days.map((date) => {
        const formatted = format(date, "yyyy-MM-dd");
        const isSelected = activeDate === formatted;
        const isToday = format(new Date(), "yyyy-MM-dd") === formatted;

        return (
          <motion.button
            key={formatted}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleSelect(date)}
            className={cn(
              "flex flex-col items-center justify-center min-w-[76px] h-[96px] rounded-sm transition-all border",
              isSelected
                ? "bg-primary border-primary text-white"
                : "bg-white/5 border-white/[0.06] text-white/50 hover:border-white/20 hover:text-white"
            )}
          >
            <span className="text-xs font-bold uppercase mb-1">
              {format(date, "EEE", { locale: it })}
            </span>
            <span className="text-2xl font-display font-black">
              {format(date, "d")}
            </span>
            {isToday && (
              <span className={cn(
                "w-1 h-1 rounded-full mt-1",
                isSelected ? "bg-white" : "bg-primary"
              )} />
            )}
          </motion.button>
        );
      })}
    </div>
  );
};
