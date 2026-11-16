'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, User, UserPlus } from 'lucide-react';
import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';
import GoogleButton from '@/components/auth/GoogleButton';

export default function PemilikDaftarPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Validasi Input Frontend
    if (!formData.name.trim()) {
      setError('Nama lengkap wajib diisi!');
      return;
    }

    if (!formData.email.trim()) {
      setError('Email wajib diisi!');
      return;
    }

    if (formData.password.length < 6) {
      setError('Kata sandi minimal harus 6 karakter!');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Kata sandi dan konfirmasi kata sandi tidak cocok!');
      return;
    }

    if (!formData.agreeTerms) {
      setError('Anda harus menyetujui Syarat & Ketentuan untuk melanjutkan.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: 'PEMILIK',
        }),
      });

      const textData = await res.text();
      let data;

      try {
        data = textData ? JSON.parse(textData) : {};
      } catch (parseError) {
        console.error('Respons Server Bukan JSON (Status:', res.status, '):', textData);
        throw new Error(`Server Error (${res.status}): API mengembalikan respons non-JSON.`);
      }

      if (!res.ok) {
        throw new Error(data.error || 'Terjadi kesalahan saat pendaftaran.');
      }

      // Redirect ke login jika sukses
      router.push('/pemilik-daftar/login?registered=success');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PemilikAuthLayout
      bannerTitle="Halo, Pemilik Kost!"
      bannerDescription="Kelola properti kost Anda dengan mudah dan profesional bersama PapiKost"
      bannerImage="/images/foto3.png"
    >
      <div className="text-center mb-8 space-y-1">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
          Buat Akun Pemilik Kost
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">
          Mulai kelola properti kost Anda dengan profesional
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium animate-in fade-in">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Input Nama Lengkap */}
        <div className="relative">
          <User className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            name="name"
            required
            placeholder="Nama Lengkap"
            value={formData.name}
            onChange={handleChange}
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
          />
        </div>

        {/* Input Email */}
        <div className="relative">
          <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            name="email"
            required
            placeholder="Email Pemilik Kost"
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

        {/* Input Konfirmasi Kata Sandi */}
        <div className="relative">
          <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            required
            placeholder="Konfirmasi Kata Sandi"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {/* Checkbox Syarat & Ketentuan */}
        <div className="pt-1 pb-2">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
            />
            <span className="text-xs text-slate-600">
              Saya menyetujui{' '}
              <a href="#" className="font-bold text-emerald-600 hover:underline">
                Syarat & Ketentuan
              </a>
            </span>
          </label>
        </div>

        {/* Tombol Buat Akun */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>{isLoading ? 'Mendaftarkan Akun...' : 'Buat Akun Sekarang'}</span>
        </button>
      </form>

      {/* Pembatas Atau */}
      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <span className="relative bg-white px-4 text-xs text-slate-400">atau</span>
      </div>

      {/* Tombol Daftar Google Component */}
      <GoogleButton label="Daftar dengan Google" />

      {/* Footer Navigasi */}
      <div className="text-center text-xs text-slate-500 mt-6">
        Sudah punya akun?{' '}
        <Link href="/pemilik-daftar/login" className="font-bold text-emerald-600 hover:underline">
          Masuk di sini
        </Link>
      </div>
    </PemilikAuthLayout>
  );
}