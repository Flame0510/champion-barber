import { Service } from "@/types";

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'Taglio Sfumato',
    description: 'Taglio moderno con sfumatura ai lati, personalizzabile',
    durationMinutes: 30,
    price: 15,
    active: true
  },
  {
    id: '2',
    name: 'Barba Professionale',
    description: 'Rasatura con rasoio, hot towel e prodotti premium',
    durationMinutes: 30,
    price: 10,
    active: true
  },
  {
    id: '3',
    name: 'Taglio + Barba',
    description: 'Il classico completo: taglio sfumato e barba curata',
    durationMinutes: 60,
    price: 22,
    active: true
  },
  {
    id: '4',
    name: 'Black Mask Treatment',
    description: 'Trattamento purificante viso con maschera al carbone',
    durationMinutes: 30,
    price: 18,
    active: true
  },
];
