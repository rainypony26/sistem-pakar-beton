"use client";
import { useState } from 'react';
import { rules, bebanList, lokasiList, fungsiList, userCFOptions } from '@/data/rules';
import { calculateFullCF, DiagnosisResult } from '@/utils/expertSystem';
import { ChevronLeft, Calculator, Table as TableIcon, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function KonsultasiPage() {
  const [beban, setBeban] = useState('');
  const [wBeban, setWBeban] = useState(0);
  const [lokasi, setLokasi] = useState('');
  const [wLokasi, setWLokasi] = useState(0);
  const [fungsi, setFungsi] = useState('');
  const [wFungsi, setWFungsi] = useState(0);
  const [hasil, setHasil] = useState<DiagnosisResult[] | null>(null);

  const handleCalculate = () => {
    const res = calculateFullCF(beban, wBeban, lokasi, wLokasi, fungsi, wFungsi, rules);
    setHasil(res);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-20 selection:bg-yellow-500 selection:text-black">
      {/* Navbar Minimalis */}
      <nav className="p-6 max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-yellow-500 transition-colors font-bold uppercase tracking-widest text-xs">
          <ChevronLeft className="w-5 h-5" /> Kembali
        </Link>
        <div className="text-right">
          <h2 className="text-sm font-black italic uppercase text-yellow-500">Expert System</h2>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Concrete Recommendation</p>
        </div>
      </nav>

      {!hasil ? (
        <div className="max-w-4xl mx-auto px-6 mt-10">
          <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-[2.5rem] p-10 shadow-2xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-yellow-600 rounded-2xl shadow-lg shadow-yellow-600/20">
                <Calculator className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-black italic uppercase">Form Konsultasi</h1>
                <p className="text-zinc-500 text-sm font-medium">Tentukan parameter proyek Anda dengan presisi.</p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Step 1: Beban */}
              <div className="group space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold border border-zinc-700 group-hover:border-yellow-500 transition-colors">01</span>
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Parameter Beban</label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select className="bg-black/50 p-4 rounded-2xl border border-zinc-800 outline-none focus:border-yellow-600 transition-all text-sm font-medium" onChange={(e)=>setBeban(e.target.value)}>
                    <option value="">Pilih Beban...</option>
                    {bebanList.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <select className="bg-black/50 p-4 rounded-2xl border border-zinc-800 outline-none focus:border-yellow-600 transition-all text-sm font-medium" onChange={(e)=>setWBeban(parseFloat(e.target.value))}>
                    <option value="0">Tingkat Keyakinan...</option>
                    {userCFOptions.map(o => <option key={o.label} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Step 2: Lokasi */}
              <div className="group space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold border border-zinc-700 group-hover:border-yellow-500 transition-colors">02</span>
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Lokasi Proyek</label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select className="bg-black/50 p-4 rounded-2xl border border-zinc-800 outline-none focus:border-yellow-600 transition-all text-sm font-medium" onChange={(e)=>setLokasi(e.target.value)}>
                    <option value="">Pilih Lokasi...</option>
                    {lokasiList.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <select className="bg-black/50 p-4 rounded-2xl border border-zinc-800 outline-none focus:border-yellow-600 transition-all text-sm font-medium" onChange={(e)=>setWLokasi(parseFloat(e.target.value))}>
                    <option value="0">Tingkat Keyakinan...</option>
                    {userCFOptions.map(o => <option key={o.label} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>

              {/* Step 3: Fungsi */}
              <div className="group space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold border border-zinc-700 group-hover:border-yellow-500 transition-colors">03</span>
                  <label className="text-sm font-bold uppercase tracking-widest text-zinc-400">Fungsi Spesifik</label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <select className="bg-black/50 p-4 rounded-2xl border border-zinc-800 outline-none focus:border-yellow-600 transition-all text-sm font-medium" onChange={(e)=>setFungsi(e.target.value)}>
                    <option value="">Pilih Fungsi...</option>
                    {fungsiList.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                  <select className="bg-black/50 p-4 rounded-2xl border border-zinc-800 outline-none focus:border-yellow-600 transition-all text-sm font-medium" onChange={(e)=>setWFungsi(parseFloat(e.target.value))}>
                    <option value="0">Tingkat Keyakinan...</option>
                    {userCFOptions.map(o => <option key={o.label} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <button onClick={handleCalculate} className="w-full mt-12 bg-yellow-600 hover:bg-yellow-500 text-white py-6 rounded-3xl font-black text-xl uppercase italic transition-all shadow-xl shadow-yellow-600/20 active:scale-[0.98]">
              Dapatkan Rekomendasi
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto px-6 mt-10 space-y-16">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-black uppercase italic text-yellow-500 mb-2">Hasil Analisis</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-[0.3em] text-xs">Akurasi Berdasarkan Certainty Factor</p>
          </div>
          
          <div className="grid grid-cols-1 gap-12">
            {hasil.slice(0, 3).map((res, i) => (
              <div key={i} className="bg-zinc-900/80 rounded-[3rem] border border-zinc-800 overflow-hidden shadow-2xl">
                <div className="p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-start">
                  {/* Foto Produk */}
                  <div className="w-full lg:w-[400px] aspect-square bg-black rounded-[2rem] overflow-hidden border border-zinc-800 flex-shrink-0 relative group">
                    <img 
                      src={`/gambar-beton/${res.rule.produk}.jpg`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-duration-500" 
                      alt={res.rule.produk} 
                    />
                    <div className="absolute top-6 left-6 px-4 py-2 bg-yellow-600 text-white text-xs font-black rounded-full uppercase italic">
                      Rank #{i+1}
                    </div>
                  </div>

                  {/* Info Utama */}
                  <div className="flex-grow space-y-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-4">{res.rule.produk}</h3>
                        <div className="flex items-center gap-3">
                           <CheckCircle2 className="text-green-500 w-5 h-5" />
                           <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Mutu Beton: {res.rule.mutu}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-6xl font-black italic text-yellow-500 leading-none">{(res.finalCF * 100).toFixed(1)}%</p>
                        <p className="text-[10px] text-zinc-500 font-bold uppercase mt-2">Kecocokan</p>
                      </div>
                    </div>

                    {/* Dapur Perhitungan */}
                    <div className="mt-10 space-y-4 pt-8 border-t border-zinc-800">
                      <div className="flex items-center gap-2 mb-4">
                        <TableIcon className="w-4 h-4 text-yellow-600" />
                        <h4 className="text-xs font-black uppercase tracking-widest text-zinc-500">Rincian Matematis (Logika Pakar)</h4>
                      </div>
                      <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-black/30">
                        <table className="w-full text-left text-[11px] font-medium">
                          <thead>
                            <tr className="bg-zinc-800/50 text-zinc-400 uppercase font-black">
                              <th className="p-4">Kriteria</th>
                              <th className="p-4">MB</th>
                              <th className="p-4">User</th>
                              <th className="p-4">CF Sub</th>
                              <th className="p-4">Running CF</th>
                            </tr>
                          </thead>
                          <tbody className="text-zinc-300">
                            {res.steps.map((step, idx) => (
                              <tr key={idx} className="border-b border-zinc-800/50 last:border-0">
                                <td className="p-4 font-bold">{step.kriteria}</td>
                                <td className="p-4">{step.mb}</td>
                                <td className="p-4 text-yellow-500 font-black">{step.userWeight}</td>
                                <td className="p-4 font-mono">{(step.cfIndividual).toFixed(2)}</td>
                                <td className="p-4 text-green-500 font-black">{(step.runningCF).toFixed(4)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <p className="text-[10px] text-zinc-600 italic">
                        {"* Perhitungan: CF_combine = CF_old + CF_new * (1 - CF_old)"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => setHasil(null)} className="w-full py-5 border-2 border-zinc-800 rounded-3xl font-black uppercase text-zinc-500 hover:bg-zinc-900 transition-all tracking-widest text-sm">
            Ulangi Konsultasi
          </button>
        </div>
      )}
    </div>
  );
}