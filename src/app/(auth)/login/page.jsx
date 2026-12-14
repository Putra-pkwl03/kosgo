'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import {
  Eye,
  EyeOff,
  Lock,
  User,
  LogIn,
  AlertCircle,
  X,
  ArrowLeft,
  Building2,
} from 'lucide-react';
import SuccessNotificationCard from '@/components/SuccessNotificationCard';
import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';
import GoogleButton from '@/components/auth/GoogleButton';

const ALERT_DURATION_MS = 4000;

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const registeredParam = searchParams.get('registered');
  const callbackUrlParam = searchParams.get('callbackUrl');
  const safeCallback =
    callbackUrlParam && callbackUrlParam.startsWith('/') && !callbackUrlParam.startsWith('//')
      ? callbackUrlParam
      : null;

  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const [successToast, setSuccessToast] = useState(() =>
    registeredParam === 'success'
      ? {
          id: 1,
          title: 'Registrasi berhasil',
          message:
            'Akun Anda sudah terdaftar. Silakan masuk menggunakan email atau nomor WhatsApp.',
        }
      : null
  );

  const [errorAlert, setErrorAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const showSuccess = useCallback((title, message) => {
    setErrorAlert(null);
    setSuccessToast({ id: Date.now(), title, message });
  }, []);

  const showError = useCallback((title, message) => {
    setSuccessToast(null);
    setErrorAlert({ id: Date.now(), title, message });
  }, []);

  useEffect(() => {
    if (!errorAlert) return;
    const timer = setTimeout(() => {
      setErrorAlert(null);
    }, ALERT_DURATION_MS);

    return () => clearTimeout(timer);
  }, [errorAlert]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanedIdentifier = formData.identifier.trim();
    const looksLikeEmail = cleanedIdentifier.includes('@');

    if (!cleanedIdentifier) {
      showError(
        'Identitas Akun Kosong',
        'Silakan masukkan email atau nomor telepon / WhatsApp yang terdaftar.'
      );
      return;
    }

    if (!formData.password) {
      showError(
        'Kata Sandi Kosong',
        'Silakan masukkan kata sandi akun Anda terlebih dahulu.'
      );
      return;
    }

    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        identifier: cleanedIdentifier,
        email: cleanedIdentifier,
        password: formData.password,
        redirect: false,
      });

      if (!result?.ok || result?.error) {
        showError(
          looksLikeEmail ? 'Email atau Kata Sandi Salah' : 'Login Gagal',
          looksLikeEmail
            ? 'Email yang Anda masukkan tidak terdaftar atau kata sandinya tidak sesuai.'
            : 'Email / nomor telepon atau kata sandi tidak valid. Periksa kembali data Anda.'
        );
        setIsLoading(false);
        return;
      }

      const targetPath = safeCallback || '/';

      setIsRedirecting(true);
      showSuccess(
        'Login berhasil',
        'Akun terverifikasi. Mengarahkan Anda ke beranda...'
      );

      setTimeout(() => {
        router.replace(targetPath);
        router.refresh();
      }, 900);
    } catch (err) {
      console.error('Gagal masuk:', err);
      showError(
        'Gangguan Koneksi Server',
        'Tidak dapat menghubungi server saat ini. Silakan coba beberapa saat lagi.'
      );
      setIsLoading(false);
    }
  };

  const formContent = (
    <>
      <SuccessNotificationCard
        open={Boolean(successToast)}
        key={successToast?.id || 'login-success'}
        title={successToast?.title || 'Login berhasil'}
        message={successToast?.message || ''}
        durationMs={ALERT_DURATION_MS}
        position="top-right"
        onClose={() => setSuccessToast(null)}
      />

      <div className="w-full max-w-md mx-auto">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition-colors group hover:text-emerald-600"
          >
            <span className="w-8 h-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center group-hover:border-emerald-200 group-hover:bg-emerald-50 transition-colors">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            </span>
          </Link>
        </div>

        <div className="flex justify-center mb-6 select-none pointer-events-none">
          <Image
            src="/images/logo.png"
            alt="KosGo Logo"
            width={160}
            height={80}
            className="h-16 sm:h-20 md:h-24 w-auto object-contain mx-auto"
            priority
          />
        </div>

        <div className="text-center mb-6 space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
            Masuk ke Akun Anda
          </h1>
          <p className="text-sm leading-6 text-slate-500">
            Masuk untuk melanjutkan pencarian atau mengelola kost Anda.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errorAlert && (
            <div
              key={errorAlert.id}
              role="alert"
              className="relative overflow-hidden rounded-2xl border border-red-200 bg-red-50/90 backdrop-blur-xs shadow-sm p-3.5 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-200"
            >
              <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                <AlertCircle className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs sm:text-sm font-bold text-red-900 leading-snug">
                  {errorAlert.title}
                </p>
                <p className="text-xs text-red-700 mt-0.5 leading-relaxed">
                  {errorAlert.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setErrorAlert(null)}
                aria-label="Tutup pesan error"
                className="p-1 rounded-lg text-red-400 hover:text-red-700 hover:bg-red-100/70 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-red-500"
                style={{
                  animation: `shrinkBar ${ALERT_DURATION_MS}ms linear forwards`,
                }}
              />
            </div>
          )}

          <div className="relative">
            <User className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="identifier"
              required
              placeholder="Email atau No Telepon / WhatsApp"
              value={formData.identifier}
              onChange={handleChange}
              disabled={isRedirecting || isLoading}
              className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-800 shadow-sm shadow-slate-900/[0.03] outline-none transition placeholder:text-slate-400 hover:border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-50"
            />
          </div>

          <div className="relative">
            <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              placeholder="Kata Sandi"
              value={formData.password}
              onChange={handleChange}
              disabled={isRedirecting || isLoading}
              className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-12 text-sm text-slate-800 shadow-sm shadow-slate-900/[0.03] outline-none transition placeholder:text-slate-400 hover:border-emerald-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-50"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex justify-end pt-1">
            <Link
              href="/lupaPassword"
              className="text-xs font-semibold text-emerald-600 hover:underline"
            >
              Lupa kata sandi?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading || isRedirecting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogIn className="w-4 h-4" />
            <span>
              {isLoading
                ? 'Sedang masuk...'
                : isRedirecting
                ? 'Login berhasil'
                : 'Masuk Sekarang'}
            </span>
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <span className="relative bg-white px-4 text-xs text-slate-400">atau</span>
        </div>

        <GoogleButton label="Masuk dengan Google" callbackUrl={safeCallback || '/'} />

        <div className="text-center text-xs text-slate-500 mt-6 space-y-2">
          <p>
            Belum memiliki akun pencari kos?{' '}
            <Link href="/register" className="font-bold text-emerald-600 hover:underline">
              Daftar di sini
            </Link>
          </p>
          <p>
            Ingin daftarkan kost?{' '}
            <Link
              href="/login?callbackUrl=%2Fdaftar-kost"
              className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-emerald-800"
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Daftarkan kost</span>
            </Link>
          </p>
        </div>
      </div>
    </>
  );

  return (
    <PemilikAuthLayout
      bannerTitle="Selamat Datang Kembali!"
      bannerDescription="Masuk ke akun KosGo untuk melanjutkan pencarian atau pengelolaan properti kost Anda."
      bannerImage="/images/foto1.png"
      bannerVariant="login"
      reverseLayout={true}
      hideLogo={true}
    >
      {formContent}
    </PemilikAuthLayout>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
          Memuat halaman...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}