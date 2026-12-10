'use client';

import Link from 'next/link';

export default function SearchResultsError({ reset }) {
  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 py-12">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">
          Hasil pencarian belum dapat dimuat
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Terjadi kendala saat mengambil data kos. Coba lagi atau hapus filter
          untuk memulai pencarian baru.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Coba lagi
          </button>
          <Link
            href="/dashboard/pengguna"
            className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Reset filter
          </Link>
        </div>
      </div>
    </main>
  );
}
