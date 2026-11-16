'use client';

import { MapPin, Coins, ShieldCheck, Wifi, Users, FileText } from 'lucide-react';

const tipsList = [
  {
    id: 1,
    title: 'Pilih Lokasi Strategis',
    desc: 'Pastikan lokasi kost dekat dengan tempat aktivitas sehari-hari seperti kampus, kantor, atau fasilitas umum',
    icon: MapPin,
  },
  {
    id: 2,
    title: 'Sesuaikan dengan Budget',
    desc: 'Tetapkan budget yang realistis dan perhitungkan biaya tambahan seperti listrik, air, dan internet',
    icon: Coins,
  },
  {
    id: 3,
    title: 'Keamanan adalah Prioritas',
    desc: 'Pastikan kost memiliki sistem keamanan yang baik seperti CCTV, penjaga, atau akses pintu yang aman',
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: 'Periksa Fasilitas',
    desc: 'Pastikan fasilitas yang ditawarkan sesuai dengan kebutuhan dan gaya hidup Anda',
    icon: Wifi,
  },
  {
    id: 5,
    title: 'Perhatikan Lingkungan',
    desc: 'Lingkungan yang tenang dan tetangga yang baik akan membuat tinggal di kost lebih nyaman',
    icon: Users,
  },
  {
    id: 6,
    title: 'Baca Peraturan Kost',
    desc: 'Pahami peraturan kost sebelum memutuskan untuk tinggal agar tidak ada masalah di kemudian hari',
    icon: FileText,
  },
];

export default function TipsMencariKostSection() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center space-y-3 mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Tips Mencari <span className="border-b-4 border-emerald-500 pb-1 text-white">Kost</span> yang Tepat
          </h2>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto font-normal">
            Panduan praktis untuk menemukan kost yang sesuai dengan kebutuhan dan budget Anda
          </p>
        </div>

        {/* Grid 6 Kartu Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tipsList.map((tip) => {
            const IconComponent = tip.icon;
            return (
              <div
                key={tip.id}
                className="bg-slate-800/80 border border-slate-700/60 rounded-2xl p-8 flex flex-col items-center text-center hover:border-emerald-500/50 hover:shadow-emerald-500/10 transition-all duration-300 shadow-xl group"
              >
                {/* Icon Box - Hijau Emerald dengan Text Gelap */}
                <div className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center text-slate-950 shadow-lg shadow-emerald-500/20 mb-6 group-hover:scale-105 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 stroke-[2.2]" />
                </div>

                {/* Judul Tips */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {tip.title}
                </h3>

                {/* Deskripsi */}
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                  {tip.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}