'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';

export default function PemilikLupaPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Alamat email wajib diisi!');
      return;
    }

    setIsLoading(true);

    // Simulasi Panggilan API Kirim Reset Password
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <PemilikAuthLayout
      bannerTitle="Atur Ulang Kata Sandi"
      bannerDescription="Kami akan mengirimkan instruksi dan tautan pemulihan ke email Anda agar bisa mengakses kembali dasbor properti."
      bannerImage="/images/foto1.png"
    >
      <div className="text-center mb-8 space-y-1">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
          Lupa Kata Sandi?
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">
          Masukkan email akun pemilik Anda untuk menerima tautan pemulihan
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
          {error}
        </div>
      )}

      {isSubmitted ? (
        /* Tampilan Notifikasi Berhasil Dikirim */
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-900 text-base">Instruksi Terkirim!</h3>
          <p className="text-slate-600 text-xs leading-relaxed">
            Tautan reset kata sandi telah dikirimkan ke email <span className="font-semibold text-slate-800">{email}</span>. Silakan periksa kotak masuk atau folder spam Anda.
          </p>

          <div className="pt-2 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="text-xs font-bold text-emerald-600 hover:underline cursor-pointer"
            >
              Kirim ulang tautan
            </button>
            
            {/* Tombol Langsung Kembali ke Login */}
            <Link
              href="/pemilik-daftar/login"
              className="inline-block mt-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm shadow-md transition-all text-center"
            >
              Kembali ke Halaman Masuk
            </Link>
          </div>
        </div>
      ) : (
        /* Form Input Email */
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Input Email Pemilik */}
          <div className="relative">
            <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              name="email"
              required
              placeholder="Email Pemilik Kost"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Tombol Kirim Tautan Pemulihan */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{isLoading ? 'Mengirim Tautan...' : 'Kirim Tautan Reset'}</span>
          </button>
        </form>
      )}

      {/* Footer Navigasi Bagian Bawah (Tanpa Ikon Panah, Teks Diperbesar) */}
      <div className="text-center mt-8">
        <Link 
          href="/pemilik-daftar/login" 
          className="font-bold text-sm sm:text-base text-emerald-600 hover:text-emerald-700 hover:underline transition-colors"
        >
          Kembali ke Halaman Masuk
        </Link>
      </div>
    </PemilikAuthLayout>
  );
}