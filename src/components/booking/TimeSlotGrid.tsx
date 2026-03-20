"use client";

import { TimeSlot } from "@/types";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Info } from "lucide-react";

interface TimeSlotGridProps {
  slots: TimeSlot[];
  onSlotSelect: (slot: TimeSlot) => void;
  selectedSlotId: string | null;
  loading?: boolean;
}

export const TimeSlotGrid = ({ slots, onSlotSelect, selectedSlotId, loading }: TimeSlotGridProps) => {
  if (loading) {
    return (
      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="h-[60px] rounded-sm border border-white/[0.06] bg-white/5 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="card p-12 rounded-sm text-center border border-dashed border-white/10 flex flex-col items-center justify-center">
        <Info className="w-8 h-8 text-white/20 mb-4" />
        <p className="text-white/50 text-lg font-medium">Non ci sono orari disponibili per questo giorno.</p>
        <p className="text-white/30 text-sm mt-1">Scegli una data differente dal calendario.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      <AnimatePresence mode="popLayout">
        {slots.map((slot) => {
          const isSelected = selectedSlotId === slot.id;
          const isAvailable = slot.isAvailable;

          return (
            <motion.button
              key={slot.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileTap={isAvailable ? { scale: 0.97 } : {}}
              disabled={!isAvailable}
              onClick={() => onSlotSelect(slot)}
              className={cn(
                "h-[60px] rounded-sm flex items-center justify-center font-bold text-lg transition-all border relative",
                isSelected
                  ? "bg-primary border-primary text-white"
                  : isAvailable
                    ? "bg-white/5 border-white/[0.06] text-white/50 hover:border-white/20 hover:text-white"
                    : "bg-transparent border-white/[0.04] text-white/20 cursor-not-allowed overflow-hidden"
              )}
            >
              {slot.startTime}
              {!isAvailable && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-full h-[1px] bg-white/10 -rotate-12" />
                </div>
              )}
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
