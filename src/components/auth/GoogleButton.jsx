'use client';

import { signIn } from 'next-auth/react';
import { Globe } from 'lucide-react';

export default function GoogleButton({
  label = 'Masuk dengan Google',
  callbackUrl = '/',
}) {
  return (
    <button
      type="button"
      onClick={() => signIn('google', { callbackUrl })}
      className="w-full py-3.5 px-4 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer shadow-xs"
    >
      <Globe className="w-5 h-5 text-emerald-600" />
      <span>{label}</span>
    </button>
  );
}