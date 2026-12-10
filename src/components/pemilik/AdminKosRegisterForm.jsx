'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Building2,
  Eye,
  EyeOff,
  FileImage,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import GoogleButton from '@/components/auth/GoogleButton';

const INITIAL_FORM = {
  // 1. Data Akun
  name: '',
  email: '',
  whatsapp: '',
  password: '',
  confirmPassword: '',
  // 2. Identitas Properti Dasar
  kosName: '',
  kosType: 'PUTRI',
  address: '',
  mapsLink: '',
  // 3. Validasi Keaslian (URL/path hasil upload atau preview)
  ktpPhotoUrl: '',
  frontBuildingPhotoUrl: '',
  agreeTerms: false,
};

export default function AdminKosRegisterForm() {
  const router = useRouter();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [uploadingField, setUploadingField] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Unggah file foto KTP atau Foto Tampak Depan Kos ke endpoint upload proyek
  const handlePhotoUpload = async (e, targetField) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setUploadingField(targetField);

    try {
      const uploadPayload = new FormData();
      uploadPayload.append('file', file);

      const res = await fetch('/api/uploads', {
        method: 'POST',
        body: uploadPayload,
      });

      const textData = await res.text();
      let data = {};
      try {
        data = textData ? JSON.parse(textData) : {};
      } catch {
        throw new Error(`Upload gagal (${res.status}): respons server bukan JSON.`);
      }

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Gagal mengunggah foto.');
      }

      const uploadedUrl = data.url || data.secure_url || data.fileUrl || '';
      if (!uploadedUrl) {
        throw new Error('URL foto tidak ditemukan dari respons server upload.');
      }

      setFormData((prev) => ({ ...prev, [targetField]: uploadedUrl }));
    } catch (err) {
      setError(err.message);
    } finally {
      setUploadingField('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validasi Data Akun
    if (!formData.name.trim()) {
      setError('Nama lengkap pemilik / pengelola wajib diisi.');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email aktif wajib diisi.');
      return;
    }
    if (!formData.whatsapp.trim()) {
      setError('Nomor WhatsApp aktif wajib diisi.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Kata sandi minimal 6 karakter.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Kata sandi dan konfirmasi kata sandi tidak cocok.');
      return;
    }

    // Validasi Identitas Properti Dasar
    if (!formData.kosName.trim()) {
      setError('Nama kos wajib diisi.');
      return;
    }
    if (!formData.kosType) {
      setError('Jenis kos (Putra / Putri / Campur) wajib dipilih.');
      return;
    }
    if (!formData.address.trim()) {
      setError('Alamat lengkap kos (Jalan, RT/RW, Kelurahan, Kecamatan) wajib diisi.');
      return;
    }

    // Validasi Keaslian: wajib minimal salah satu (atau keduanya)
    const hasKtp = Boolean(formData.ktpPhotoUrl.trim());
    const hasFrontPhoto = Boolean(formData.frontBuildingPhotoUrl.trim());
    if (!hasKtp && !hasFrontPhoto) {
      setError(
        'Sertakan minimal Foto KTP Pemilik/Pengelola atau Foto Tampak Depan Bangunan Kos untuk verifikasi.'
      );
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
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          whatsapp: formData.whatsapp.trim(),
          password: formData.password,
          role: 'PEMILIK',
          propertyDraft: {
            kosName: formData.kosName.trim(),
            kosType: formData.kosType,
            address: formData.address.trim(),
            mapsLink: formData.mapsLink.trim() || null,
          },
          verificationDocs: {
            ktpPhotoUrl: formData.ktpPhotoUrl.trim() || null,
            frontBuildingPhotoUrl: formData.frontBuildingPhotoUrl.trim() || null,
          },
        }),
      });

      const textData = await res.text();
      let data = {};
      try {
        data = textData ? JSON.parse(textData) : {};
      } catch {
        throw new Error(`Server Error (${res.status}): API mengembalikan respons non-JSON.`);
      }

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Terjadi kesalahan saat pendaftaran.');
      }

      router.push('/login?registered=admin_pending');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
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

      {/* Logo di Bagian Tengah Atas Form (Besar & Tidak Bisa Diklik) */}
      <div className="flex justify-center mb-6 select-none pointer-events-none">
        <img
          src="/images/logo.png"
          alt="KosGo Logo"
          className="h-16 sm:h-20 md:h-24 w-auto object-contain mx-auto"
        />
      </div>

      <div className="text-center mb-7 space-y-1">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900">
          Daftar Akun Admin Kos
        </h1>
        <p className="text-slate-400 text-xs md:text-sm">
          Lengkapi data akun, identitas kos, dan validasi keaslian (menunggu aktivasi)
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. DATA AKUN */}
        <div className="space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            1. Data Akun (Untuk Login Sistem)
          </h2>

          <div className="relative">
            <User className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="name"
              required
              placeholder="Nama Lengkap Pemilik / Pengelola"
              value={formData.name}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
            />
          </div>

          <div className="relative">
            <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              name="email"
              required
              placeholder="Email Aktif (login & reset password)"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1.5">
            <div className="relative">
              <Phone className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                name="whatsapp"
                required
                placeholder="Nomor WhatsApp Aktif (wajib, misal: 081234567890)"
                value={formData.whatsapp}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
              />
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed px-1">
              Wajib aktif untuk: (1) verifikasi akun oleh pengelola, (2) tombol &ldquo;Tanya Pemilik&rdquo; bagi calon penyewa, dan (3) notifikasi pesanan masuk.
            </p>
          </div>

          <div className="relative">
            <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              placeholder="Kata Sandi (minimal 6 karakter)"
              value={formData.password}
              onChange={handleChange}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          <div className="relative">
            <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              name="confirmPassword"
              required
              placeholder="Konfirmasi Kata Sandi"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* 2. IDENTITAS PROPERTI DASAR */}
        <div className="space-y-3.5 pt-2 border-t border-slate-100">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            2. Identitas Properti Dasar (Pengecekan Awal)
          </h2>

          <div className="relative">
            <Building2 className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              name="kosName"
              required
              placeholder="Nama Kos (contoh: Kos Putri Melati / Griya Sejahtera)"
              value={formData.kosName}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 px-1">
              Jenis Kos
            </label>
            <select
              name="kosType"
              value={formData.kosType}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm bg-white focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="PUTRA">Kos Putra</option>
              <option value="PUTRI">Kos Putri</option>
              <option value="CAMPUR">Kos Campur</option>
            </select>
          </div>

          <div className="relative">
            <MapPin className="w-5 h-5 text-slate-400 absolute left-4 top-4" />
            <textarea
              name="address"
              rows={3}
              required
              placeholder="Alamat Lengkap (Jalan, RT/RW, Kelurahan, Kecamatan)"
              value={formData.address}
              onChange={handleChange}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1">
            <div className="relative">
              <MapPin className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                name="mapsLink"
                placeholder="Link Google Maps atau Titik Koordinat (opsional, disarankan)"
                value={formData.mapsLink}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 text-slate-800 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 placeholder:text-slate-400"
              />
            </div>
            <p className="text-[11px] text-slate-500 px-1">
              Membantu pengelola memverifikasi lokasi fisik bangunan di peta sebelum aktivasi akun.
            </p>
          </div>
        </div>

        {/* 3. DATA VALIDASI KEASLIAN */}
        <div className="space-y-3.5 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              3. Data Validasi Keaslian (Wajib Minimal Salah Satu)
            </h2>
          </div>

          {/* Foto KTP Pemilik / Pengelola */}
          <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Foto KTP Pemilik / Pengelola
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0">
                <FileImage className="w-4 h-4 text-emerald-600" />
                <span>{uploadingField === 'ktpPhotoUrl' ? 'Mengunggah...' : 'Pilih Foto KTP'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(e, 'ktpPhotoUrl')}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                name="ktpPhotoUrl"
                placeholder="Atau tempel URL foto KTP hasil unggah"
                value={formData.ktpPhotoUrl}
                onChange={handleChange}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <p className="text-[11px] text-slate-500">
              Data KTP hanya digunakan untuk verifikasi internal dan tidak dipublikasikan.
            </p>
          </div>

          {/* Foto Tampak Depan Bangunan Kos */}
          <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
            <label className="block text-xs font-semibold text-slate-700">
              Foto Tampak Depan Bangunan Kos
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0">
                <FileImage className="w-4 h-4 text-emerald-600" />
                <span>
                  {uploadingField === 'frontBuildingPhotoUrl'
                    ? 'Mengunggah...'
                    : 'Pilih Foto Depan Kos'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handlePhotoUpload(e, 'frontBuildingPhotoUrl')}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                name="frontBuildingPhotoUrl"
                placeholder="Atau tempel URL foto tampak depan bangunan"
                value={formData.frontBuildingPhotoUrl}
                onChange={handleChange}
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-700 focus:outline-none focus:border-emerald-500"
              />
            </div>
            <p className="text-[11px] text-slate-500">
              Gunakan foto asli (bukan dari internet) yang memperlihatkan papan nama kos atau gerbang depan.
            </p>
          </div>
        </div>

        {/* Syarat & Ketentuan */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="w-4 h-4 mt-0.5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              Saya menyatakan data yang diisi benar serta menyetujui{' '}
              <Link href="/syarat-ketentuan" className="font-bold text-emerald-600 hover:underline">
                Syarat & Ketentuan
              </Link>{' '}
              KosGo.
            </span>
          </label>
        </div>

        {/* Tombol Submit */}
        <button
          type="submit"
          disabled={isLoading || Boolean(uploadingField)}
          className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2 transition-all duration-200 active:scale-[0.98] cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>{isLoading ? 'Mengirim Pendaftaran...' : 'Daftar Akun Admin Kos'}</span>
        </button>
      </form>

      <div className="relative my-6 text-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200" />
        </div>
        <span className="relative bg-white px-4 text-xs text-slate-400">atau</span>
      </div>

      <GoogleButton label="Daftar dengan Google" />

      <div className="text-center text-xs text-slate-500 mt-6 space-y-2">
        <p>
          Sudah punya akun?{' '}
          <Link href="/login" className="font-bold text-emerald-600 hover:underline">
            Masuk di sini
          </Link>
        </p>
        <p>
          Mencari kos?{' '}
          <Link href="/register" className="font-bold text-emerald-600 hover:underline">
            Daftar Akun Pengguna
          </Link>
        </p>
      </div>
    </div>
  );
}