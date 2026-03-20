"use client";

import { TimeSlot } from "@/types";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Info } from "lucide-react";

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
            className="h-[60px] rounded-2xl border border-white/5 relative overflow-hidden bg-purple-900/30 animate-pulse"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-purple-600/20 to-purple-900/30" />
          </div>
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="glass p-12 rounded-3xl text-center border-dashed border-white/10 flex flex-col items-center justify-center">
        <Info className="w-8 h-8 text-muted mb-4 opacity-50" />
        <p className="text-muted text-lg font-medium">Non ci sono orari disponibili per questo giorno.</p>
        <p className="text-muted/60 text-sm mt-1">Scegli una data differente dal calendario.</p>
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
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileTap={isAvailable ? { scale: 0.95 } : {}}
              disabled={!isAvailable}
              onClick={() => onSlotSelect(slot)}
              className={cn(
                "h-[60px] rounded-2xl flex flex-col items-center justify-center font-bold text-lg transition-all border relative",
                isSelected
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/30 z-10"
                  : isAvailable
                    ? "glass border-white/5 text-muted hover:border-primary/40 hover:text-white"
                    : "bg-white/5 border-transparent text-muted/30 cursor-not-allowed overflow-hidden"
              )}
            >
              <Clock className={cn(
                "w-3 h-3 mb-1",
                isSelected ? "text-white" : isAvailable ? "text-primary/60" : "text-muted/10"
              )} />
              {slot.startTime}
              {!isAvailable && (
                <div className="absolute inset-0 flex items-center justify-center -rotate-12 pointer-events-none">
                  <div className="w-full h-[1px] bg-muted/20" />
                </div>
              )}
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
