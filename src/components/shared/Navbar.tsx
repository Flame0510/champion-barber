import Link from "next/link";
import { Scissors } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
            <Scissors className="w-6 h-6 text-primary" />
          </div>
          <span className="font-display font-black text-2xl tracking-tighter text-white">
            CHAMPION BARBER
          </span>
        </Link>
        <Link 
          href="/booking"
          className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-bold transition-all text-sm uppercase tracking-wider shadow-lg shadow-primary/20 active:scale-95"
        >
          Prenota
        </Link>
      </div>
    </nav>
  );
};
