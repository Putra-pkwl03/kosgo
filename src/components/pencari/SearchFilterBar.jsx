'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, CalendarDays, SlidersHorizontal, X } from 'lucide-react';

export default function SearchFilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [type, setType] = useState((searchParams.get('type') || '').toLowerCase());
  const [date, setDate] = useState(searchParams.get('date') || '');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (type) params.set('type', type);
    if (date) params.set('date', date);

    const queryString = params.toString();
    router.push(queryString ? `/dashboard/pencari?${queryString}` : '/dashboard/pencari');
  };

  const handleReset = () => {
    setQuery('');
    setType('');
    setDate('');
    router.push('/dashboard/pencari');
  };

  return (
    <form
      onSubmit={handleSearch}
      className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        {/* Input Lokasi / Nama Kos */}
        <div className="relative md:col-span-5">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama kos, alamat, atau kota..."
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Filter Tipe Kos */}
        <div className="relative md:col-span-3">
          <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="">Semua Tipe</option>
            <option value="putra">Kos Putra</option>
            <option value="putri">Kos Putri</option>
            <option value="campur">Kos Campur</option>
            <option value="apartemen">Apartemen</option>
          </select>
        </div>

        {/* Filter Tanggal Masuk */}
        <div className="relative md:col-span-2">
          <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Tombol Cari & Reset */}
        <div className="flex gap-2 md:col-span-2">
          <button
            type="submit"
            className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 cursor-pointer"
          >
            Cari
          </button>
          {(query || type || date) && (
            <button
              type="button"
              onClick={handleReset}
              title="Reset filter"
              className="flex items-center justify-center rounded-xl border border-slate-200 px-3 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </form>
  );
}