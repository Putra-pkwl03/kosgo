import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Plus } from 'lucide-react';
import PropertyList from '@/components/pemilik/PropertyList';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';

export default async function PemilikDashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/pemilik-daftar/login');
  if (session.user.role !== 'PEMILIK') redirect('/');

  const properties = await db.property.findMany({
    where: { ownerId: session.user.id },
    include: {
      images: {
        select: { url: true, sortOrder: true },
        orderBy: { sortOrder: 'asc' },
        take: 1,
      },
      rooms: {
        select: { price: true },
        orderBy: { price: 'asc' },
      },
    },
    orderBy: { updatedAt: 'desc' },
  });

  const propertyCards = properties.map((property) => ({
    id: property.id,
    title: property.title,
    address: property.address,
    city: property.city,
    type: property.type,
    verificationStatus: property.verificationStatus,
    images: property.images,
    roomCount: property.rooms.length,
    startingPrice: property.rooms.length ? Number(property.rooms[0].price) : null,
  }));

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#008e85]">Dashboard pemilik</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              Kelola properti kos
            </h1>
            <p className="mt-2 text-slate-600">
              Halo{session.user.name ? `, ${session.user.name}` : ''}. Kelola daftar kos dan tipe kamar Anda di sini.
            </p>
          </div>
          <Link
            href="/dashboard/pemilik/tambah-kos"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00a79d] px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#008e85]"
          >
            <Plus className="h-4 w-4" /> Tambah kos
          </Link>
        </header>

        <PropertyList properties={propertyCards} />
      </div>
    </div>
  );
}
