"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { mockServices } from "@/data/mock-services";
import { mockConfig } from "@/data/mock-config";
import { getBookings } from "@/data/mock-bookings";
import { generateTimeSlots } from "@/lib/slot-utils";
import { TimeSlot, Service } from "@/types";
import { CalendarPicker } from "@/components/booking/CalendarPicker";
import { TimeSlotGrid } from "@/components/booking/TimeSlotGrid";
import { Navbar } from "@/components/shared/Navbar";
import { PurpleGlow } from "@/components/shared/PurpleGlow";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function SlotSelectionPage() {
  const { serviceId } = useParams();
  const router = useRouter();
  
  const service = mockServices.find(s => s.id === serviceId);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!service) return;

    setLoading(true);
    // Simulate brief loading
    const timer = setTimeout(() => {
      const availableSlots = generateTimeSlots(
        selectedDate,
        mockConfig,
        getBookings(),
        service.durationMinutes
      );
      setSlots(availableSlots);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [selectedDate, service]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-black mb-4">Servizio non trovato</h1>
          <Link href="/booking" className="text-primary hover:underline">Torna ai servizi</Link>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    if (selectedSlot) {
      router.push(`/booking/${serviceId}/confirm?date=${selectedDate}&slot=${selectedSlot.startTime}`);
    }
  };

  return (
    <>
      <Navbar />
      <PurpleGlow />
      <main className="pt-32 pb-32 px-4 max-w-7xl mx-auto">
        <Link 
          href="/booking" 
          className="inline-flex items-center gap-2 text-muted hover:text-white transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Indietro ai servizi
        </Link>

        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-2">
              QUANDO VUOI VENIRE?
            </h1>
            <p className="text-muted text-lg font-medium">
              Prenotazione per: <span className="text-primary">{service.name}</span> ({service.durationMinutes} min)
            </p>
          </motion.div>
        </header>

        <div className="mb-12">
          <h3 className="font-display font-bold text-xl mb-6 text-white uppercase tracking-wider">
            1. Scegli il giorno
          </h3>
          <CalendarPicker 
            selectedDate={selectedDate} 
            onDateSelect={(date) => {
              setSelectedDate(date);
              setSelectedSlot(null);
            }} 
          />
        </div>

        <div>
          <h3 className="font-display font-bold text-xl mb-6 text-white uppercase tracking-wider">
            2. Seleziona l&apos;orario
          </h3>
          <TimeSlotGrid 
            slots={slots} 
            loading={loading}
            selectedSlotId={selectedSlot?.id || null} 
            onSlotSelect={setSelectedSlot} 
          />
        </div>

        {/* Sticky CTA Bottom */}
        <AnimatePresence>
          {selectedSlot && (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed bottom-0 left-0 w-full p-4 md:p-8 flex items-center justify-center z-50 bg-gradient-to-t from-background to-transparent"
            >
              <button
                onClick={handleNext}
                className="bg-primary hover:bg-primary/90 text-white w-full max-w-md h-16 rounded-3xl flex items-center justify-between px-8 text-lg font-bold shadow-2xl shadow-primary/40 group overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span>PROCEDI ALLA CONFERMA</span>
                <div className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                  <span className="text-white/60 text-sm font-medium">Ore {selectedSlot.startTime}</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}
