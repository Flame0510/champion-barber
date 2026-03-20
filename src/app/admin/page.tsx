"use client";

import { useState, useEffect } from "react";
import { getBookings } from "@/data/mock-bookings";
import { mockServices } from "@/data/mock-services";
import { Booking, Service } from "@/types";
import { motion } from "framer-motion";
import { Calendar, Users, TrendingUp, Scissors, Search, Filter, MoreVertical, Check, X, Clock, Mail, Phone, ChevronRight, Bell } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, isToday, parse } from "date-fns";
import { it } from "date-fns/locale";

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setBookings(getBookings());
    setServices(mockServices);
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const todayBookings = bookings.filter(b => isToday(parse(b.date, "yyyy-MM-dd", new Date())));
  const pendingBookings = bookings.filter(b => b.status === "pending");
  
  const stats = [
    { label: "Oggi", value: todayBookings.length, icon: Calendar, color: "text-primary" },
    { label: "Pendenti", value: pendingBookings.length, icon: Clock, color: "text-amber-400" },
    { label: "Servizi", value: services.filter(s => s.active).length, icon: Scissors, color: "text-emerald-400" },
    { label: "Entrate Mese", value: "€1.240", icon: TrendingUp, color: "text-blue-400" },
  ];

  return (
    <div className="space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="font-display font-black text-4xl text-white mb-2">BENTORNATO, MICHELE</h1>
          <p className="text-muted font-medium">Controlla lo stato degli appuntamenti di oggi.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-primary/10 hover:bg-primary/20 text-primary px-6 py-3 rounded-2xl font-bold flex items-center gap-2 border border-primary/20 transition-all">
            <Calendar className="w-5 h-5" />
            VAI AL CALENDARIO
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-3xl border border-white/5"
          >
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-white/5", stat.color)}>
              <stat.icon className="w-5 h-5" />
            </div>
            <span className="text-muted text-xs font-bold uppercase tracking-widest">{stat.label}</span>
            <p className="text-3xl font-display font-black text-white mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Timeline Oggi */}
        <section className="lg:col-span-8">
           <div className="glass rounded-[40px] p-8 border border-white/5">
             <div className="flex items-center justify-between mb-10">
               <h2 className="font-display font-black text-2xl text-white">AGENDA DI OGGI</h2>
               <span className="text-muted text-sm font-bold uppercase tracking-widest bg-white/5 px-4 py-1 rounded-full border border-white/5">
                 {format(new Date(), "EEEE d MMMM", { locale: it })}
               </span>
             </div>

             <div className="space-y-6">
               {todayBookings.length > 0 ? (
                 todayBookings.sort((a,b) => a.startTime.localeCompare(b.startTime)).map((booking) => {
                   const service = services.find(s => s.id === booking.serviceId);
                   return (
                     <div key={booking.id} className="group flex gap-6 p-6 rounded-3xl bg-white/5 border border-transparent hover:border-primary/30 transition-all">
                       <div className="flex flex-col items-center justify-center min-w-[70px] border-r border-white/5 pr-6">
                         <span className="text-lg font-black text-white">{booking.startTime}</span>
                         <span className="text-xs text-muted font-bold">{booking.endTime}</span>
                       </div>
                       
                       <div className="flex-1">
                         <h4 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{booking.customerName}</h4>
                         <p className="text-sm text-muted font-medium mb-4 flex items-center gap-2">
                           <Scissors className="w-4 h-4 text-primary" />
                           {service?.name || "Servizio rimosso"}
                         </p>
                         
                         <div className="flex gap-4">
                           <a href={`tel:${booking.customerPhone}`} className="text-xs font-bold text-white/60 hover:text-white flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5 transition-all">
                             <Phone className="w-3.5 h-3.5 text-primary" />
                             CHIAMA
                           </a>
                           <a href={`mailto:${booking.customerEmail}`} className="text-xs font-bold text-white/60 hover:text-white flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-xl border border-white/5 transition-all">
                             <Mail className="w-3.5 h-3.5 text-primary" />
                             EMAIL
                           </a>
                         </div>
                       </div>

                       <div className="flex flex-col justify-center items-end gap-2">
                         <span className={cn(
                           "px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                           booking.status === "confirmed" ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20" : "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                         )}>
                           {booking.status}
                         </span>
                         <button className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/5">
                           <ChevronRight className="w-5 h-5 text-muted" />
                         </button>
                       </div>
                     </div>
                   );
                 })
               ) : (
                 <div className="p-20 text-center flex flex-col items-center justify-center">
                   <Calendar className="w-12 h-12 text-muted mb-4 opacity-30" />
                   <p className="text-muted text-lg font-medium">Nessun appuntamento previsto per oggi.</p>
                   <button className="text-primary font-bold text-sm mt-4 hover:underline">Vedi tutta la settimana</button>
                 </div>
               )}
             </div>
           </div>
        </section>

        {/* Notifiche Rapide / Sidebar Dashboard */}
        <section className="lg:col-span-4 space-y-6">
           <div className="glass rounded-[40px] p-8 border border-white/5">
             <h3 className="font-display font-black text-xl text-white mb-6 flex items-center gap-2">
               <Bell className="w-5 h-5 text-primary" />
               ATTIVITÀ RECENTI
             </h3>
             <div className="space-y-4">
               {bookings.slice(0, 4).map((b, i) => (
                 <div key={b.id} className="flex gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{b.customerName}</p>
                      <p className="text-xs text-muted truncate">Ha prenotato {mockServices.find(s=>s.id===b.serviceId)?.name}</p>
                      <span className="text-[10px] text-muted/60 font-medium">2 ore fa</span>
                    </div>
                 </div>
               ))}
             </div>
             <button className="w-full h-12 bg-white/5 hover:bg-white/10 text-white rounded-2xl mt-6 font-bold text-sm border border-white/5 transition-all">
               VEDI TUTTE
             </button>
           </div>
        </section>

      </div>
    </div>
  );
}
