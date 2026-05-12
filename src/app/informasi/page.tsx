// src/app/informasi/page.tsx
import Link from 'next/link';

export default function Informasi() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a] text-gray-200 p-8 md:p-16 relative">
      
      {/* Efek Cahaya */}
      <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors mb-8 font-medium group">
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Kembali ke Beranda
        </Link>

        <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          Panduan <span className="text-yellow-600">Istilah Konstruksi</span>
        </h1>
        <p className="text-gray-400 mb-12">Pahami arti dari setiap tingkat beban, lokasi proyek, fungsi, dan jenis produk pracetak.</p>

        <div className="space-y-12">
          
          {/* Section: BEBAN */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-2">1. Tingkat Beban (Load)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h3 className="text-yellow-500 font-bold mb-2">Beban Ringan</h3>
                <p className="text-sm text-gray-400">Beban yang dihasilkan oleh aktivitas pejalan kaki, sepeda, atau kendaraan sangat ringan. Biasanya untuk area taman, trotoar, dan halaman rumah.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h3 className="text-yellow-500 font-bold mb-2">Beban Sedang</h3>
                <p className="text-sm text-gray-400">Beban dari kendaraan roda empat pribadi atau aktivitas harian standar. Cocok untuk area perumahan, jalan lingkungan, dan parkiran mobil.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                <h3 className="text-yellow-500 font-bold mb-2">Beban Berat</h3>
                <p className="text-sm text-gray-400">Beban ekstrem dari truk tronton, kontainer, atau alat berat. Diperuntukkan bagi kawasan industri, pelabuhan, dan jalan arteri lintas provinsi.</p>
              </div>
            </div>
          </section>

          {/* Section: LOKASI */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-2">2. Lokasi Proyek</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex flex-col justify-center">
                <h3 className="text-blue-400 font-bold mb-2">Jalan Kolektor vs Jalan Arteri</h3>
                <p className="text-sm text-gray-400 mb-3"><strong className="text-gray-200">Kolektor:</strong> Jalan yang mengumpulkan dan membagi lalu lintas dari kawasan perumahan ke jalan utama (arteri). Volume lalu lintas sedang.</p>
                <p className="text-sm text-gray-400"><strong className="text-gray-200">Arteri:</strong> Jalan utama penghubung antar kota/provinsi dengan volume lalu lintas padat, kendaraan berat, dan kecepatan tinggi.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex flex-col justify-center">
                <h3 className="text-blue-400 font-bold mb-2">Kawasan Industri vs Komersial</h3>
                <p className="text-sm text-gray-400 mb-3"><strong className="text-gray-200">Industri:</strong> Area pabrik atau pergudangan yang membutuhkan beton dengan mutu sangat tinggi (K-400 hingga K-500) untuk menahan getaran dan alat berat.</p>
                <p className="text-sm text-gray-400"><strong className="text-gray-200">Komersial:</strong> Area ruko, plaza, atau mall. Selain butuh kekuatan (K-300), seringkali juga mementingkan nilai estetika (misal: Paving Truepave).</p>
              </div>
            </div>
          </section>

          {/* Section: PRODUK */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-2">3. Jenis Produk Beton Pracetak</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <h4 className="text-white font-bold">U-Ditch & Box Culvert (Drainase)</h4>
                <p className="text-xs text-gray-400 mt-1">U-Ditch adalah saluran air bentuk "U" (terbuka), sedangkan Box Culvert berbentuk kotak (tertutup) yang bisa ditanam di bawah jalan untuk gorong-gorong berat.</p>
              </div>
              <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <h4 className="text-white font-bold">Minipile (Pondasi)</h4>
                <p className="text-xs text-gray-400 mt-1">Tiang pancang beton ukuran kecil yang dipukul ke dalam tanah untuk menopang beban bangunan di atasnya.</p>
              </div>
              <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <h4 className="text-white font-bold">Cansteen (Kansteen)</h4>
                <p className="text-xs text-gray-400 mt-1">Pembatas fisik antara jalan raya dengan trotoar atau taman untuk mencegah kendaraan naik ke area pedestrian.</p>
              </div>
              <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <h4 className="text-white font-bold">Manhole Shaft</h4>
                <p className="text-xs text-gray-400 mt-1">Bak kontrol akses bagi petugas untuk masuk ke dalam saluran drainase bawah tanah untuk melakukan pembersihan/inspeksi.</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}