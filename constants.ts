
import { Animal } from './types';

export const COMPANY_DATA = {
  name: "MONDO GATTO ASSOCIAZIONE DI PROMOZIONE SOCIALE",
  address: "VIA ADELAIDE BONO CAIROLI 22 - 20127 - MILANO (MI)",
  piva: "09227610962",
  cf: "97144470156",
  vat: "IT09227610962",
  rea: "2076971",
  email: "support@mondogattoaps.it",
  website: "mondogattoaps.it",
  phone: "+39 02 1234567"
};

export const MOCK_ANIMALS: Animal[] = [
  {
    id: '1',
    name: 'Rex',
    species: 'dog',
    breed: 'Pastore Belga',
    age: '3 anni',
    description: 'Rex è un compagno leale, estremamente intelligente e protettivo. Cerca una casa con spazio aperto.',
    imageUrl: 'https://images.unsplash.com/photo-1589944191495-c2f55d282b9c?q=80&w=600&auto=format&fit=crop',
    tags: ['Guardia', 'Intelligente']
  },
  {
    id: '2',
    name: 'Thor',
    species: 'dog',
    breed: 'Pastore Tedesco Mix',
    age: '4 anni',
    description: 'Energico, leale e protettivo. Cerca una famiglia attiva con giardino.',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=600&auto=format&fit=crop',
    tags: ['Attivo', 'Addestrato']
  },
  {
    id: '3',
    name: 'Luna',
    species: 'dog',
    breed: 'Border Collie',
    age: '2 anni',
    description: 'Luna è instancabile e adora giocare a riportare la pallina. Perfetta per chi ama il trekking.',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=600&auto=format&fit=crop',
    tags: ['Sportiva', 'Vivace']
  },
  {
    id: '4',
    name: 'Bella',
    species: 'dog',
    breed: 'Golden Retriever Mix',
    age: '3 anni',
    description: 'Perfetta per le famiglie, ama i bambini e la compagnia umana.',
    imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=600&auto=format&fit=crop',
    tags: ['Per famiglie', 'Socievole']
  },
  {
    id: '5',
    name: 'Rocky',
    species: 'dog',
    breed: 'Jack Russell Terrier',
    age: '5 anni',
    description: 'Piccolo ma con una grande personalità. Grande camminatore.',
    imageUrl: 'https://images.unsplash.com/photo-1593134257782-e89567b7718a?q=80&w=600&auto=format&fit=crop',
    tags: ['Piccola taglia', 'Intelligente']
  },
  {
    id: '6',
    name: 'Daisy',
    species: 'dog',
    breed: 'Beagle',
    age: '1 anno',
    description: 'Sempre con il naso a terra, Daisy è curiosa e amichevole con tutti.',
    imageUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=600&auto=format&fit=crop',
    tags: ['Cucciolona', 'Curiosa']
  }
];
