"use client";

import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { PurpleGlow } from "@/components/shared/PurpleGlow";
import { motion } from "framer-motion";
import { CheckCircle2, Calendar, MapPin, Share2, Home } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

function SuccessContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl w-full"
    >
      <div className="card p-12 rounded-sm text-center">
        {/* Checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          className="w-20 h-20 bg-primary flex items-center justify-center mx-auto mb-10"
        >
          <CheckCircle2 className="w-10 h-10 text-white" />
        </motion.div>

        <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-6">
          PRENOTAZIONE CONFERMATA!
        </h1>
        <p className="text-white/50 text-lg mb-12">
          Il tuo appuntamento è confermato. Ti abbiamo inviato un&apos;email con tutti i dettagli.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 text-left">
          <div className="bg-white/5 p-6 rounded-sm border border-white/[0.06]">
            <Calendar className="w-5 h-5 text-primary mb-2" />
            <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">ID PRENOTAZIONE</span>
            <span className="text-white font-bold">{id}</span>
          </div>
          <div className="bg-white/5 p-6 rounded-sm border border-white/[0.06]">
            <MapPin className="w-5 h-5 text-primary mb-2" />
            <span className="text-white/40 text-xs font-bold uppercase tracking-widest block mb-1">DOVE</span>
            <span className="text-white font-bold">Via Etnea, Catania</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Home className="w-5 h-5" />
            Torna alla Home
          </Link>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Mio appuntamento da Champion Barber',
                  text: `Ho prenotato da Champion Barber! ID: ${id}`,
                  url: window.location.href,
                });
              }
            }}
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Share2 className="w-5 h-5" />
            Condividi
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function BookingSuccessPage() {
  return (
    <>
      <Navbar />
      <PurpleGlow />
      <main className="min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
        <Suspense fallback={<div className="text-white font-bold">Caricamento...</div>}>
          <SuccessContent />
        </Suspense>
      </main>
    </>
  );
}
