import React from 'react';
import { Globe } from 'lucide-react';

export default function GoogleButton({ label = 'Lanjutkan dengan Google', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-3 transition-all cursor-pointer shadow-sm active:scale-[0.99]"
    >
      <Globe className="w-5 h-5 text-emerald-600" />
      <span>{label}</span>
    </button>
  );
}