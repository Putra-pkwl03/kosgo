'use client';

import { useState } from 'react';
import { MapPin, Users, Building2, CalendarCheck, Images } from 'lucide-react';

export default function DetailKostCard({ kost, roomStatus, onScrollToBooking }) {
  const images =
    Array.isArray(kost?.images) && kost.images.length > 0
      ? kost.images
      : [kost?.image || '/images/kos1.png'];

  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex] || images[0] || '/images/kos1.png';

  const priceNum = Number(kost?.price || 0);
  const priceFormatted =
    kost?.priceFormatted || (priceNum > 0 ? priceNum.toLocaleString('id-ID') : 'Hubungi Pemilik');

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm">
      {/* Foto Utama */}
      <div className="relative h-64 sm:h-80 w-full bg-slate-100">
        <img
          src={activeImage}
          alt={kost?.title || 'Foto Kos'}
          className="w-full h-full object-cover"
        />
        {images.length > 1 && (
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-xl bg-slate-900/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
            <Images className="w-3.5 h-3.5" />
            <span>
              {activeIndex + 1} / {images.length}
            </span>
          </div>
        )}
      </div>

      {/* Thumbnail Foto */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto px-5 pt-4">
          {images.map((imgUrl, idx) => (
            <button
              key={`${imgUrl}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#00a79d] ring-2 ring-[#00a79d]/20'
                  : 'border-slate-200 opacity-75 hover:opacity-100'
              }`}
            >
              <img
                src={imgUrl}
                alt={`Foto ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Detail & Harga */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {kost?.type && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                <Building2 className="w-3.5 h-3.5 text-[#00a79d]" />
                {kost.type}
              </span>
            )}
            {kost?.gender && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-[#008f86]">
                <Users className="w-3.5 h-3.5" />
                {kost.gender}
              </span>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            {kost?.title || 'Properti Kos'}
          </h1>

          <p className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-500">
            <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <span>{kost?.location || kost?.address || '-'}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Harga Sewa / Bulan
            </p>
            <p className="text-xl sm:text-2xl font-black text-[#008f86]">
              {priceNum > 0 ? `Rp ${priceFormatted}` : priceFormatted}
            </p>
          </div>

          <button
            type="button"
            disabled={roomStatus?.isFull}
            onClick={onScrollToBooking}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#00a79d] hover:bg-[#008f86] disabled:bg-slate-300 disabled:cursor-not-allowed px-5 py-3 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{roomStatus?.isFull ? 'Kamar Penuh' : 'Pesan Sekarang'}</span>
          </button>
        </div>

        {kost?.description && (
          <div className="space-y-1.5 pt-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Deskripsi & Fasilitas
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {kost.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}