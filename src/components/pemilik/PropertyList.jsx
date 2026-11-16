'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Pencil, Trash2 } from 'lucide-react';

const STATUS_LABELS = {
  PENDING: 'Menunggu verifikasi',
  APPROVED: 'Terverifikasi',
  REJECTED: 'Perlu diperbaiki',
};

const TYPE_LABELS = {
  PUTRA: 'Kos Putra',
  PUTRI: 'Kos Putri',
  CAMPUR: 'Kos Campur',
  APARTEMEN: 'Apartemen',
};

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export default function PropertyList({ properties }) {
  const router = useRouter();
  const [deletingId, setDeletingId] = useState('');
  const [error, setError] = useState('');

  const deleteProperty = async (property) => {
    if (!window.confirm(`Hapus "${property.title}"? Tindakan ini tidak dapat dibatalkan.`)) return;

    setDeletingId(property.id);
    setError('');
    try {
      const response = await fetch(`/api/properties/${property.id}`, { method: 'DELETE' });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Kos gagal dihapus.');
      router.refresh();
    } catch (deleteError) {
      setError(deleteError.message || 'Kos gagal dihapus. Silakan coba lagi.');
    } finally {
      setDeletingId('');
    }
  };

  if (properties.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
        <h2 className="text-lg font-bold text-slate-900">Belum ada data kos</h2>
        <p className="mt-2 text-sm text-slate-500">Tambahkan properti pertama Anda untuk mulai mengelolanya.</p>
        <Link
          href="/dashboard/pemilik/tambah-kos"
          className="mt-5 inline-flex rounded-xl bg-[#00a79d] px-5 py-3 text-sm font-bold text-white hover:bg-[#008e85]"
        >
          Tambah kos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {properties.map((property) => (
        <article
          key={property.id}
          className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-[180px_1fr] sm:p-5"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 sm:aspect-auto sm:min-h-36">
            <Image
              src={property.images[0]?.url || '/images/kos1.png'}
              alt={`Foto ${property.title}`}
              fill
              sizes="(max-width: 640px) 100vw, 180px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">{property.title}</h2>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  property.verificationStatus === 'APPROVED'
                    ? 'bg-emerald-50 text-emerald-700'
                    : property.verificationStatus === 'REJECTED'
                      ? 'bg-red-50 text-red-700'
                      : 'bg-amber-50 text-amber-700'
                }`}>
                  {STATUS_LABELS[property.verificationStatus] || property.verificationStatus}
                </span>
              </div>
              <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00a79d]" />
                <span>{property.address}, {property.city || ''}</span>
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {TYPE_LABELS[property.type] || property.type} · {property.roomCount} tipe kamar
                {property.startingPrice !== null && (
                  <> · mulai {currencyFormatter.format(property.startingPrice)}/bulan</>
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={`/dashboard/pemilik/${property.id}/edit`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Pencil className="h-4 w-4" /> Edit data kos
              </Link>
              <button
                type="button"
                onClick={() => deleteProperty(property)}
                disabled={deletingId === property.id}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                {deletingId === property.id ? 'Menghapus...' : 'Hapus kos'}
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
