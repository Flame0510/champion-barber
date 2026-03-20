"use client";

import { useState, useEffect } from "react";
import { getBookings } from "@/data/mock-bookings";
import { mockServices } from "@/data/mock-services";
import { Booking } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  Filter, 
  ChevronRight, 
  ChevronLeft, 
  Calendar, 
  Check, 
  X, 
  Clock, 
  MoreHorizontal,
  Mail,
  Phone,
  User,
  Scissors
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format, parse } from "date-fns";
import { it } from "date-fns/locale";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula caricamento realistico
    const timer = setTimeout(() => {
      setBookings(getBookings());
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredBookings = bookings
    .filter(b => {
      const matchesSearch = b.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           b.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           b.customerPhone.includes(searchTerm);
      const matchesStatus = statusFilter === "all" || b.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="space-y-12">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="font-display font-black text-4xl text-white mb-2">TUTTE LE PRENOTAZIONI</h1>
          <p className="text-muted font-medium">Gestisci, conferma o annulla gli appuntamenti della barberia.</p>
        </div>
      </header>

      {/* Filters & Search */}
      <section className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input 
            type="text"
            placeholder="Cerca per nome, email o telefono..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-12 focus:border-primary outline-none transition-all font-medium"
          />
        </div>
        <div className="flex gap-2">
          {["all", "pending", "confirmed", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-6 h-14 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all border",
                statusFilter === status 
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                  : "bg-white/5 border-white/5 text-muted hover:border-white/10"
              )}
            >
              {status}
            </button>
          ))}
        </div>
      </section>

      {/* Bookings Table/List */}
      <section className="glass rounded-[40px] overflow-hidden border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.02] border-b border-white/5">
                <th className="p-8 text-xs font-black uppercase tracking-widest text-muted">Cliente</th>
                <th className="p-8 text-xs font-black uppercase tracking-widest text-muted">Data & Ora</th>
                <th className="p-8 text-xs font-black uppercase tracking-widest text-muted">Servizio</th>
                <th className="p-8 text-xs font-black uppercase tracking-widest text-muted">Stato</th>
                <th className="p-8 text-xs font-black uppercase tracking-widest text-muted text-right">Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="border-b border-white/5 animate-pulse">
                      <td className="p-8">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-purple-900/30 rounded-xl" />
                          <div className="space-y-2">
                            <div className="h-4 w-32 bg-purple-900/30 rounded" />
                            <div className="h-3 w-24 bg-purple-900/20 rounded" />
                          </div>
                        </div>
                      </td>
                      <td className="p-8">
                        <div className="space-y-2">
                          <div className="h-4 w-20 bg-purple-900/30 rounded" />
                          <div className="h-3 w-16 bg-purple-900/20 rounded" />
                        </div>
                      </td>
                      <td className="p-8">
                        <div className="h-4 w-28 bg-purple-900/30 rounded" />
                      </td>
                      <td className="p-8">
                        <div className="h-6 w-20 bg-purple-900/30 rounded-full" />
                      </td>
                      <td className="p-8 text-right">
                        <div className="h-10 w-10 bg-purple-900/30 rounded-2xl ml-auto" />
                      </td>
                    </tr>
                  ))
                ) : filteredBookings.length > 0 ? (
                  filteredBookings.map((booking, i) => {
                    const service = mockServices.find(s => s.id === booking.serviceId);
                    return (
                      <motion.tr 
                        key={booking.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="group hover:bg-white/[0.02] transition-colors"
                      >
                        <td className="p-8">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                              <User className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-bold text-white group-hover:text-primary transition-colors">{booking.customerName}</p>
                              <div className="flex items-center gap-2 text-xs text-muted font-medium mt-1">
                                <Phone className="w-3 h-3" />
                                {booking.customerPhone}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-8">
                          <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4 text-primary" />
                            <div>
                               <p className="font-bold text-white text-sm">
                                 {format(parse(booking.date, "yyyy-MM-dd", new Date()), "d MMM", { locale: it })}
                               </p>
                               <p className="text-xs text-muted font-bold">
                                 {booking.startTime} - {booking.endTime}
                               </p>
                            </div>
                          </div>
                        </td>
                        <td className="p-8">
                          <div className="flex items-center gap-2">
                             <Scissors className="w-4 h-4 text-primary" />
                             <span className="font-bold text-white text-sm">{service?.name}</span>
                          </div>
                        </td>
                        <td className="p-8">
                          <span className={cn(
                            "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border",
                            booking.status === "confirmed" ? "bg-emerald-400/10 text-emerald-400 border-emerald-400/20" : 
                            booking.status === "cancelled" ? "bg-red-400/10 text-red-400 border-red-400/20" :
                            "bg-amber-400/10 text-amber-400 border-amber-400/20"
                          )}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="p-8 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {booking.status === "pending" && (
                              <button className="w-10 h-10 rounded-2xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center hover:bg-emerald-400/20 transition-all">
                                <Check className="w-5 h-5 text-emerald-400" />
                              </button>
                            )}
                            <button className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center hover:bg-white/10 transition-all">
                              <MoreHorizontal className="w-5 h-5 text-muted" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={5} className="p-20 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <Calendar className="w-12 h-12 text-muted mb-4 opacity-30" />
                        <p className="text-muted text-lg font-medium">Nessuna prenotazione trovata per questa ricerca.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
