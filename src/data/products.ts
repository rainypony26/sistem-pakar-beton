// src/data/products.ts

export interface Product {
  id: number;
  kategori: string;
  nama: string;
  mutu: string;
}

export const products: Product[] = [
  { id: 1, kategori: 'Pondasi', nama: 'Minipile Beton', mutu: 'K-500' },
  { id: 2, kategori: 'Pagar & Tiang', nama: 'Pagar Panel Beton', mutu: 'K-225, K-250, K-300' },
  { id: 3, kategori: 'Pagar & Tiang', nama: 'Tiang Panel', mutu: 'K-350' },
  { id: 4, kategori: 'Drainase', nama: 'U-Ditch Beton', mutu: 'K-300' },
  { id: 5, kategori: 'Drainase', nama: 'Tutup U-Dicth CLU 40', mutu: 'K-300' },
  { id: 6, kategori: 'Drainase', nama: 'Tutup U-Dicth CLU 80', mutu: 'K-300' },
  { id: 7, kategori: 'Drainase', nama: 'Box Culvert', mutu: 'K-300' },
  { id: 8, kategori: 'Drainase', nama: 'Inlet Beton', mutu: 'K-300' },
  { id: 9, kategori: 'Manhole & Shaft', nama: 'Manhole Shaft Beton', mutu: 'K-350' },
  { id: 10, kategori: 'Manhole & Shaft', nama: 'Change Over Shaft Beton', mutu: 'K-300' },
  { id: 11, kategori: 'Dinding & Struktur', nama: 'Deck Slab Beton', mutu: 'K-300' },
  { id: 12, kategori: 'Dinding & Struktur', nama: 'Road Slab Beton', mutu: 'K-300' },
  { id: 13, kategori: 'Dinding & Struktur', nama: 'Patok Beton', mutu: 'K-300' },
  { id: 14, kategori: 'Kansteen (Kerb)', nama: 'Cansteen Cor', mutu: 'K-300' },
  { id: 15, kategori: 'Kansteen (Kerb)', nama: 'Cansteen Press', mutu: 'K-300' },
  { id: 16, kategori: 'Kansteen (Kerb)', nama: 'Cansteen Cor (55x35x21)', mutu: 'K-300' },
  { id: 17, kategori: 'Kansteen (Kerb)', nama: 'Cansteen Cor Premium', mutu: 'K-300' },
  { id: 18, kategori: 'Kansteen (Kerb)', nama: 'Cansteen Cor Type L', mutu: 'K-350' },
  { id: 19, kategori: 'Kansteen (Kerb)', nama: 'Cansteen Cor Type I', mutu: 'K-350' },
  { id: 20, kategori: 'Paving & Perkerasan', nama: 'Precast Paving Blok', mutu: 'K-250, K-300, K-400' },
  { id: 21, kategori: 'Paving & Perkerasan', nama: 'Paving Block Truepave', mutu: 'K-250, K-300' },
  { id: 22, kategori: 'Paving & Perkerasan', nama: 'Precast Hexagonal', mutu: 'K-300' },
  { id: 23, kategori: 'Paving & Perkerasan', nama: 'Precast Topi Uskup', mutu: 'K-300' },
  { id: 24, kategori: 'Paving & Perkerasan', nama: 'Grass Block', mutu: 'K-300' },
  { id: 25, kategori: 'Dinding Bata', nama: 'Batako', mutu: 'K-300' },
];