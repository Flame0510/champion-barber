"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Calendar, 
  Scissors, 
  Settings, 
  LogOut, 
  BarChart3, 
  Menu, 
  X,
  Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Simple check for MVP (client-side only for simplicity)
    const isAuth = document.cookie.includes("admin_auth=true");
    if (!isAuth && !pathname.includes("/admin/login")) {
      router.push("/admin/login");
    }
    setMounted(true);
  }, [pathname, router]);

  if (pathname.includes("/admin/login")) {
    return <>{children}</>;
  }

  if (!mounted) return null;

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Prenotazioni", href: "/admin/bookings", icon: Calendar },
    { label: "Servizi", href: "/admin/services", icon: Scissors },
    { label: "Statistiche", href: "/admin/stats", icon: BarChart3 },
    { label: "Impostazioni", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background text-white flex">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 w-full glass z-50 flex items-center justify-between px-6 h-16 border-b border-white/5">
        <span className="font-display font-black text-lg tracking-tight">CHAMPION BARBER</span>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className="fixed lg:static w-[280px] h-screen glass border-r border-white/5 z-40 flex flex-col p-6 overflow-y-auto"
          >
            <div className="mb-12 mt-12 lg:mt-0 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/40">
                <Scissors className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-black text-xl tracking-tight">ADMIN PANEL</span>
            </div>

            <nav className="flex-1 space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all",
                      isActive 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "text-muted hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-muted")} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <button
              onClick={() => {
                document.cookie = "admin_auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                router.push("/admin/login");
              }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-red-400 hover:bg-red-400/10 transition-all mt-auto"
            >
              <LogOut className="w-5 h-5" />
              ESCI
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-12 pt-24 lg:pt-12 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
