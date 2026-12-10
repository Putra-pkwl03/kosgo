'use client';

import Link from 'next/link';
import {
  CalendarCheck,
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  Ban,
  ArrowRight,
  Search,
} from 'lucide-react';

const STATUS_CONFIG = {
  PENDING: {
    label: 'Menunggu Konfirmasi',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: Clock,
  },
  CONFIRMED: {
    label: 'Diterima',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  APPROVED: {
    label: 'Diterima',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  REJECTED: {
    label: 'Ditolak',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: XCircle,
  },
  CANCELLED: {
    label: 'Dibatalkan',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200',
    icon: Ban,
  },
};

function formatTanggal(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function formatRupiah(num) {
  const n = Number(num || 0);
  return Number.isFinite(n) ? n.toLocaleString('id-ID') : '0';
}

export default function RiwayatBookingClient({ initialBookings = [] }) {
  const bookings = Array.isArray(initialBookings) ? initialBookings : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-2xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2.5">
            <CalendarCheck className="w-6 h-6 text-[#00a79d]" />
            <span>Pesanan Saya</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Pantau status pengajuan sewa kamar kos yang telah Anda kirimkan.
          </p>
        </div>

        <Link
          href="/dashboard/pengguna#hasil-pencarian-kos"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#00a79d] hover:bg-[#008f86] text-white text-xs sm:text-sm font-bold transition-colors self-start sm:self-auto"
        >
          <Search className="w-4 h-4" />
          <span>Cari Kos Lainnya</span>
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center space-y-4 shadow-2xs">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 text-[#00a79d] flex items-center justify-center mx-auto">
            <CalendarCheck className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-slate-900">
              Belum Ada Pesanan Kamar
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Anda belum pernah mengajukan pemesanan kamar. Pilih kos pada daftar rekomendasi lalu isi form pemesanan.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/dashboard/pengguna"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors"
            >
              <span>Jelajahi Daftar Kos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((item) => {
            const prop = item.property || {};
            const imgUrl =
              Array.isArray(prop.images) && prop.images[0]?.url
                ? prop.images[0].url
                : '/images/kos1.png';
            const normalizedStatus = String(item.status || 'PENDING').toUpperCase();
            const statusInfo = STATUS_CONFIG[normalizedStatus] || STATUS_CONFIG.PENDING;
            const StatusIcon = statusInfo.icon;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
              >
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center min-w-0 flex-1">
                  <img
                    src={imgUrl}
                    alt={prop.title || 'Properti Kos'}
                    className="w-full sm:w-28 h-40 sm:h-24 rounded-2xl object-cover border border-slate-200 shrink-0"
                  />

                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border ${statusInfo.badgeClass}`}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span>{statusInfo.label}</span>
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        #{item.id}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-slate-900 truncate">
                      {prop.title || 'Properti Kos'}
                    </h2>

                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span className="truncate">
                        {[prop.address, prop.city].filter(Boolean).join(', ') || '-'}
                      </span>
                    </p>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-xs text-slate-600">
                      <span>
                        Tanggal Masuk:{' '}
                        <strong className="text-slate-900">
                          {formatTanggal(item.startDate)}
                        </strong>
                      </span>
                      <span>
                        Harga:{' '}
                        <strong className="text-[#00a79d]">
                          Rp {formatRupiah(prop.price)} / bulan
                        </strong>
                      </span>
                    </div>

                    {normalizedStatus === 'REJECTED' && item.rejectionReason && (
                      <p className="text-xs text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2 mt-2">
                        Alasan penolakan: {item.rejectionReason}
                      </p>
                    )}
                  </div>
                </div>

                {prop.id && (
                  <Link
                    href={`/dashboard/pengguna/${prop.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 text-xs font-bold text-slate-700 transition-colors shrink-0"
                  >
                    <span>Lihat Detail Kos</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}