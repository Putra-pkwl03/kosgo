import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import PropertyForm from '@/components/pemilik/PropertyForm';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';

export default async function EditKosPage({ params }) {
  const session = await auth();
  if (!session?.user?.id) redirect('/pemilik-daftar/login');
  if (session.user.role !== 'PEMILIK') redirect('/');

  const { id } = await params;
  const property = await db.property.findFirst({
    where: { id, ownerId: session.user.id },
    include: {
      images: {
        select: { url: true, cloudinaryPublicId: true, sortOrder: true },
        orderBy: { sortOrder: 'asc' },
      },
      rooms: {
        select: {
          id: true,
          roomNumber: true,
          price: true,
          capacity: true,
          availableCount: true,
          facilities: true,
        },
        orderBy: { roomNumber: 'asc' },
      },
    },
  });
  if (!property) notFound();

  const initialProperty = {
    id: property.id,
    title: property.title,
    type: property.type,
    contactName: property.contactName || '',
    contactPhone: property.contactPhone || '',
    city: property.city || '',
    address: property.address,
    description: property.description,
    facilities: property.facilities || '',
    images: property.images,
    rooms: property.rooms.map((room) => ({
      ...room,
      price: room.price.toString(),
      facilities: Array.isArray(room.facilities) ? room.facilities : [],
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link href="/dashboard/pemilik" className="text-sm font-semibold text-[#008e85] hover:underline">
          ← Kembali ke dashboard
        </Link>
        <header className="mb-7 mt-4">
          <p className="text-sm font-bold uppercase tracking-wide text-[#008e85]">Kelola properti</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">Edit data kos</h1>
          <p className="mt-2 text-slate-600">Perbarui informasi properti dan tipe kamar Anda.</p>
        </header>
        <PropertyForm initialProperty={initialProperty} />
      </div>
    </div>
  );
}
