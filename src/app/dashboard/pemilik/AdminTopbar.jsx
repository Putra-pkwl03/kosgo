'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Bell, ChevronDown, Menu, User, LogOut, Settings } from 'lucide-react';

export default function AdminTopbar({
  user,
  verificationStatus = 'PENDING',
  onOpenMobileMenu,
  logoutAction,
}) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openNotif, setOpenNotif] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenProfile(false);
        setOpenNotif(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : null;

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white px-4 sm:px-6 shadow-2xs">
      {/* Kiri: Tombol menu mobile + sapaan ringan */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Buka sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="hidden text-sm font-semibold text-slate-700 sm:inline">
          Panel Admin Kos
        </span>
      </div>

      {/* Kanan: 1 Menu (Notifikasi) + Profil */}
      <div className="flex items-center gap-3" ref={containerRef}>
        {/* 1 Menu: Notifikasi */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setOpenNotif((prev) => !prev);
              setOpenProfile(false);
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            aria-label="Notifikasi"
          >
            <Bell className="h-5 w-5" />
            {verificationStatus === 'PENDING' && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-600 ring-2 ring-white" />
            )}
          </button>

          {openNotif && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 text-slate-800 shadow-xl z-40">
              <p className="px-2 py-1 text-xs font-bold text-slate-900">
                Notifikasi
              </p>
              <div className="mt-1 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600">
                Status aktivasi akun Anda saat ini:{' '}
                <span className="font-bold text-emerald-700">
                  {verificationStatus}
                </span>
                .
              </div>
            </div>
          )}
        </div>

        {/* Pemisah tipis */}
        <div className="h-6 w-px bg-slate-200" />

        {/* Profil Pengguna */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setOpenProfile((prev) => !prev);
              setOpenNotif(false);
            }}
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition hover:bg-slate-100 cursor-pointer"
            aria-label="Menu profil"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-700 overflow-hidden">
              {initial ? initial : <User className="h-4 w-4" />}
            </div>
            <ChevronDown className="h-4 w-4 text-slate-500" />
          </button>

          {openProfile && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 text-slate-800 shadow-xl z-40">
              <div className="mb-1.5 rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
                <p className="truncate text-xs font-bold text-slate-900">
                  {user?.name || 'Admin Kos'}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {user?.email}
                </p>
              </div>

              <Link
                href="/dashboard/pemilik/profil"
                onClick={() => setOpenProfile(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Settings className="h-4 w-4 text-slate-500" />
                <span>Akun &amp; Profil Kos</span>
              </Link>

              <div className="my-1 border-t border-slate-100" />

              <form action={logoutAction}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <LogOut className="h-4 w-4 text-rose-500" />
                  <span>Keluar</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}