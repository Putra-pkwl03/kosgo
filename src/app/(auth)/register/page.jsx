'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Lock, Mail, Phone, User, UserPlus } from 'lucide-react';
import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';
import GoogleButton from '@/components/auth/GoogleButton';

const INPUT_CLASS =
  'w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-800 shadow-sm shadow-slate-900/[0.03] outline-none transition placeholder:text-slate-400 hover:border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Pendaftaran akun gagal.');
      }

      router.push('/login?registered=success');
    } catch (submitError) {
      setError(submitError.message || 'Pendaftaran akun gagal. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PemilikAuthLayout
      bannerTitle="Cari tempat nyaman, mulai dari sini."
      bannerDescription="Buat satu akun KosGo untuk mencari, membandingkan, dan memesan kost dengan praktis."
      bannerImage="/images/foto1.png"
      reverseLayout
      hideLogo
    >
      <div className="mx-auto w-full max-w-md">
        <div className="mb-7 text-center">
          <div className="mb-5 flex justify-center">
            <Image src="/images/logo.png" alt="KosGo" width={140} height={56} className="h-14 w-auto object-contain" priority />
          </div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">Mulai gratis</p>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Buat akun <span className="text-emerald-600">KosGo</span>
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">Daftar sebagai pencari kost. Anda bisa mendaftarkan kost kapan saja setelah masuk.</p>
        </div>

        {error && (
          <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <label className="relative block">
            <span className="sr-only">Nama lengkap</span>
            <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              placeholder="Nama lengkap"
              value={formData.name}
              onChange={handleChange}
              className={INPUT_CLASS}
            />
          </label>

          <label className="relative block">
            <span className="sr-only">Email</span>
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="Alamat email"
              value={formData.email}
              onChange={handleChange}
              className={INPUT_CLASS}
            />
          </label>

          <label className="relative block">
            <span className="sr-only">Nomor WhatsApp (opsional)</span>
            <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              maxLength={30}
              placeholder="Nomor HP / WhatsApp (opsional)"
              value={formData.phone}
              onChange={handleChange}
              className={INPUT_CLASS}
            />
          </label>

          <label className="relative block">
            <span className="sr-only">Kata sandi</span>
            <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="password"
              name="password"
              autoComplete="new-password"
              required
              minLength={6}
              placeholder="Kata sandi (minimal 6 karakter)"
              value={formData.password}
              onChange={handleChange}
              className={INPUT_CLASS}
            />
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <UserPlus className="h-4 w-4" />
            {isLoading ? 'Membuat akun...' : 'Buat akun'}
          </button>
        </form>

        <div className="relative my-5 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
          <span className="relative bg-white px-3 text-xs text-slate-400">atau</span>
        </div>
        <GoogleButton label="Daftar dengan Google" />

        <p className="mt-6 text-center text-sm text-slate-500">
          Sudah punya akun?{' '}
          <Link href="/login" className="font-bold text-emerald-700 hover:text-emerald-800">Masuk</Link>
        </p>
      </div>
    </PemilikAuthLayout>
  );
}