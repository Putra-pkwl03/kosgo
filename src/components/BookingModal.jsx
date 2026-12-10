'use client';

import { useState } from 'react';
import { X, Calendar, MapPin, CheckCircle2, User, Phone, Clock } from 'lucide-react';

function getInitialDate(defaultDate) {
  if (defaultDate) return defaultDate;
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingModal({ kost, defaultDate, onClose }) {
  // Gunakan ID kos atau timestamp sebagai key agar state form otomatis ter-reset bersih setiap kali modal dibuka/ganti kos
  const [nama, setNama] = useState('');
  const [noWa, setNoWa] = useState('');
  const [tanggalMasuk, setTanggalMasuk] = useState(() => getInitialDate(defaultDate));
  const [durasi, setDurasi] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!kost) return null;

  const numericPrice =
    typeof kost.price === 'string'
      ? Number(kost.price.replace(/\./g, ''))
      : Number(kost.price) || 0;

  const totalHarga = numericPrice * durasi;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        {/* Header Modal */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-lg text-slate-800">
            {isSubmitted ? 'Pemesanan Berhasil!' : 'Ajukan Pemesanan Kos'}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          /* Tampilan Sukses Pemesanan */
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">Booking Terkirim!</h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              Permintaan sewa kamar di <span className="font-semibold text-slate-800">{kost.title}</span> untuk tanggal masuk{' '}
              <span className="font-semibold text-[#00a79d]">{tanggalMasuk || 'Segera'}</span> selama{' '}
              <span className="font-semibold">{durasi} bulan</span> telah dicatat. Pemilik kos akan segera menghubungi WhatsApp Anda.
            </p>
            <div className="bg-slate-50 p-4 rounded-2xl text-left text-xs space-y-1.5 text-slate-600 border border-slate-100">
              <div className="flex justify-between">
                <span>Pemesan:</span>
                <span className="font-semibold text-slate-800">{nama}</span>
              </div>
              <div className="flex justify-between">
                <span>No. WhatsApp:</span>
                <span className="font-semibold text-slate-800">{noWa}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200 text-sm">
                <span className="font-semibold">Total Estimasi:</span>
                <span className="font-bold text-[#00a79d]">
                  Rp {totalHarga.toLocaleString('id-ID')}
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 bg-[#00a79d] hover:bg-[#008f86] text-white font-semibold rounded-xl transition-colors cursor-pointer mt-2"
            >
              Selesai
            </button>
          </div>
        ) : (
          /* Form Pemesanan */
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Info Ringkas Kos */}
            <div className="flex gap-4 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <img
                src={kost.image}
                alt={kost.title}
                className="w-20 h-20 rounded-xl object-cover shrink-0 bg-slate-200"
              />
              <div className="space-y-1">
                <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-teal-100 text-[#00a79d] rounded-md">
                  {kost.type} • {kost.gender}
                </span>
                <h4 className="font-bold text-slate-800 text-base leading-snug">{kost.title}</h4>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {kost.location}
                </p>
                <p className="text-sm font-bold text-[#00a79d]">
                  Rp {kost.priceFormatted || numericPrice.toLocaleString('id-ID')}{' '}
                  <span className="text-xs font-normal text-slate-500">/ bulan</span>
                </p>
              </div>
            </div>

            {/* Input Data Pemesan */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#00a79d]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor WhatsApp Aktif
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={noWa}
                    onChange={(e) => setNoWa(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#00a79d]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Mulai Ngekos
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      required
                      value={tanggalMasuk}
                      onChange={(e) => setTanggalMasuk(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#00a79d]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Durasi Sewa
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={durasi}
                      onChange={(e) => setDurasi(Number(e.target.value))}
                      className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:border-[#00a79d] bg-white cursor-pointer"
                    >
                      <option value={1}>1 Bulan</option>
                      <option value={3}>3 Bulan</option>
                      <option value={6}>6 Bulan</option>
                      <option value={12}>12 Bulan (1 Tahun)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Rincian Total */}
            <div className="p-3.5 bg-teal-50/70 rounded-2xl flex items-center justify-between border border-teal-100">
              <div>
                <p className="text-xs text-slate-500">Total Pembayaran ({durasi} Bulan)</p>
                <p className="text-lg font-extrabold text-[#00a79d]">
                  Rp {totalHarga.toLocaleString('id-ID')}
                </p>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#00a79d] hover:bg-[#008f86] text-white text-sm font-semibold rounded-xl shadow-md transition-all cursor-pointer"
              >
                Konfirmasi Pesan
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}