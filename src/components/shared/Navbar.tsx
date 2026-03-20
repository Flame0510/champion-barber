import Link from "next/link";
import { Scissors } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 glass">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center border border-primary/40">
            <Scissors className="w-5 h-5 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            CHAMPION BARBER
          </span>
        </Link>
        <Link 
          href="/booking"
          className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-full font-medium transition-colors text-sm"
        >
          Prenota
        </Link>
      </div>
    </nav>
  );
};
