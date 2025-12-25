
import React from 'react';
import { Service, Location } from './types';

export const SERVICES: Service[] = [
  {
    id: 'grooming',
    title: 'Grooming & Treatment',
    description: 'Jasa Grooming profesional termasuk treatment kutu dan jamur untuk kucing kesayangan Anda.',
    price: 'Mulai 60K',
    icon: '✂️',
    isMain: true
  },
  {
    id: 'hotel',
    title: 'Pet Hotel',
    description: 'Penitipan kucing dengan fasilitas nyaman dan terpantau, memastikan anabul Anda tetap senang saat ditinggal.',
    price: 'Mulai 35K',
    icon: '🏨',
    isMain: true
  },
  {
    id: 'food',
    title: 'Makanan Kucing',
    description: 'Menyediakan berbagai merk makanan kucing berkualitas untuk nutrisi terbaik.',
    icon: '🍲'
  },
  {
    id: 'litter',
    title: 'Pasir Kucing',
    description: 'Berbagai pilihan merk pasir kucing untuk kebersihan dan kenyamanan rumah Anda.',
    icon: '🏖️'
  },
  {
    id: 'homecare',
    title: 'Home Care',
    description: 'Layanan perawatan kucing langsung di rumah Anda tanpa perlu keluar.',
    icon: '🏠'
  }
];

export const LOCATIONS: Location[] = [
  {
    name: 'Toko 1 - Banyumanik',
    address: 'Jl. Sawungaling Raya No. 6 Banyumanik Semarang',
    mapsUrl: 'https://www.google.com/maps/search/Jl.+Sawungaling+Raya+No.+6+Banyumanik+Semarang'
  },
  {
    name: 'Toko 2 - Tembalang',
    address: 'Perum. Villa Tembalang Blok J No. 14 Tembalang Semarang',
    mapsUrl: 'https://www.google.com/maps/search/Perum.+Villa+Tembalang+Blok+J+No.+14+Tembalang+Semarang'
  }
];

export const WHATSAPP_LINKS = [
  { number: '08156645909', label: 'Admin 1' },
  { number: '085727268442', label: 'Admin 2' }
];

export const COLORS = {
  primary: '#f59e0b', // Amber 500
  secondary: '#8b5cf6', // Violet 500
  accent: '#f43f5e' // Rose 500
};
