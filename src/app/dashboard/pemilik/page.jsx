import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  Plus,
  Building2,
  BedDouble,
  CheckCircle2,
  MapPin,
  Pencil,
  ClipboardList,
  Sparkles,
} from 'lucide-react';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

export default async function PemilikDashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const isOwner =
    session.user.role === 'ADMIN_KOS' || session.user.role === 'PEMILIK';
  if (!isOwner) redirect('/dashboard/pengguna');

  const properties = await prisma.property.findMany({
    where: { ownerId: session.user.id },
    orderBy: { updatedAt: 'desc' },
  });

  // Hitung ringkasan statistik kos
  const totalProperties = properties.length;
  const totalAvailableRooms = properties.reduce(
    (sum, item) => sum + Number(item.availableRooms ?? 0),
    0
  );
  const approvedProperties = properties.filter(
    (item) => item.verificationStatus === 'APPROVED'
  ).length;
  const pendingProperties = properties.filter(
    (item) => item.verificationStatus === 'PENDING'
  ).length;

  // Opsional: ambil jumlah pesanan masuk jika model booking/order tersedia di Prisma
  let pendingBookingsCount = 0;
  try {
    if (prisma.booking) {
      pendingBookingsCount = await prisma.booking.count({
        where: {
          property: { ownerId: session.user.id },
          status: 'PENDING',
        },
      });
    } else if (prisma.order) {
      pendingBookingsCount = await prisma.order.count({
        where: {
          property: { ownerId: session.user.id },
          status: 'PENDING',
        },
      });
    }
  } catch {
    pendingBookingsCount = 0;
  }

  const getStatusBadge = (status) => {
    if (status === 'APPROVED') {
      return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
    }
    if (status === 'REJECTED') {
      return 'bg-rose-100 text-rose-800 border border-rose-200';
    }
    return 'bg-amber-100 text-amber-800 border border-amber-200';
  };

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Dashboard Admin Kos
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
            Kelola Properti &amp; Sisa Kamar
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Halo{session.user.name ? `, ${session.user.name}` : ''}. Pantau sisa kamar, status verifikasi, dan daftar kos Anda di sini.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dashboard/pemilik/pesanan"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50"
          >
            <ClipboardList className="h-4 w-4 text-emerald-600" />
            <span>Pesanan Masuk</span>
            {pendingBookingsCount > 0 && (
              <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
                {pendingBookingsCount}
              </span>
            )}
          </Link>

          <Link
            href="/dashboard/pemilik/tambah-kos"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4" />
            <span>Tambah Kos</span>
          </Link>
        </div>
      </header>

      {/* Kartu Ringkasan KPI */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Total Properti Kos
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Building2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {totalProperties}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {approvedProperties} aktif • {pendingProperties} menunggu
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Total Sisa Kamar
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BedDouble className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-emerald-700">
            {totalAvailableRooms}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Kamar siap ditempati
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Properti Terverifikasi
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {approvedProperties}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tampil di pencarian KosGo
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Pesanan Perlu Cek
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <ClipboardList className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-extrabold text-slate-900">
            {pendingBookingsCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Menunggu konfirmasi pemilik
          </p>
        </div>
      </section>

      {/* Daftar Properti Kos */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Daftar Kos Anda
          </h2>
          {totalProperties > 0 && (
            <span className="text-xs font-medium text-slate-500">
              Menampilkan {totalProperties} properti
            </span>
          )}
        </div>

        {properties.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-2xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-900">
              Belum Ada Properti Kos Terdaftar
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
              Mulai tambahkan data kos, alamat, harga sewa, dan jumlah sisa kamar agar dapat dikelola dan ditampilkan di KosGo.
            </p>
            <div className="mt-5">
              <Link
                href="/dashboard/pemilik/tambah-kos"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Plus className="h-4 w-4" />
                <span>Tambah Kos Pertama</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {properties.map((property) => {
              const roomsLeft = Number(property.availableRooms ?? 0);
              return (
                <div
                  key={property.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition hover:border-emerald-200"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-lg font-bold text-slate-900">
                          {property.name}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span className="truncate">{property.address}</span>
                        </p>
                      </div>

                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${getStatusBadge(
                          property.verificationStatus
                        )}`}
                      >
                        {property.verificationStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">
                          Harga Sewa
                        </p>
                        <p className="mt-0.5 font-bold text-slate-900">
                          Rp {Number(property.price || 0).toLocaleString('id-ID')}
                          <span className="text-xs font-normal text-slate-500">
                            /bln
                          </span>
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] font-medium text-slate-500">
                          Sisa Kamar
                        </p>
                        <p
                          className={`mt-0.5 font-extrabold ${
                            roomsLeft > 0 ? 'text-emerald-700' : 'text-rose-600'
                          }`}
                        >
                          {roomsLeft} kamar
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-400">
                      ID: #{String(property.id).slice(-6)}
                    </span>

                    <Link
                      href={`/dashboard/pemilik/${property.id}/edit`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50/60 hover:text-emerald-800"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit Properti</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}