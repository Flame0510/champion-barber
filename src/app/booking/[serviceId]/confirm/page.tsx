"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { mockServices } from "@/data/mock-services";
import { createBooking } from "@/lib/actions/booking";
import { Navbar } from "@/components/shared/Navbar";
import { PurpleGlow } from "@/components/shared/PurpleGlow";
import { motion, AnimatePresence } from "framer-motion";
import { format, parse, addMinutes } from "date-fns";
import { it } from "date-fns/locale";
import { Calendar, Clock, User, Phone, Mail, Scissors, CreditCard, ChevronLeft, Loader2 } from "lucide-react";
import Link from "next/link";

const bookingSchema = z.object({
  customerName: z.string().min(2, "Inserisci il tuo nome completo"),
  customerEmail: z.string().email("Inserisci un'email valida"),
  customerPhone: z.string().min(8, "Inserisci un numero di telefono valido"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

function ConfirmForm() {
  const { serviceId } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const dateStr = searchParams.get("date");
  const startTimeStr = searchParams.get("slot");

  const service = mockServices.find(s => s.id === serviceId);

  const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  if (!service || !dateStr || !startTimeStr) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-display font-black mb-4">Dati mancanti</h1>
          <Link href="/booking" className="text-primary hover:underline">Torna alla selezione</Link>
        </div>
      </div>
    );
  }

  const date = parse(dateStr, "yyyy-MM-dd", new Date());
  const endTimeStr = format(addMinutes(parse(startTimeStr, "HH:mm", new Date()), service.durationMinutes), "HH:mm");

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    try {
      const result = await createBooking({
        serviceId: service.id,
        date: dateStr,
        startTime: startTimeStr,
        endTime: endTimeStr,
        ...data,
      });

      if (result.success) {
        setShowSuccessToast(true);
        setTimeout(() => {
          router.push(`/booking/success?id=${result.bookingId}`);
        }, 1500);
      }
    } catch (error) {
      console.error(error);
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Toast Success */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-8 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
          >
            <div className="bg-green-600 text-white px-6 py-4 rounded-sm shadow-xl flex items-center gap-3 border border-green-500/30 pointer-events-auto">
              <span>✅</span>
              <p className="font-bold">Prenotazione confermata! Ti abbiamo inviato un&apos;email di riepilogo.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Booking Summary */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card p-8 rounded-sm sticky top-24"
          >
            <h3 className="font-display font-bold text-2xl text-white mb-6">IL TUO RIEPILOGO</h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Scissors className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest block">Servizio</span>
                  <span className="text-white text-lg font-bold">{service.name}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Calendar className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest block">Data</span>
                  <span className="text-white text-lg font-bold capitalize">{format(date, "EEEE d MMMM", { locale: it })}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <span className="text-white/40 text-xs font-bold uppercase tracking-widest block">Orario</span>
                  <span className="text-white text-lg font-bold">Dalle {startTimeStr} alle {endTimeStr}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-white/50 font-medium">Prezzo stimato</span>
                <span className="text-primary text-3xl font-display font-black">€{service.price}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card p-8 rounded-sm"
          >
            <h3 className="font-display font-bold text-2xl text-white mb-8">I TUOI DATI</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-2">Nome Completo</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                  <input
                    {...register("customerName")}
                    className="w-full h-14 bg-white/5 border border-white/[0.08] rounded-sm px-12 focus:border-primary outline-none transition-colors font-medium"
                    placeholder="es: Mario Rossi"
                  />
                </div>
                {errors.customerName && <p className="text-red-400 text-xs mt-2 font-bold">{errors.customerName.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                    <input
                      {...register("customerEmail")}
                      className="w-full h-14 bg-white/5 border border-white/[0.08] rounded-sm px-12 focus:border-primary outline-none transition-colors font-medium"
                      placeholder="es: mario@email.it"
                    />
                  </div>
                  {errors.customerEmail && <p className="text-red-400 text-xs mt-2 font-bold">{errors.customerEmail.message}</p>}
                </div>
                <div>
                  <label className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-2">Telefono</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                    <input
                      {...register("customerPhone")}
                      className="w-full h-14 bg-white/5 border border-white/[0.08] rounded-sm px-12 focus:border-primary outline-none transition-colors font-medium"
                      placeholder="es: +39 333..."
                    />
                  </div>
                  {errors.customerPhone && <p className="text-red-400 text-xs mt-2 font-bold">{errors.customerPhone.message}</p>}
                </div>
              </div>

              <div className="pt-8">
                <button
                  disabled={isSubmitting}
                  className="w-full h-16 bg-primary hover:bg-primary/90 text-white rounded-sm flex items-center justify-center gap-3 text-lg font-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      <CreditCard className="w-6 h-6" />
                      PRENOTA ORA
                    </>
                  )}
                </button>
                <p className="text-center text-white/30 text-xs mt-6 px-4">
                  Pagherai direttamente in barberia dopo il trattamento.
                  Potrai cancellare fino a 2 ore prima.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default function BookingConfirmPage() {
  const { serviceId } = useParams();

  return (
    <>
      <Navbar />
      <PurpleGlow />
      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
        <Link
          href={`/booking/${serviceId}`}
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8"
        >
          <ChevronLeft className="w-4 h-4" />
          Indietro all&apos;orario
        </Link>

        <header className="mb-12">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="font-display font-black text-4xl md:text-5xl text-white mb-2"
          >
            CONFERMA IL TUO APPUNTAMENTO
          </motion.h1>
        </header>

        <Suspense fallback={<div className="text-white">Caricamento...</div>}>
          <ConfirmForm />
        </Suspense>
      </main>
    </>
  );
}
