'use client';

import React from 'react';
import { Play } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="w-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white py-12 md:py-16 overflow-hidden shadow-lg">
      {/* Container disamakan persis dengan bagian FAQ: max-w-6xl mx-auto px-6 */}
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Teks & Tombol Sisi Kiri */}
        <div className="space-y-4 max-w-xl text-center lg:text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
            Lagi cari Kost? Butuh tempat tinggal yang nyaman?
          </h2>
          <p className="text-emerald-50 text-sm md:text-base font-medium opacity-90">
            Cari di <span className="font-bold text-yellow-300">#PAPIKOST</span> aja! Download aplikasi dan mulai cari kost Anda hari ini.
          </p>
          
          <div className="pt-2 flex justify-center lg:justify-start">
            <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-bold text-sm md:text-base flex items-center gap-3 shadow-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer">
              <Play className="w-4 h-4 fill-white text-white" />
              <span>Daftar sebagai Penghuni</span>
            </button>
          </div>
        </div>

        {/* Karakter & QR Code Sisi Kanan */}
        <div className="flex items-center gap-6 shrink-0">
          {/* Gambar Karakter Maskot */}
          <div className="w-32 md:w-40 h-auto pointer-events-none">
            <img
              src="/images/foto2.png"
              alt="Maskot PapiKost"
              className="w-full h-full object-contain drop-shadow-md"
            />
          </div>

          {/* QR Code Card */}
          <div className="bg-white p-3 md:p-4 rounded-2xl shadow-xl flex flex-col items-center border border-emerald-100">
            <img
              src="/images/qr-code.jfif"
              alt="QR Code PapiKost"
              className="w-24 h-24 md:w-28 md:h-28 object-contain"
            />
          </div>
        </div>

      </div>
    </section>
  );
}