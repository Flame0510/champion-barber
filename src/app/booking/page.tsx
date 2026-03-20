"use client";

import { mockServices } from "@/data/mock-services";
import { ServiceCard } from "@/components/booking/ServiceCard";
import { Navbar } from "@/components/shared/Navbar";
import { motion } from "framer-motion";

export default function BookingPage() {
  const activeServices = mockServices.filter(s => s.active);

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
        <header className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display font-black text-5xl md:text-6xl text-white mb-4 uppercase">
              COSA VUOI FARE?
            </h1>
            <p className="text-muted text-lg max-w-2xl font-medium">
              Scegli il servizio, scegli l'orario. Ci pensiamo noi al resto.
            </p>
          </motion.div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {activeServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </section>
      </main>
    </>
  );
}
