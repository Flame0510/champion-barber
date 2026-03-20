"use client";

import { useState, useEffect } from "react";
import { mockConfig } from "@/data/mock-config";
import { AdminConfig, BusinessHours } from "@/types";
import { motion } from "framer-motion";
import { 
  Clock, 
  Calendar, 
  Save, 
  AlertCircle, 
  CheckCircle2, 
  ChevronRight,
  Shield,
  Bell,
  Mail,
  Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminSettingsPage() {
  const [config, setConfig] = useState<AdminConfig>(mockConfig);
  const [mounted, setMounted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const daysOfWeek = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];

  const handleToggleDay = (dayIndex: number) => {
    const newHours = [...config.businessHours];
    newHours[dayIndex].isOpen = !newHours[dayIndex].isOpen;
    setConfig({ ...config, businessHours: newHours });
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 800);
  };

  return (
    <div className="space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="font-display font-black text-4xl text-white mb-2">IMPOSTAZIONI</h1>
          <p className="text-muted font-medium">Configura gli orari di apertura e le preferenze del sistema.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-primary hover:bg-primary/90 text-white px-8 h-14 rounded-2xl font-black flex items-center gap-3 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 disabled:opacity-50"
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Save className="w-6 h-6" />
          )}
          SALVA MODIFICHE
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Orari di Apertura */}
        <section className="lg:col-span-8 space-y-6">
           <div className="glass rounded-[40px] p-8 border border-white/5">
             <h3 className="font-display font-black text-2xl text-white mb-10 flex items-center gap-3">
               <Clock className="w-6 h-6 text-primary" />
               ORARI DI APERTURA
             </h3>

             <div className="space-y-4">
                {config.businessHours.map((day, i) => (
                  <div key={day.day} className={cn(
                    "flex flex-col sm:flex-row items-center justify-between p-6 rounded-3xl transition-all border",
                    day.isOpen ? "bg-white/5 border-white/5" : "bg-white/2 opacity-40 border-transparent grayscale-[0.5]"
                  )}>
                    <div className="flex items-center gap-6 w-full sm:w-auto mb-4 sm:mb-0">
                      <div className="flex flex-col">
                        <span className="font-black text-white text-lg">{daysOfWeek[day.day]}</span>
                        <span className={cn(
                          "text-[10px] font-black uppercase tracking-widest",
                          day.isOpen ? "text-primary" : "text-muted"
                        )}>
                          {day.isOpen ? "APERTO" : "CHIUSO"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                       {day.isOpen && (
                         <div className="flex items-center gap-2">
                            <input 
                              type="text" 
                              defaultValue={day.open} 
                              className="w-20 h-10 bg-white/5 border border-white/10 rounded-xl text-center font-bold text-white text-sm focus:border-primary outline-none transition-all"
                            />
                            <span className="text-muted font-bold">-</span>
                            <input 
                              type="text" 
                              defaultValue={day.close} 
                              className="w-20 h-10 bg-white/5 border border-white/10 rounded-xl text-center font-bold text-white text-sm focus:border-primary outline-none transition-all"
                            />
                         </div>
                       )}
                       <button 
                         onClick={() => handleToggleDay(i)}
                         className={cn(
                           "w-12 h-12 rounded-2xl flex items-center justify-center transition-all border",
                           day.isOpen ? "bg-primary text-white border-primary" : "bg-white/5 text-muted border-white/10"
                         )}
                       >
                         <div className={cn(
                           "w-4 h-4 rounded-full border-2 transition-all",
                           day.isOpen ? "bg-white border-white" : "border-muted"
                         )} />
                       </button>
                    </div>
                  </div>
                ))}
             </div>
           </div>
        </section>

        {/* Notifiche & Altro */}
        <section className="lg:col-span-4 space-y-6">
           <div className="glass rounded-[40px] p-8 border border-white/5">
             <h3 className="font-display font-black text-xl text-white mb-6 flex items-center gap-2">
               <Bell className="w-5 h-5 text-primary" />
               NOTIFICHE
             </h3>
             <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-muted" />
                    <span className="text-sm font-bold text-white">Email Conferma</span>
                  </div>
                  <div className="w-10 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
                    <div className="w-4 h-4 bg-white rounded-full absolute right-1" />
                  </div>
                </div>
                <div className="flex items-center justify-between opacity-50">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-muted" />
                    <span className="text-sm font-bold text-white">SMS Reminder</span>
                  </div>
                  <div className="w-10 h-6 bg-white/10 rounded-full relative p-1 cursor-not-allowed">
                    <div className="w-4 h-4 bg-white/40 rounded-full absolute left-1" />
                  </div>
                </div>
             </div>
           </div>

           <div className="glass rounded-[40px] p-8 border border-white/5">
             <h3 className="font-display font-black text-xl text-white mb-6 flex items-center gap-2">
               <Shield className="w-5 h-5 text-primary" />
               SICUREZZA
             </h3>
             <div className="space-y-4">
                <button className="w-full h-12 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-xs border border-white/5 transition-all text-left px-6 flex items-center justify-between">
                  CAMBIA PASSWORD
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button className="w-full h-12 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-xs border border-white/5 transition-all text-left px-6 flex items-center justify-between">
                  SESSIONI ATTIVE
                  <ChevronRight className="w-4 h-4" />
                </button>
             </div>
           </div>
        </section>

      </div>
    </div>
  );
}
