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
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl w-full"
    >
      <div className="glass p-12 rounded-[40px] text-center relative overflow-hidden">
        {/* Animated Checkmark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20, 
            delay: 0.2 
          }}
          className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl shadow-primary/40 relative z-10"
        >
          <CheckCircle2 className="w-12 h-12 text-white" />
        </motion.div>

        <h1 className="font-display font-black text-4xl md:text-5xl text-white mb-6 relative z-10">
          PRENOTAZIONE CONFERMATA!
        </h1>
        <p className="text-muted text-xl mb-12 relative z-10">
          Il tuo stile ti aspetta. Ti abbiamo inviato un&apos;email con tutti i dettagli del tuo appuntamento.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12 relative z-10 text-left">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
            <Calendar className="w-5 h-5 text-primary mb-2" />
            <span className="text-muted text-xs font-bold uppercase block">ID PRENOTAZIONE</span>
            <span className="text-white font-bold">{id}</span>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
            <MapPin className="w-5 h-5 text-primary mb-2" />
            <span className="text-muted text-xs font-bold uppercase block">POSIZIONE</span>
            <span className="text-white font-bold">Via Etnea, Catania</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
          <Link 
            href="/" 
            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Home className="w-5 h-5" />
            Torna alla Home
          </Link>
          <button 
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Mio appuntamento da Champion Barber',
                  text: `Ho prenotato un appuntamento da Champion Barber! ID: ${id}`,
                  url: window.location.href,
                })
              }
            }}
            className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-full font-bold flex items-center justify-center gap-2 transition-all"
          >
            <Share2 className="w-5 h-5" />
            Condividi
          </button>
        </div>
        
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-primary/10 blur-[100px] rounded-full" />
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
