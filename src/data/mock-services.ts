import { Service } from "@/types";

export const mockServices: Service[] = [
  {
    id: "1",
    name: "Taglio",
    description: "Sfumatura alta, bassa, skin fade — decidi tu come vuoi uscire. Ogni taglio viene studiato sulla testa che hai, non su un template.",
    durationMinutes: 30,
    price: 20,
    active: true,
  },
  {
    id: "2",
    name: "Barba",
    description: "Rasoio, asciugamano caldo, linee pulite. La barba curata male rovina tutto il resto — questa no.",
    durationMinutes: 20,
    price: 15,
    active: true,
  },
  {
    id: "3",
    name: "Taglio + Barba",
    description: "Il completo che non delude. Esci con capelli e barba in ordine, senza dover tornare domani per l'altra metà.",
    durationMinutes: 50,
    price: 30,
    active: true,
  },
  {
    id: "4",
    name: "Black Mask",
    description: "Maschera al carbone attivo per liberare la pelle dai pori ostruiti. Non è roba da spa — è pelle pulita, vera.",
    durationMinutes: 15,
    price: 10,
    active: true,
  },
];
