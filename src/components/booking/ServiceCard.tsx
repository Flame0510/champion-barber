"use client";

import { Service } from "@/types";
import { motion } from "framer-motion";
import { Clock, Wallet, ChevronRight } from "lucide-react";
import Link from "next/link";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="glass p-8 rounded-3xl flex flex-col justify-between group cursor-pointer hover:border-primary transition-all"
    >
      <div>
        <h3 className="font-display font-bold text-2xl text-white mb-4 group-hover:text-primary transition-colors">
          {service.name}
        </h3>
        <p className="text-muted leading-relaxed mb-6">
          {service.description}
        </p>
      </div>
      
      <div className="flex items-center justify-between border-t border-white/5 pt-6">
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-sm font-medium text-white/70">
            <Clock className="w-4 h-4 text-primary" />
            {service.durationMinutes} min
          </div>
          <div className="flex items-center gap-1.5 text-sm font-medium text-white/70">
            <Wallet className="w-4 h-4 text-primary" />
            €{service.price}
          </div>
        </div>
        <Link 
          href={`/booking/${service.id}`}
          className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary transition-all"
        >
          <ChevronRight className="w-5 h-5 text-white" />
        </Link>
      </div>
    </motion.div>
  );
};
