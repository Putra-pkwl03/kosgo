'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';

const popularKostData = [
  {
    title: 'Kost Populer di Indonesia',
    links: [
      'Kost di Jakarta',
      'Kost di Yogyakarta',
      'Kost di Surabaya',
      'Kost di Bandung',
      'Kost di Bali',
      'Kost di Medan',
      'Kost di Semarang',
    ],
  },
  {
    title: 'Kost Sekitar Kampus',
    links: [
      'Kost dekat BINUS',
      'Kost dekat Universitas Trisakti',
      'Kost dekat Universitas Tarumanagara',
      'Kost dekat Universitas Indonesia',
      'Kost dekat Itenas',
      'Kost dekat ITS',
      'Kost dekat ITB',
    ],
  },
  {
    title: 'Kost Sekitar Tempat Wisata',
    links: [
      'Kost dekat Pantai Kuta Bali',
      'Kost dekat Malioboro',
      'Kost dekat Jakarta Kota',
      'Kost dekat Pasteur',
      'Kost dekat Danau Toba',
    ],
  },
];

export default function PopularLinks() {
  return (
    <section className="w-full py-12 bg-white text-slate-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {popularKostData.map((section, idx) => (
            <div key={idx} className="space-y-4">
              {/* Judul Kategori dengan Garis Hijau di Bawah */}
              <div className="border-b-2 border-emerald-500 pb-2">
                <h3 className="font-bold text-slate-900 text-base md:text-lg">
                  {section.title}
                </h3>
              </div>

              {/* Daftar Link Item */}
              <ul className="space-y-2.5 text-xs md:text-sm text-slate-500">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a
                      href="#"
                      className="flex items-center gap-1.5 hover:text-emerald-600 transition-colors duration-150 group"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                      <span>{link}</span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* Tombol "Lihat semua..." Khusus Kolom Ke-3 */}
              {idx === 2 && (
                <div className="pt-2">
                  <a
                    href="#"
                    className="text-xs md:text-sm font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
                  >
                    <span>Lihat semua kost di Papi Kost</span>
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}