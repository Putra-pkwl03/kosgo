import { GraduationCap, Store, MapPin, Navigation } from 'lucide-react';

const CAMPUS_ACCESS = [
  { name: 'Universitas Jenderal Achmad Yani Yogyakarta (UNJAYA)', time: '5 menit (± 1,2 km)' },
  { name: 'Kawasan Kampus Ringroad Barat & Gamping', time: '8 menit (± 2,5 km)' },
  { name: 'Universitas Muhammadiyah Yogyakarta (UMY)', time: '10 menit (± 3,4 km)' },
];

const PUBLIC_FACILITIES = [
  { name: 'Warung Makan & Kuliner Mahasiswa', time: '2 menit jalan kaki' },
  { name: 'Minimarket (Indomaret / Alfamart) & ATM', time: '3 menit (± 500 m)' },
  { name: 'Laundry Kiloan, Apotek & Klinik Kesehatan', time: '4 menit (± 800 m)' },
  { name: 'Akses Jalan Raya Utama & Halte Transportasi', time: '3 menit (± 600 m)' },
];

export default function LocationAccessSection() {
  return (
    <section id="lokasi" className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#00a79d]">
          Lokasi &amp; Akses Terdekat
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Dekat Kampus, Kuliner, dan Fasilitas Harian
        </h2>
        <p className="text-sm text-slate-600">
          Hemat waktu perjalanan harian dengan posisi hunian yang mudah dijangkau dari jalan raya utama.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Daftar Jarak Tempuh */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#00a79d] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Kampus Terdekat</h3>
                <p className="text-xs text-slate-500">Estimasi waktu tempuh berkendara</p>
              </div>
            </div>

            <ul className="space-y-2.5">
              {CAMPUS_ACCESS.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-xs"
                >
                  <span className="font-semibold text-slate-800">{item.name}</span>
                  <span className="font-bold text-[#008f86] bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full shrink-0">
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Fasilitas Umum</h3>
                <p className="text-xs text-slate-500">Kebutuhan sehari-hari di sekitar kos</p>
              </div>
            </div>

            <ul className="space-y-2.5">
              {PUBLIC_FACILITIES.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-xs"
                >
                  <span className="font-semibold text-slate-800">{item.name}</span>
                  <span className="font-bold text-slate-700 bg-white border border-slate-200 px-2.5 py-1 rounded-full shrink-0">
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Embed Peta Google Maps */}
        <div className="lg:col-span-6 flex flex-col rounded-3xl border border-slate-200/80 bg-white overflow-hidden shadow-2xs">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-500" />
              <span className="text-sm font-extrabold text-slate-900">
                Peta Lokasi Area KosGo
              </span>
            </div>
            <a
              href="https://maps.google.com/?q=Sleman+Yogyakarta"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#00a79d] hover:underline"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Buka Rute</span>
            </a>
          </div>

          <div className="flex-1 min-h-[320px] bg-slate-100">
            <iframe
              title="Peta Lokasi KosGo"
              src="https://www.google.com/maps?q=Sleman,Yogyakarta&output=embed"
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}