'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function SearchResultsLoading() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    console.warn('[MENU_PENGGUNA][LOADING_TAMPIL]', {
      pathname,
      search: searchParams?.toString() || '',
      timestamp: new Date().toISOString(),
    });
  }, [pathname, searchParams]);

  return (
    <main
      aria-busy="true"
      aria-label="Memuat hasil pencarian kos"
      className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl animate-pulse">
        <div className="mb-8 space-y-3">
          <div className="h-4 w-36 rounded bg-slate-200" />
          <div className="h-10 w-2/3 max-w-xl rounded bg-slate-200" />
          <div className="h-5 w-1/2 max-w-md rounded bg-slate-200" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
            >
              <div className="h-56 bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-3/4 rounded bg-slate-200" />
                <div className="h-4 w-full rounded bg-slate-200" />
                <div className="mt-6 h-6 w-1/2 rounded bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}