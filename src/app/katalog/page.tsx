// src/app/katalog/page.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { products } from '@/data/products';

export default function Katalog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const categories = ['Semua', ...Array.from(new Set(products.map((p) => p.kategori)))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.nama.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || p.kategori === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a2a2a] text-gray-200 p-8 md:p-16 relative">
      
      {/* Efek Cahaya Background */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-yellow-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Navigasi & Tombol Kembali */}
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors mb-4 font-medium group">
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Kembali ke Beranda
          </Link>
          <h1 className="text-5xl font-serif font-bold text-white leading-tight">
            Katalog <span className="text-yellow-600">Produk</span>
          </h1>
          <p className="text-gray-400 mt-2">Daftar lengkap material beton pracetak berkualitas tinggi.</p>
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Cari nama produk..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:border-yellow-600 outline-none backdrop-blur-md transition-all"
          />
          <svg className="absolute left-4 top-4.5 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-wrap gap-3 relative z-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2.5 rounded-full border text-sm font-semibold transition-all ${
              selectedCategory === cat
                ? 'bg-yellow-600 border-yellow-600 text-black shadow-[0_0_15px_rgba(202,138,4,0.3)]'
                : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Produk */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <div key={p.id} className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:border-yellow-600/30 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <svg className="w-12 h-12 text-yellow-600" fill="currentColor" viewBox="0 0 24 24"><path d="M11 2L6 7h3v10H6l5 5 5-5h-3V7h3l-5-5z"/></svg>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-yellow-600 font-bold mb-2 block">{p.kategori}</span>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-500 transition-colors">{p.nama}</h3>
              <div className="pt-4 border-t border-white/5">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Standar Mutu</p>
                <p className="text-sm font-mono text-gray-300 bg-black/30 px-3 py-1.5 rounded-lg inline-block border border-white/5">{p.mutu}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center bg-white/5 rounded-3xl border border-dashed border-white/10">
            <p className="text-gray-500 italic">Produk tidak ditemukan...</p>
          </div>
        )}
      </div>

    </div>
  );
}