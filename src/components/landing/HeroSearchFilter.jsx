'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search,
  MapPin,
  Calendar,
  Home,
  SlidersHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react';

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

const SHORT_MONTHS_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

const DAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

const PROPERTY_OPTIONS = [
  { value: '', label: 'Semua tipe' },
  { value: 'putra', label: 'Kos Putra' },
  { value: 'putri', label: 'Kos Putri' },
  { value: 'campur', label: 'Kos Campur' },
];

export default function HeroSearchFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [location, setLocation] = useState(searchParams.get('q') || '');
  const [entryDate, setEntryDate] = useState(searchParams.get('date') || '');
  const [propertyType, setPropertyType] = useState(searchParams.get('type') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [availableOnly, setAvailableOnly] = useState(
    searchParams.get('availableOnly') === 'true'
  );
  const [filterError, setFilterError] = useState('');

  // State untuk kontrol buka/tutup popup kalender & dropdown tipe
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  // State navigasi bulan & tahun di kalender kustom
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const calendarRef = useRef(null);
  const typeRef = useRef(null);
  const advancedRef = useRef(null);
  const todayDate = new Date();
  const todayIso = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(
    2,
    '0'
  )}-${String(todayDate.getDate()).padStart(2, '0')}`;

  // Menutup popup saat klik di luar area
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setIsCalendarOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target)) {
        setIsTypeOpen(false);
      }
      if (advancedRef.current && !advancedRef.current.contains(event.target)) {
        setIsAdvancedOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilterError('');

    const minValue = minPrice.trim() ? Number(minPrice) : null;
    const maxValue = maxPrice.trim() ? Number(maxPrice) : null;
    if (
      (minValue !== null && (!Number.isFinite(minValue) || minValue < 0)) ||
      (maxValue !== null && (!Number.isFinite(maxValue) || maxValue < 0)) ||
      (minValue !== null && maxValue !== null && minValue > maxValue)
    ) {
      setFilterError('Periksa kembali rentang harga yang Anda masukkan.');
      setIsAdvancedOpen(true);
      return;
    }

    const params = new URLSearchParams();
    if (location.trim()) params.set('q', location.trim());
    if (entryDate) params.set('date', entryDate);
    if (propertyType) params.set('type', propertyType);
    if (minValue !== null) params.set('minPrice', String(minValue));
    if (maxValue !== null) params.set('maxPrice', String(maxValue));
    if (availableOnly) params.set('availableOnly', 'true');

    // Tetap di landing page dengan membawa parameter filter
    const queryString = params.toString();
    router.push(queryString ? `/?${queryString}` : '/', { scroll: false });
    setIsAdvancedOpen(false);

    // Scroll halus ke section daftar hasil pencarian
    const resultSection = document.getElementById('hasil-pencarian-kos');
    if (resultSection) {
      resultSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Format tampilan tanggal yang ramah pengguna (contoh: 15 Nov 2026)
  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-').map(Number);
    return `${day} ${SHORT_MONTHS_ID[month - 1]} ${year}`;
  };

  // Helper perhitungan hari dalam bulan
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleSelectDay = (day) => {
    const formattedMonth = String(month + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const selectedDate = `${year}-${formattedMonth}-${formattedDay}`;
    if (selectedDate < todayIso) return;
    setEntryDate(selectedDate);
    setIsCalendarOpen(false);
  };

  const handlePrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const selectedTypeLabel =
    PROPERTY_OPTIONS.find((opt) => opt.value === propertyType)?.label || 'Semua tipe';
  const activeAdvancedFilters =
    Number(Boolean(minPrice)) + Number(Boolean(maxPrice)) + Number(availableOnly);

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl lg:rounded-full p-2.5 sm:p-3 lg:p-2 shadow-2xl text-slate-700 max-w-5xl mx-auto border border-white/20 relative z-20">
      <form
        onSubmit={handleSearch}
        className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2 lg:gap-0"
      >
        {/* Container Input Utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-1 lg:items-center gap-2 lg:gap-0 w-full">
          
          {/* 1. Input Lokasi */}
          <div className="flex items-center gap-3 w-full px-4 py-2.5 lg:py-2 border-b md:border-b-0 md:border-r border-slate-100 lg:border-slate-200">
            <MapPin className="w-5 h-5 text-slate-800 fill-slate-800 stroke-white shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Cari lokasi, nama gedung..."
              className="w-full bg-transparent text-sm focus:outline-none text-slate-700 placeholder-slate-400 font-normal"
            />
          </div>

          {/* 2. Input Tanggal (Custom Modern Calendar) */}
          <div
            ref={calendarRef}
            className="relative flex items-center gap-3 w-full px-4 py-2.5 lg:py-2 border-b md:border-b-0 lg:border-r border-slate-100 lg:border-slate-200"
          >
            <button
              type="button"
              onClick={() => {
                setIsCalendarOpen(!isCalendarOpen);
                setIsTypeOpen(false);
                setIsAdvancedOpen(false);
              }}
              className="flex items-center gap-3 w-full text-left focus:outline-none cursor-pointer"
            >
              <Calendar className="w-5 h-5 text-[#00a79d] shrink-0" />
              <span
                className={`text-sm truncate ${
                  entryDate ? 'text-slate-800 font-medium' : 'text-slate-400 font-normal'
                }`}
              >
                {entryDate ? formatDisplayDate(entryDate) : 'Pilih tanggal masuk'}
              </span>
            </button>

            {/* Popup Kalender Kustom */}
            {isCalendarOpen && (
              <div className="absolute left-0 top-full mt-3 w-72 sm:w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 z-50 text-slate-800">
                {/* Header Navigasi Bulan & Tahun */}
                <div className="flex items-center justify-between mb-3">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                    aria-label="Bulan sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold text-slate-800">
                    {MONTHS_ID[month]} {year}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
                    aria-label="Bulan berikutnya"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Nama Hari */}
                <div className="grid grid-cols-7 text-center mb-1.5">
                  {DAYS_ID.map((dayName) => (
                    <span
                      key={dayName}
                      className="text-[11px] font-semibold text-slate-400 uppercase"
                    >
                      {dayName}
                    </span>
                  ))}
                </div>

                {/* Grid Tanggal */}
                <div className="grid grid-cols-7 gap-1 text-center">
                  {/* Kotak kosong sebelum tanggal 1 */}
                  {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                    <div key={`empty-${idx}`} />
                  ))}

                  {/* Daftar Tanggal */}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const day = idx + 1;
                    const currentStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(
                      day
                    ).padStart(2, '0')}`;
                    const isSelected = entryDate === currentStr;
                    const isPastDate = currentStr < todayIso;

                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={isPastDate}
                        onClick={() => handleSelectDay(day)}
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all ${
                          isSelected
                            ? 'bg-emerald-600 font-bold text-white shadow-sm'
                            : isPastDate
                              ? 'cursor-not-allowed text-slate-300'
                              : 'cursor-pointer text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>

                {/* Tombol Aksi Bawah (Hapus / Hari Ini) */}
                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setEntryDate('');
                      setIsCalendarOpen(false);
                    }}
                    className="text-slate-400 hover:text-slate-600 font-medium cursor-pointer"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setViewDate(new Date(todayDate.getFullYear(), todayDate.getMonth(), 1));
                      setEntryDate(todayIso);
                      setIsCalendarOpen(false);
                    }}
                    className="cursor-pointer font-semibold text-emerald-700 hover:text-emerald-800"
                  >
                    Hari Ini
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 3. Input Tipe Hunian (Custom Dropdown Modern) */}
          <div
            ref={typeRef}
            className="relative flex items-center gap-3 w-full md:col-span-2 lg:col-span-1 px-4 py-2.5 lg:py-2 lg:border-r border-slate-100 lg:border-slate-200"
          >
            <button
              type="button"
              onClick={() => {
                setIsTypeOpen(!isTypeOpen);
                setIsCalendarOpen(false);
                setIsAdvancedOpen(false);
              }}
              className="flex items-center justify-between w-full text-left focus:outline-none cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Home className="h-5 w-5 shrink-0 text-emerald-700" />
                <span
                  className={`text-sm ${
                    propertyType ? 'text-slate-800 font-medium' : 'text-slate-700 font-normal'
                  }`}
                >
                  {selectedTypeLabel}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                  isTypeOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Popup Pilihan Tipe Hunian */}
            {isTypeOpen && (
              <div className="absolute left-0 top-full mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-1.5 z-50">
                {PROPERTY_OPTIONS.map((option) => {
                  const isActive = propertyType === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setPropertyType(option.value);
                        setIsTypeOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50 font-semibold text-emerald-700'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{option.label}</span>
                      {isActive && <Check className="h-4 w-4 text-emerald-700" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* 4. Tombol Filter & Submit */}
        <div className="flex items-center gap-2 pt-2 lg:pt-0 pl-2 lg:pl-3 pr-1 lg:py-1 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 border-slate-100">
          {/* Tombol Opsi Filter */}
          <div className="relative" ref={advancedRef}>
            <button
              type="button"
              onClick={() => {
                setIsAdvancedOpen((open) => !open);
                setIsCalendarOpen(false);
                setIsTypeOpen(false);
              }}
              aria-label="Filter lanjutan"
              aria-expanded={isAdvancedOpen}
              className={`relative cursor-pointer rounded-full p-3 transition-colors lg:p-2 ${
                activeAdvancedFilters > 0
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700 lg:bg-transparent'
              }`}
              title="Filter lanjutan"
            >
              <SlidersHorizontal className="h-5 w-5" />
              {activeAdvancedFilters > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-600 px-1 text-[9px] font-bold text-white">
                  {activeAdvancedFilters}
                </span>
              )}
            </button>

            {isAdvancedOpen && (
              <div className="absolute bottom-full left-0 z-[60] mb-3 w-[min(21rem,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-4 text-left text-slate-800 shadow-2xl lg:bottom-auto lg:left-auto lg:right-0 lg:top-full lg:mb-0 lg:mt-3">
                <div className="mb-4">
                  <h3 className="text-sm font-bold text-slate-900">Filter lanjutan</h3>
                  <p className="mt-1 text-xs text-slate-500">Sesuaikan hasil kost dengan kebutuhanmu.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-600">Harga minimum</span>
                    <input
                      type="number"
                      min="0"
                      step="50000"
                      value={minPrice}
                      onChange={(event) => setMinPrice(event.target.value)}
                      placeholder="Rp 0"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-600">Harga maksimum</span>
                    <input
                      type="number"
                      min="0"
                      step="50000"
                      value={maxPrice}
                      onChange={(event) => setMaxPrice(event.target.value)}
                      placeholder="Tanpa batas"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                    />
                  </label>
                </div>

                <label className="mt-4 flex cursor-pointer items-center gap-2.5 rounded-xl bg-emerald-50/70 px-3 py-3 text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={availableOnly}
                    onChange={(event) => setAvailableOnly(event.target.checked)}
                    className="h-4 w-4 accent-emerald-600"
                  />
                  Hanya tampilkan kost dengan kamar tersedia
                </label>

                {filterError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-red-600">
                    {filterError}
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMinPrice('');
                      setMaxPrice('');
                      setAvailableOnly(false);
                      setFilterError('');
                    }}
                    className="cursor-pointer text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Reset filter
                  </button>
                  <button
                    type="button"
                    onClick={handleSearch}
                    className="cursor-pointer rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                  >
                    Terapkan filter
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tombol Cari Hunian */}
          <button
            type="submit"
            className="flex shrink-0 flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 font-medium text-white shadow-md transition-all hover:bg-emerald-700 lg:flex-none"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span className="text-sm font-semibold">Cari Hunian</span>
          </button>
        </div>

      </form>
    </div>
  );
}