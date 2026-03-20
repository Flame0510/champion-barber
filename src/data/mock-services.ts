import { Service } from "@/types";

export const mockServices: Service[] = [
  {
    id: "1",
    name: "Taglio Capelli",
    description: "Taglio premium con finitura a rasoio e massaggio cutaneo.",
    durationMinutes: 30,
    price: 25,
    active: true,
  },
  {
    id: "2",
    name: "Barba",
    description: "Modellatura barba con panni caldi e cura con oli essenziali.",
    durationMinutes: 30,
    price: 20,
    active: true,
  },
  {
    id: "3",
    name: "Combo Taglio + Barba",
    description: "Il trattamento completo per il gentleman moderno.",
    durationMinutes: 60,
    price: 40,
    active: true,
  },
  {
    id: "4",
    name: "Trattamento Viso",
    description: "Pulizia profonda e idratazione specifica per la pelle maschile.",
    durationMinutes: 30,
    price: 15,
    active: true,
  },
];
