'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Building2, ClipboardList } from 'lucide-react';

const ADMIN_KOS_MENUS = [
  { label: 'Dashboard', href: '/dashboard/pemilik', icon: Home },
  {
    label: 'Kelola / Tambah Properti',
    href: '/dashboard/pemilik/tambah-kos',
    icon: Building2,
  },
  {
    label: 'Kelola Pesanan Masuk',
    href: '/dashboard/pemilik/pesanan',
    icon: ClipboardList,
  },
];

export default function AdminKosNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1.5">
      {ADMIN_KOS_MENUS.map((item) => {
        const Icon = item.icon;
        const isActive =
          item.href === '/dashboard/pemilik'
            ? pathname === item.href
            : pathname?.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition ${
              isActive
                ? 'bg-white/20 text-white font-bold shadow-xs ring-1 ring-white/15'
                : 'text-white/80 hover:bg-white/10 hover:text-white font-semibold'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0 text-white" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}