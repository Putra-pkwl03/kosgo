'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SidebarNavItem({ href, label, icon: Icon }) {
  const pathname = usePathname();
  const isActive =
    href === '/dashboard/pemilik'
      ? pathname === href
      : pathname?.startsWith(href);

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm transition ${
        isActive
          ? 'bg-white/20 text-white font-bold shadow-xs ring-1 ring-white/15'
          : 'text-white/80 hover:bg-white/10 hover:text-white font-semibold'
      }`}
    >
      <Icon className="w-4 h-4 shrink-0 text-white" />
      <span>{label}</span>
    </Link>
  );
}