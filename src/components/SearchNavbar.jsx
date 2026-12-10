'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { User, LogOut, ChevronDown, LayoutDashboard } from 'lucide-react';

export default function SearchNavbar() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (pathname?.startsWith('/dashboard')) {
    return null;
  }

  const isAdminKos =
    session?.user?.role === 'ADMIN_KOS' || session?.user?.role === 'PEMILIK';
  const dashboardHref = isAdminKos
    ? '/dashboard/pemilik'
    : '/dashboard/pengguna';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="KosGo Logo"
            width={110}
            height={36}
            className="object-contain"
            priority
          />
        </Link>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 pl-3 pr-2 py-1.5 rounded-full border border-slate-200 transition-all cursor-pointer shadow-xs"
          >
            <div className="w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-xs">
              {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
            </div>
            <span className="text-sm font-semibold text-slate-800 hidden sm:inline">
              {session?.user?.name || 'Akun'}
            </span>
            <ChevronDown className="w-4 h-4 text-slate-500" />
          </button>

          {isMenuOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 text-slate-800 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              {status === 'authenticated' ? (
                <div className="space-y-1">
                  <div className="px-3 py-2 bg-slate-50 rounded-xl mb-1 border border-slate-100">
                    <p className="text-[10px] text-slate-400 font-medium">Masuk sebagai:</p>
                    <p className="text-xs font-bold text-slate-800 truncate">{session.user.name}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-[9px] font-semibold bg-emerald-100 text-emerald-700 rounded-md">
                      {isAdminKos ? 'Admin Kos' : 'Pengguna Umum'}
                    </span>
                  </div>

                  <Link
                    href={dashboardHref}
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4 text-emerald-600" />
                    <span>Dashboard Saya</span>
                  </Link>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      signOut({ callbackUrl: '/login' });
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span>Keluar (Logout)</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  <Link
                    href="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg text-center shadow-sm"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg text-center"
                  >
                    Daftar Akun
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}