"use client";
import Link from 'next/link';
import { BrickWall, Calculator, Info, LayoutDashboard } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-yellow-500 selection:text-black">
      {/* Hero Section dengan Background Glow */}
      <div className="relative overflow-hidden pt-24 pb-20 px-6">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-yellow-600/10 blur-[120px] rounded-full" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic mb-6">
            Expert <span className="text-yellow-500">Concrete</span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed mb-12">
            Sistem Pakar berbasis <span className="text-white italic">Certainty Factor</span> untuk rekomendasi produk beton pracetak dengan akurasi standar industri.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/konsultasi" className="group bg-yellow-600 hover:bg-yellow-500 p-8 rounded-3xl transition-all duration-300 flex flex-col items-center text-center shadow-xl shadow-yellow-600/20">
              <Calculator className="w-12 h-12 mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-xl font-bold uppercase tracking-tight">Mulai Konsultasi</h2>
              <p className="text-yellow-100/70 text-sm mt-2">Diagnosis kebutuhan proyek Anda sekarang.</p>
            </Link>

            <Link href="/katalog" className="group bg-zinc-900 border border-zinc-800 hover:border-yellow-600/50 p-8 rounded-3xl transition-all duration-300 flex flex-col items-center text-center">
              <BrickWall className="w-12 h-12 mb-4 text-yellow-500 group-hover:scale-110 transition-transform" />
              <h2 className="text-xl font-bold uppercase tracking-tight">Katalog Produk</h2>
              <p className="text-zinc-500 text-sm mt-2">Lihat 36+ varian produk beton pracetak.</p>
            </Link>

            <Link href="/informasi" className="group bg-zinc-900 border border-zinc-800 hover:border-yellow-600/50 p-8 rounded-3xl transition-all duration-300 flex flex-col items-center text-center">
              <Info className="w-12 h-12 mb-4 text-yellow-500 group-hover:scale-110 transition-transform" />
              <h2 className="text-xl font-bold uppercase tracking-tight">Informasi Istilah</h2>
              <p className="text-zinc-500 text-sm mt-2">Pelajari parameter beban dan lokasi.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}