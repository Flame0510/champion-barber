import { Navbar } from "@/components/shared/Navbar";
import Link from "next/link";
import { Scissors, Clock, MapPin, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto overflow-hidden">
        {/* Hero Section */}
        <section className="relative text-center mb-24">
          <h1 className="font-display font-black text-6xl md:text-8xl leading-tight mb-6 text-white uppercase">
            IL TUO STILE, A CATANIA.
          </h1>
          <p className="text-muted text-xl md:text-2xl max-w-2xl mx-auto mb-10 font-medium">
            Da Champion non vieni solo a tagliarti i capelli. Vieni a sentirti a posto. Tecnica vera, mani sicure, nessuna fretta.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/booking"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20"
            >
              PRENOTA ORA
            </Link>
            <Link 
              href="#servizi"
              className="px-8 py-4 rounded-xl text-lg font-bold border border-white/10 hover:bg-white/5 transition-all"
            >
              SCOPRI I SERVIZI
            </Link>
          </div>
        </section>

        {/* Info Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          <div className="bg-white/5 border border-white/10 p-8 rounded-xl group hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Clock className="text-primary w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2 text-white uppercase tracking-tight">QUANDO VUOI (QUASI)</h3>
            <p className="text-muted">Dal lunedì al venerdì fino alle 19:00, il sabato fino alle 13:00. Prenota in anticipo — i posti si riempiono.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-xl group hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="text-primary w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2 text-white uppercase tracking-tight">NEL CUORE DI CATANIA</h3>
            <p className="text-muted">Siamo in centro. Niente traffico inutile, niente parcheggio impossibile. Ci trovi, e quando ci trovi, torni.</p>
          </div>
          <div className="bg-white/5 border border-white/10 p-8 rounded-xl group hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Star className="text-primary w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2 text-white uppercase tracking-tight">LAVORIAMO BENE. PUNTO.</h3>
            <p className="text-muted">Prodotti selezionati, tagli precisi, barbe curate. Non promettiamo lusso — promettiamo che esci soddisfatto.</p>
          </div>
        </section>
      </main>
    </>
  );
}
