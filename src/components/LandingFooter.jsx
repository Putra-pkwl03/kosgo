import Link from 'next/link';

export default function LandingFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <img src="/images/logo.png" alt="KosGo" className="h-7 w-auto" />
          <span className="font-bold text-slate-800">KosGo</span>
          <span>— Hunian Nyaman &amp; Strategis untuk Mahasiswa &amp; Pekerja.</span>
        </div>

        <div className="flex items-center gap-5 font-semibold">
          <Link href="/login" className="hover:text-[#00a79d]">
            Masuk
          </Link>
          <Link href="/register" className="hover:text-[#00a79d]">
            Daftar Pencari Kos
          </Link>
          <Link href="/login?mode=owner" className="hover:text-[#00a79d]">
            Daftar Admin Kos
          </Link>
        </div>
      </div>
    </footer>
  );
}