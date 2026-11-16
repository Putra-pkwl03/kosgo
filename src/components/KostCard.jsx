'use client';

import Image from 'next/image';
import { Heart, MapPin, Eye, Wifi, Tv, Bed, Wind } from 'lucide-react';

export default function KostCard({ item }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer w-[280px] sm:w-[300px] shrink-0">
      {/* Gambar Kost */}
      <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badge Sisa Kamar */}
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1 rounded-full">
          {item.remaining}
        </div>
        {/* Tombol Favorit */}
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-slate-600 hover:text-red-500 hover:bg-white transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Detail Konten */}
      <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
        {/* Type & Gender + Views */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5">
            <span className="bg-emerald-50 text-emerald-600 font-semibold px-2.5 py-0.5 rounded-md flex items-center gap-1">
              <span>🏠</span> {item.type}
            </span>
            <span className="bg-emerald-50 text-emerald-600 font-semibold px-2.5 py-0.5 rounded-md flex items-center gap-1">
              <span>👥</span> {item.gender}
            </span>
          </div>
          <div className="flex items-center gap-1 text-slate-400 font-medium">
            <Eye className="w-3.5 h-3.5" />
            <span>{item.views}</span>
          </div>
        </div>

        {/* Judul Kost */}
        <h3 className="font-bold text-slate-900 text-base line-clamp-1 hover:text-emerald-600 transition-colors">
          {item.title}
        </h3>

        {/* Lokasi */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
          <span className="truncate">{item.location}</span>
        </div>

        {/* Fasilitas */}
        <div className="flex items-center gap-2 pt-1">
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-600" title="WiFi">
            <Wifi className="w-3.5 h-3.5" />
          </div>
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-600" title="AC">
            <Wind className="w-3.5 h-3.5" />
          </div>
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-600" title="Kasur">
            <Bed className="w-3.5 h-3.5" />
          </div>
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-600" title="TV">
            <Tv className="w-3.5 h-3.5" />
          </div>
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-600 text-xs font-bold px-2">
            +2
          </div>
        </div>

        {/* Harga */}
        <div className="pt-2 border-t border-slate-100 flex items-baseline gap-1">
          <span className="text-xs text-slate-500 font-semibold">Rp</span>
          <span className="text-lg font-black text-slate-900">{item.price}</span>
          <span className="text-xs text-slate-400 font-medium">/ bulan</span>
        </div>
      </div>
    </div>
  );
}