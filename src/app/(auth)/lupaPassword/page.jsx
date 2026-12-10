'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Phone,
} from 'lucide-react';
import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';
import GoogleButton from '@/components/auth/GoogleButton';

export default function LupaPasswordPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    whatsapp: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!formData.whatsapp.trim()) {
      setError('Nomor telepon / WhatsApp terdaftar wajib diisi!');
      return;
    }

    if (formData.newPassword.length < 6) {
      setError('Kata sandi baru minimal 6 karakter!');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('Verifikasi kata sandi baru tidak cocok!');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          whatsapp: formData.whatsapp.trim(),
          newPassword: formData.newPassword,
        }),
      });

      const textData = await res.text();
      let data = {};
      try {
        data = textData ? JSON.parse(textData) : {};
      } catch {
        throw new Error(`Server Error (${res.status}): Respons server tidak valid.`);
      }

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Gagal memperbarui kata sandi.');
      }

      setMessage('Kata sandi berhasil diperbarui! Mengarahkan ke halaman login...');
      setTimeout(() => {
        router.push('/login?reset=success');
      }, 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PemilikAuthLayout
      bannerTitle="Pulihkan Akses Akun Anda"
      bannerDescription="Masukkan nomor telepon terdaftar dan buat kata sandi baru untuk kembali mengakses dasbor KosGo."
      bannerImage="/images/foto1.png"
      reverseLayout={true}
      hideLogo={true}
    >
      <div className="w-full max-w-md mx-auto">
        <div className="mb-4">
          <Link
            href="/login"
            aria-label="Kembali ke halaman login"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-600 transition-colors group"
          >
            <span className="w-8 h-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center group-hover:border-emerald-200 group-hover:bg-emerald-50 transition-colors">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            </span>
          </Link>
        </div>

        {/* Logo KosGo di Tengah Atas Form (Besar & Tidak Bisa Diklik) */}
        <div className="flex justify-center mb-6 select-none pointer-events-none">
          <img
            src="/images/logo.png"
            alt="KosGo Logo"
            className="h-16 sm:h-20 md:h-24 w-auto object-contain mx-auto"
          />
        </div>

        <div className="text-center mb-8 space-y-1">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Ubah Kata Sandi
          </h1>
          <p className="text-slate-400 text-xs md:text-sm">
            Masukkan nomor telepon yang sudah didaftarkan dan kata sandi baru Anda
          </p>
        </div>

        {/* Notifikasi Error */}
        {error && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium animate-in fade-in">
            {error}
          </div>
        )}

        {/* Notifikasi Sukses */}
        {message && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center gap-3 animate-in fade-in shadow-sm">
            <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-xs font-semibold text-emerald-700">{message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Input Nomor Telepon / WhatsApp Terdaftar */}
          <div className="relative">
            <Phone className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              name="whatsapp"
              required
              placeholder="Nomor Telepon / WhatsApp Terdaftar"
              value={formData.whatsapp}
              onChange={handleChange}
              disabled={isLoading || Boolean(message)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 disabled:bg-slate-50"
            />
          </div>

          {/* Input Kata Sandi Baru */}
          <div className="relative">
            <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showNewPassword ? 'text' : 'password'}
              name="newPassword"
              required
              placeholder="Kata Sandi Baru (minimal 6 karakter)"
              value={formData.newPassword}
              onChange={handleChange}
              disabled={isLoading || Boolean(message)}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 disabled:bg-slate-50"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Input Verifikasi Kata Sandi Baru */}
          <div className="relative">
            <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              required
              placeholder="Verifikasi Kata Sandi Baru"
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={isLoading || Boolean(message)}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400 disabled:bg-slate-50"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {/* Tombol Simpan Kata Sandi Baru */}
          <button
            type="submit"
            disabled={isLoading || Boolean(message)}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            <KeyRound className="w-4 h-4" />
            <span>{isLoading ? 'Menyimpan Kata Sandi...' : 'Simpan Kata Sandi Baru'}</span>
          </button>
        </form>

        {/* Pembatas Atau Login via Google */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <span className="relative bg-white px-4 text-xs text-slate-400">atau masuk cepat dengan</span>
        </div>

        {/* Tombol Google Auth */}
        <GoogleButton label="Lanjutkan dengan Google" />
      </div>
    </PemilikAuthLayout>
  );
}