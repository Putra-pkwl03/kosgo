import Link from 'next/link';
import {
  UserCheck,
  CalendarCheck2,
  KeyRound,
  MessageCircle,
  LogIn,
} from 'lucide-react';

const STEPS = [
  {
    step: '01',
    icon: UserCheck,
    title: 'Daftar / Login Akun di Website',
    description:
      'Buat akun pencari kos dalam hitungan detik atau masuk menggunakan akun yang sudah terdaftar.',
  },
  {
    step: '02',
    icon: CalendarCheck2,
    title: 'Pilih Kamar Kosong & Tanggal Masuk',
    description:
      'Pilih unit Putra, Putri, atau Campur yang masih tersedia, lalu tentukan tanggal rencana masuk.',
  },
  {
    step: '03',
    icon: KeyRound,
    title: 'Konfirmasi & Kamar Siap Ditempati',
    description:
      'Admin Kos menyetujui pesananmu, selesaikan pembayaran, dan kamar siap kamu tempati.',
  },
];

function formatWaLink(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits) return 'https://wa.me/6281234567890';
  const normalized = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  const text = encodeURIComponent(
    'Halo Admin KosGo, saya ingin bertanya ketersediaan kamar dan menjadwalkan survei lokasi kos.'
  );
  return `https://wa.me/${normalized}?text=${text}`;
}

export default function BookingFlowContact({ whatsappNumber }) {
  const waHref = formatWaLink(whatsappNumber);

  return (
    <section id="cara-pesan" className="py-14 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      {/* 3 Langkah Mudah Sewa Kamar */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#00a79d]">
            Alur Pemesanan Singkat
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            3 Langkah Mudah Sewa Kamar di KosGo
          </h2>
          <p className="text-sm text-slate-600">
            Proses pengajuan kamar tercatat rapi dari awal hingga kamar siap huni.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-2xs space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50 text-[#00a79d] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-slate-200">
                    {item.step}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Banner Kontak Langsung / Tanya Pengelola */}
      <div className="rounded-3xl bg-slate-900 text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-teal-300">
            Butuh Survei Lokasi Terlebih Dahulu?
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
            Tanya Pengelola atau Jadwalkan Kunjungan Langsung
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Masih ragu menentukan pilihan kamar? Hubungi pengelola KosGo via WhatsApp untuk tanya detail fasilitas atau janjian survei lokasi sebelum melakukan booking di website.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-lg shadow-emerald-500/20 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat WhatsApp Pengelola</span>
          </a>

          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 text-sm font-bold transition-colors"
          >
            <LogIn className="w-4 h-4 text-[#00a79d]" />
            <span>Masuk &amp; Pesan Online</span>
          </Link>
        </div>
      </div>
    </section>
  );
}