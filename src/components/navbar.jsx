'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image'; // 1. Impor komponen Image dari next/image
import { usePathname } from 'next/navigation';
import { Menu, User, HelpCircle, LogIn, UserPlus, Building2 } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Daftar path/halaman di mana Navbar TIDAK boleh muncul
  const hiddenRoutes = [
    '/pemilik-daftar',
    '/pemilik-daftar/login',
    '/pemilik-daftar/lupa-password',
    '/login',
    '/register',
  ];

  // Efek ganti background saat scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menutup dropdown saat mengklik di luar area menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sembunyikan Navbar jika pengguna berada di halaman terlarang
  if (hiddenRoutes.includes(pathname)) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3 border-b border-slate-100 text-slate-800'
          : 'bg-gradient-to-b from-black/60 to-transparent py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo KosGo Menggunakan Gambar */}
{/* Logo KosGo Menggunakan Gambar */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="relative w-11 h-11 flex items-center justify-center"> {/* Ubah w-9 h-9 menjadi w-11 h-11 atau w-12 h-12 */}
            <Image
              src="/images/logo.png"
              alt="Logo KosGo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Kos<span className="text-emerald-500">Go</span>
          </span>
        </Link>

        {/* Tombol Profil & Dropdown Menu */}
        <div className="relative" ref={dropdownRef}>
          {/* Tombol Kapsul */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-3 bg-white text-slate-700 pl-3.5 pr-1.5 py-1.5 rounded-full border border-slate-200 shadow-md hover:shadow-lg transition-all cursor-pointer focus:outline-none"
            aria-label="Menu pengguna"
          >
            <Menu className="w-5 h-5 text-slate-800 stroke-[2.5]" />
            <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-white">
              <User className="w-5 h-5 fill-white text-slate-600" />
            </div>
          </button>

          {/* Menu Pop-up / Dropdown */}
          {isMenuOpen && (
            <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 text-slate-800 z-50 transition-all animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex flex-col gap-1">
                {/* 1. Daftar */}
                <Link
                  href="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-2"
                >
                  <UserPlus className="w-4 h-4 text-slate-500" />
                  <span>Daftar</span>
                </Link>

                {/* 2. Masuk */}
                <Link
                  href="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl transition-colors flex items-center gap-2 shadow-sm"
                >
                  <LogIn className="w-4 h-4 text-white" />
                  <span>Masuk</span>
                </Link>

                {/* 3. Join Sebagai Pemilik Kost */}
                <Link
                  href="/pemilik-daftar"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-2"
                >
                  <Building2 className="w-4 h-4 text-slate-500" />
                  <span>Join Sebagai Pemilik Kost</span>
                </Link>

                {/* Divider Line */}
                <div className="my-1 border-t border-slate-100" />

                {/* 4. Bantuan */}
                <Link
                  href="/bantuan"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 rounded-xl transition-colors flex items-center gap-2"
                >
                  <HelpCircle className="w-4 h-4 text-slate-500" />
                  <span>Bantuan</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}