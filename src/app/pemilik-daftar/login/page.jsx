'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Eye, EyeOff, Lock, Mail, LogIn } from 'lucide-react';
import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';
import GoogleButton from '@/components/auth/GoogleButton';

export default function PemilikLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        ...formData,
        redirect: false,
        redirectTo: '/',
      });

      if (!result?.ok) {
        setError('Email atau kata sandi tidak valid.');
        return;
      }

      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Gagal masuk sebagai pemilik:', error);
      setError('Tidak dapat menghubungi server. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PemilikAuthLayout
      bannerTitle="Selamat Datang Kembali!"
      bannerDescription="Pantau hunian kost, status pembayaran sewa, dan penyewa Anda secara real-time."
      bannerImage="/images/foto1.png"
    >
      <div className="text-center mb-8 space-y-1">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
          Masuk Akun Pemilik
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">
          Kelola properti dan kamar kost Anda dalam satu dasbor
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Input Email */}
        <div className="relative">
          <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            name="email"
            required
            placeholder="Email Pemilik"
            value={formData.email}
            onChange={handleChange}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Input Kata Sandi */}
        <div className="relative">
          <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            required
            placeholder="Kata Sandi"
            value={formData.password}
            onChange={handleChange}
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <div className="flex justify-end pt-1">
          <Link href="/pemilik-daftar/lupa-password" className="text-xs font-semibold text-emerald-600 hover:underline">
            Lupa kata sandi?
          </Link>
        </div>

        {/* Tombol Masuk */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          <span>{isLoading ? 'Sedang masuk...' : 'Masuk Sebagai Pemilik'}</span>
        </button>
      </form>

      {/* Pembatas Atau */}
      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <span className="relative bg-white px-4 text-xs text-slate-400">atau</span>
      </div>

      {/* Tombol Google Component */}
      <GoogleButton label="Masuk dengan Google" />

      {/* Footer Navigasi */}
      <div className="text-center text-xs text-slate-500 mt-6">
        Belum punya akun pemilik?{' '}
        <Link href="/pemilik-daftar" className="font-bold text-emerald-600 hover:underline">
          Daftar di sini
        </Link>
      </div>
    </PemilikAuthLayout>
  );
}