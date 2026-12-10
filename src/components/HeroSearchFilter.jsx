'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
  const [location, setLocation] = useState('');
  const [entryDate, setEntryDate] = useState(''); // Format YYYY-MM-DD
  const [propertyType, setPropertyType] = useState('');

  // State untuk kontrol buka/tutup popup kalender & dropdown tipe
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isTypeOpen, setIsTypeOpen] = useState(false);

  // State navigasi bulan & tahun di kalender kustom
  const today = new Date();
  const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const calendarRef = useRef(null);
  const typeRef = useRef(null);

  // Menutup popup saat klik di luar area
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setIsCalendarOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target)) {
        setIsTypeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (location.trim()) params.set('q', location.trim());
    if (entryDate) params.set('date', entryDate);
    if (propertyType) params.set('type', propertyType);

    // Tetap di landing page dengan membawa parameter filter
    const queryString = params.toString();
    router.push(queryString ? `/?${queryString}` : '/', { scroll: false });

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
    setEntryDate(`${year}-${formattedMonth}-${formattedDay}`);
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

                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleSelectDay(day)}
                        className={`h-8 w-8 mx-auto rounded-full text-xs font-medium flex items-center justify-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#00a79d] text-white font-bold shadow-sm'
                            : 'text-slate-700 hover:bg-teal-50 hover:text-[#00a79d]'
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
                      const now = new Date();
                      setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
                      const str = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
                        2,
                        '0'
                      )}-${String(now.getDate()).padStart(2, '0')}`;
                      setEntryDate(str);
                      setIsCalendarOpen(false);
                    }}
                    className="text-[#00a79d] hover:text-[#008f86] font-semibold cursor-pointer"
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
              }}
              className="flex items-center justify-between w-full text-left focus:outline-none cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Home className="w-5 h-5 text-[#00a79d] shrink-0" />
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
                          ? 'bg-teal-50 text-[#00a79d] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{option.label}</span>
                      {isActive && <Check className="w-4 h-4 text-[#00a79d]" />}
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
          <button
            type="button"
            className="p-3 lg:p-2 text-slate-600 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100 bg-slate-50 lg:bg-transparent cursor-pointer"
            title="Filter Lanjutan"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>

          {/* Tombol Cari Hunian */}
          <button
            type="submit"
            className="flex-1 lg:flex-none px-6 py-3 bg-[#00a79d] hover:bg-[#008f86] text-white font-medium rounded-full flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer shadow-md"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span className="text-sm font-semibold">Cari Hunian</span>
          </button>
        </div>

      </form>
    </div>
  );
}