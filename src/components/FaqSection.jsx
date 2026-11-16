'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqList = [
  {
    id: 1,
    question: 'Bagaimana cara booking kost di PapiKost?',
    answer:
      'Anda bisa booking kost dengan mudah melalui website atau aplikasi PapiKost. Pilih kost yang diinginkan, tentukan tanggal check-in, lakukan pembayaran, dan terima konfirmasi booking. Namun perlu dipahami bahwa tidak semua pengelola sudah mengaktifkan fitur ini dan lebih baik melakukan survey lokasi terlebih dahulu sebelum memutuskan.',
  },
  {
    id: 2,
    question: 'Apakah bisa lihat kost sebelum booking?',
    answer:
      'Ya, sangat disarankan! Anda dapat membuat janji survey lokasi langsung dengan pemilik atau pengelola kost melalui tombol "Jadwalkan Survey" yang tersedia di halaman detail kost.',
  },
  {
    id: 3,
    question: 'Apa yang terjadi jika ingin pindah kost?',
    answer:
      'Ketentuan pembatalan atau kepindahan tergantung pada kebijakan masing-masing pemilik kost dan perjanjian sewa yang telah disepakati saat pertama kali melakukan booking.',
  },
  {
    id: 4,
    question: 'Apakah ada jaminan keamanan deposit?',
    answer:
      'Seluruh transaksi yang dilakukan melalui platform PapiKost dilindungi oleh sistem pembayaran resmi, sehingga uang deposit Anda dijamin aman hingga proses check-in selesai.',
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative py-16 md:py-24 bg-[#f8fafc] text-slate-800 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative">

        {/* Gambar Karakter - Lebih Besar, Digeser Lebih Jauh ke Kiri (-left-24), & Rata Tengah Vertikal */}
        <div className="hidden lg:flex absolute -left-24 xl:-left-28 top-1/2 -translate-y-1/2 items-center justify-center w-80 h-80 pointer-events-none z-10">
          {/* Latar Belakang Bulatan Warna Keputihan Halus */}
          <div className="w-64 h-64 rounded-full bg-white/40 border border-slate-200/50 absolute shadow-sm" />
          <img
            src="/images/foto1.png"
            alt="Ilustrasi PapiKost"
            className="w-full h-full object-contain relative z-10"
          />
        </div>

        {/* Card Pertanyaan */}
        <div className="relative z-20 max-w-3xl mx-auto">
          {/* Header Section */}
          <div className="text-center space-y-2 mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 flex flex-col items-center">
              <span>Pertanyaan yang Sering Ditanyakan</span>
              <span className="w-10 h-1 bg-emerald-500 rounded-full mt-2 inline-block" />
            </h2>
            <p className="text-slate-400 text-xs md:text-sm font-normal pt-1">
              Jawaban untuk pertanyaan umum seputar PapiKost
            </p>
          </div>

          {/* List Card Accordion FAQ */}
          <div className="space-y-4">
            {faqList.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden ${isOpen
                    ? 'border-emerald-500/80 shadow-md ring-1 ring-emerald-500/10'
                    : 'border-slate-100/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-slate-200'
                    }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full py-5 px-7 text-left flex items-center justify-between gap-4 font-bold text-slate-800 text-sm md:text-base focus:outline-none cursor-pointer"
                  >
                    <span>{faq.question}</span>

                    {/* Bulatan Panah: Berwarna Hijau Saat Diklik (isOpen), Putih/Grey Saat Tertutup */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-100/80 text-slate-500 hover:bg-slate-200/70'
                        }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-7 pb-5 pt-0 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-100/60">
                      <p className="pt-3">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}