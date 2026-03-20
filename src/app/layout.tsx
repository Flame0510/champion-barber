import "./globals.css";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "Champion Barber | Catania",
  description: "Barberia premium per il gentleman moderno a Catania.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className="dark">
      <body className={cn(
        inter.variable, 
        spaceGrotesk.variable,
        "font-sans bg-background text-text min-h-screen selection:bg-primary/30"
      )}>
        {children}
      </body>
    </html>
  );
}
