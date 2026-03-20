"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/shared/Navbar";
import { PurpleGlow } from "@/components/shared/PurpleGlow";
import { motion } from "framer-motion";
import { Lock, LogIn, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Use a very simple cookie for auth in this MVP
    if (password === "champion2026") {
      document.cookie = "admin_auth=true; path=/";
      router.push("/admin");
    } else {
      setError(true);
    }
  };

  return (
    <>
      <PurpleGlow />
      <main className="min-h-screen flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full"
        >
          <div className="glass p-12 rounded-[40px] text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-8 border border-primary/20">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            
            <h1 className="font-display font-black text-3xl text-white mb-2">
              ACCESSO ADMIN
            </h1>
            <p className="text-muted mb-10 font-medium">
              Area riservata al personale Champion Barber.
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(false);
                  }}
                  className="w-full h-14 bg-white/5 border border-white/10 rounded-2xl px-6 focus:border-primary outline-none transition-all font-medium text-center tracking-[0.5em]"
                  placeholder="••••••••"
                />
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-red-400 mt-4 justify-center text-sm font-bold"
                  >
                    <AlertCircle className="w-4 h-4" />
                    PASSWORD ERRATA
                  </motion.div>
                )}
              </div>

              <button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-2xl flex items-center justify-center gap-3 text-lg font-black transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-primary/20"
              >
                ENTRA
                <LogIn className="w-5 h-5" />
              </button>
            </form>
          </div>
        </motion.div>
      </main>
    </>
  );
}
