'use client';

import { Search, CalendarCheck, CreditCard, KeyRound } from 'lucide-react';

const panduanSteps = [
  {
    step: 1,
    title: 'Cari & Filter',
    desc: 'Gunakan filter lokasi, harga, dan fasilitas untuk menemukan kost yang sesuai kebutuhan kamu.',
    icon: Search,
  },
  {
    step: 2,
    title: 'Jadwalkan Survei atau Booking Langsung',
    desc: 'Pilih waktu yang tepat untuk melihat kost secara langsung atau booking langsung jika yakin.',
    icon: CalendarCheck,
  },
  {
    step: 3,
    title: 'Pembayaran Aman',
    desc: 'Lakukan pembayaran dengan berbagai metode yang aman dan terpercaya.',
    icon: CreditCard,
  },
  {
    step: 4,
    title: 'Check-in',
    desc: 'Terima kunci dan nikmati kost baru kamu dengan fasilitas lengkap.',
    icon: KeyRound,
  },
];

export default function PanduanBookingSection() {
  return (
    <section className="py-20 bg-slate-50/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Panduan Booking Kost untuk Pemula
          </h2>
          <div className="w-16 h-1.5 bg-emerald-500 mx-auto rounded-full" />
          <p className="text-slate-500 text-sm md:text-base font-normal pt-2">
            Ikuti langkah mudah ini untuk booking kost impian kamu
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {panduanSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center relative group"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center text-slate-900 shadow-md group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-9 h-9 text-slate-900 stroke-[2.2]" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-emerald-700 text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-sm">
                    {item.step}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}