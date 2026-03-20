"use client";

import { useState, useEffect } from "react";
import { mockServices } from "@/data/mock-services";
import { Service } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Scissors, 
  Clock, 
  Wallet, 
  Plus, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff,
  MoreVertical,
  Check,
  X,
  PlusCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setServices(mockServices);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="font-display font-black text-4xl text-white mb-2">CATALOGO SERVIZI</h1>
          <p className="text-muted font-medium">Gestisci i trattamenti offerti dalla barberia.</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white px-8 h-14 rounded-2xl font-black flex items-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20">
          <PlusCircle className="w-6 h-6" />
          AGGIUNGI SERVIZIO
        </button>
      </header>

      {/* Services Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "glass p-8 rounded-[40px] border border-white/5 flex flex-col justify-between group",
              !service.active && "opacity-60 grayscale-[0.4]"
            )}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center border border-primary/20">
                  <Scissors className="w-7 h-7 text-primary" />
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all">
                    <Edit2 className="w-5 h-5 text-muted" />
                  </button>
                  <button className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all text-red-400">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <h3 className="font-display font-black text-2xl text-white mb-3 group-hover:text-primary transition-colors">
                {service.name}
              </h3>
              <p className="text-muted font-medium text-sm leading-relaxed mb-8">
                {service.description}
              </p>
            </div>

            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
              <div className="flex gap-4">
                 <div className="flex items-center gap-1.5 text-xs font-black text-white/60">
                    <Clock className="w-4 h-4 text-primary" />
                    {service.durationMinutes} MIN
                 </div>
                 <div className="flex items-center gap-1.5 text-xs font-black text-white/60">
                    <Wallet className="w-4 h-4 text-primary" />
                    €{service.price}
                 </div>
              </div>

              <div className="flex items-center gap-2">
                 {service.active ? (
                   <span className="flex items-center gap-2 text-[10px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
                     <Eye className="w-3 h-3" />
                     ATTIVO
                   </span>
                 ) : (
                   <span className="flex items-center gap-2 text-[10px] font-black text-muted uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full border border-white/5">
                     <EyeOff className="w-3 h-3" />
                     NASCOSTO
                   </span>
                 )}
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
