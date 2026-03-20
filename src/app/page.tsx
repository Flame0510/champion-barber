import { Navbar } from "@/components/shared/Navbar";
import { PurpleGlow } from "@/components/shared/PurpleGlow";
import Link from "next/link";
import { Scissors, Clock, MapPin, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <PurpleGlow />
      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto overflow-hidden">
        {/* Hero Section */}
        <section className="relative text-center mb-24">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 blur-[80px] rounded-full -z-10" />
          <h1 className="font-display font-black text-6xl md:text-8xl leading-tight mb-6 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
            DOMINA IL TUO STILE
          </h1>
          <p className="text-muted text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-medium">
            La barberia premium a Catania per il gentleman moderno.
            Esperienza, tecnica e finiture impeccabili.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/booking"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
            >
              PRENOTA ORA
            </Link>
            <Link 
              href="#servizi"
              className="px-8 py-4 rounded-full text-lg font-bold border border-white/10 hover:bg-white/5 transition-all"
            >
              SCOPRI I SERVIZI
            </Link>
          </div>
        </section>

        {/* Info Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <div className="glass p-8 rounded-3xl group hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Clock className="text-primary w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2 text-white">ORARI FLESSIBILI</h3>
            <p className="text-muted">Dal Lunedì al Venerdì fino alle 19:00. Il Sabato fino alle 13:00.</p>
          </div>
          <div className="glass p-8 rounded-3xl group hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="text-primary w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2 text-white">POSIZIONE CENTRALE</h3>
            <p className="text-muted">Ci trovi nel cuore di Catania, in un ambiente elegante e riservato.</p>
          </div>
          <div className="glass p-8 rounded-3xl group hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Star className="text-primary w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2 text-white">QUALITÀ PREMIUM</h3>
            <p className="text-muted">Utilizziamo solo i migliori prodotti internazionali per la cura maschile.</p>
          </div>
        </section>
      </main>
    </>
  );
}
