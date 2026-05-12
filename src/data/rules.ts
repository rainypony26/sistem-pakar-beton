// src/data/rules.ts
export interface Rule {
  id: string;
  beban: string;
  lokasi: string;
  fungsi: string;
  produk: string;
  mutu: string;
  mb: number;
  md: number;
}

export const rules: Rule[] = [
  { id: 'K001', beban: 'Sedang', lokasi: 'Pemukiman', fungsi: 'Pondasi Bangunan', produk: 'Minipile 20×20×6 m', mutu: 'K-500', mb: 0.8, md: 0.1 },
  { id: 'K002', beban: 'Berat', lokasi: 'Kawasan Industri', fungsi: 'Pondasi Bangunan Berat', produk: 'Minipile 25×25×6 m', mutu: 'K-500', mb: 0.9, md: 0.1 },
  { id: 'K003', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Pondasi Bangunan Ringan', produk: 'Minipile 20×20×3 m', mutu: 'K-500', mb: 0.8, md: 0.2 },
  { id: 'K004', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Saluran Air Terbuka Kecil', produk: 'U-Ditch 30×30×120 cm', mutu: 'K-300', mb: 0.9, md: 0.1 },
  { id: 'K005', beban: 'Sedang', lokasi: 'Pemukiman', fungsi: 'Saluran Air Terbuka Sedang', produk: 'U-Ditch 40×60×120 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K006', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Saluran Drainase Jalan', produk: 'U-Ditch 60×60×120 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K007', beban: 'Berat', lokasi: 'Jalan Arteri', fungsi: 'Saluran Drainase Besar', produk: 'U-Ditch 80×100×120 cm', mutu: 'K-300', mb: 0.9, md: 0.1 },
  { id: 'K008', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Saluran Tertutup / Gorong-gorong', produk: 'Box Culvert 60×60×120 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K009', beban: 'Berat', lokasi: 'Jalan Arteri', fungsi: 'Gorong-gorong Besar', produk: 'Box Culvert 120×120×120 cm', mutu: 'K-300', mb: 0.9, md: 0.1 },
  { id: 'K010', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Inlet / Bak Penangkap Air', produk: 'Inlet Beton 20×40×20 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K011', beban: 'Sedang', lokasi: 'Pemukiman', fungsi: 'Penutup Saluran U-Ditch Kecil', produk: 'Tutup U-Ditch CLU 40', mutu: 'K-300', mb: 0.8, md: 0.1 },
  { id: 'K012', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Penutup Saluran U-Ditch Besar', produk: 'Tutup U-Ditch CLU 80', mutu: 'K-300', mb: 0.8, md: 0.1 },
  { id: 'K013', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Pagar Pembatas Lahan', produk: 'Pagar Panel 240×40×5 cm', mutu: 'K-225', mb: 0.8, md: 0.2 },
  { id: 'K014', beban: 'Sedang', lokasi: 'Kawasan Komersial', fungsi: 'Pagar Proyek / Komersial', produk: 'Pagar Panel 240×40×5 cm', mutu: 'K-300', mb: 0.8, md: 0.1 },
  { id: 'K015', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Tiang Pagar Pendek', produk: 'Tiang Panel 220×17×17 cm', mutu: 'K-350', mb: 0.8, md: 0.2 },
  { id: 'K016', beban: 'Sedang', lokasi: 'Proyek / Industri', fungsi: 'Tiang Pagar Tinggi', produk: 'Tiang Panel 360×17×17 cm', mutu: 'K-350', mb: 0.9, md: 0.1 },
  { id: 'K017', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Akses Inspeksi Saluran', produk: 'Manhole Shaft 100×80×20 Type 1', mutu: 'K-350', mb: 0.8, md: 0.2 },
  { id: 'K018', beban: 'Berat', lokasi: 'Jalan Arteri', fungsi: 'Akses Inspeksi Saluran Besar', produk: 'Manhole Shaft 120×100×20 Type 3', mutu: 'K-350', mb: 0.9, md: 0.1 },
  { id: 'K019', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Shaft Sumur Manhole Dalam', produk: 'Manhole Shaft 50/20', mutu: 'K-350', mb: 0.8, md: 0.2 },
  { id: 'K020', beban: 'Sedang', lokasi: 'Jalan Arteri', fungsi: 'Transisi Manhole', produk: 'Change Over Shaft 100×120×23 cm', mutu: 'K-300', mb: 0.7, md: 0.2 },
  { id: 'K021', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Pembatas Trotoar / Tepi Jalan', produk: 'Cansteen Press 40×20×15 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K022', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Pembatas Jalan Sedang', produk: 'Cansteen Cor 60×30×15 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K023', beban: 'Berat', lokasi: 'Jalan Arteri', fungsi: 'Pembatas Jalan Berat', produk: 'Cansteen Cor Premium', mutu: 'K-350', mb: 0.9, md: 0.1 },
  { id: 'K024', beban: 'Sedang', lokasi: 'Taman / Pedestrian', fungsi: 'Pembatas Sudut / Tikungan', produk: 'Cansteen Cor Type L', mutu: 'K-350', mb: 0.7, md: 0.2 },
  { id: 'K025', beban: 'Ringan', lokasi: 'Taman / Pedestrian', fungsi: 'Pembatas Lurus Tipis', produk: 'Cansteen Cor Type I', mutu: 'K-350', mb: 0.7, md: 0.3 },
  { id: 'K026', beban: 'Ringan', lokasi: 'Pemukiman', fungsi: 'Perkerasan Halaman / Pedestrian', produk: 'Paving Block 10.5x21x6 cm', mutu: 'K-250', mb: 0.9, md: 0.1 },
  { id: 'K027', beban: 'Sedang', lokasi: 'Parkir / Jalan Lingkungan', fungsi: 'Perkerasan Area Parkir', produk: 'Paving Block 10.5x21x8 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K028', beban: 'Berat', lokasi: 'Kawasan Industri', fungsi: 'Perkerasan Beban Berat', produk: 'Paving Block 10.5x21x8 cm', mutu: 'K-400', mb: 0.9, md: 0.1 },
  { id: 'K029', beban: 'Sedang', lokasi: 'Plaza / Area Komersial', fungsi: 'Perkerasan Estetik', produk: 'Paving Block Truepave 20x20x6 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K030', beban: 'Ringan', lokasi: 'Taman', fungsi: 'Perkerasan Ramah Lingkungan', produk: 'Grass Block T8', mutu: 'K-300', mb: 0.9, md: 0.1 },
  { id: 'K031', beban: 'Ringan', lokasi: 'Pedestrian / Trotoar', fungsi: 'Perkerasan Dekoratif', produk: 'Precast Hexagonal T8', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K032', beban: 'Ringan', lokasi: 'Taman / Pedestrian', fungsi: 'Perkerasan Motif Segitiga', produk: 'Precast Topi Uskup T6', mutu: 'K-300', mb: 0.7, md: 0.3 },
  { id: 'K033', beban: 'Sedang', lokasi: 'Pemukiman', fungsi: 'Dinding Bangunan Non-Struktural', produk: 'Batako 40×20×10 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K034', beban: 'Sedang', lokasi: 'Jalan Kolektor', fungsi: 'Dek Penutup Saluran / Jembatan Kecil', produk: 'Deck Slab 100×60×70 cm', mutu: 'K-300', mb: 0.8, md: 0.2 },
  { id: 'K035', beban: 'Berat', lokasi: 'Jalan Arteri', fungsi: 'Pembatas / Separator Jalan', produk: 'Road Barrier 130×110 cm', mutu: 'K-300', mb: 0.9, md: 0.1 },
  { id: 'K036', beban: 'Ringan', lokasi: 'Lahan / Kavling', fungsi: 'Patok Batas Lahan', produk: 'Patok Beton 13×13×130 cm', mutu: 'K-300', mb: 0.9, md: 0.1 },
];

export const userCFOptions = [
  { label: 'Sangat Yakin (SS)', value: 1.0 },
  { label: 'Yakin (S)', value: 0.8 },
  { label: 'Cukup Yakin (KK)', value: 0.5 },
  { label: 'Jarang (J)', value: 0.2 },
  { label: 'Tidak Pernah (TP)', value: 0.0 },
];

// List kriteria unik untuk form
export const bebanList = Array.from(new Set(rules.map(r => r.beban)));
export const lokasiList = Array.from(new Set(rules.map(r => r.lokasi)));
export const fungsiList = Array.from(new Set(rules.map(r => r.fungsi)));