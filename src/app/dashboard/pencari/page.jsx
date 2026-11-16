import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, MapPin, Search } from 'lucide-react';
import { db } from '@/lib/db';

const PROPERTY_TYPES = {
  putra: 'PUTRA',
  putri: 'PUTRI',
  campur: 'CAMPUR',
  apartemen: 'APARTEMEN',
};

const PROPERTY_TYPE_LABELS = {
  PUTRA: 'Kos Putra',
  PUTRI: 'Kos Putri',
  CAMPUR: 'Kos Campur',
  APARTEMEN: 'Apartemen',
};

const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

function firstParam(value) {
  return Array.isArray(value) ? value[0] || '' : value || '';
}

function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

function formatDate(value) {
  const date = parseDate(value);
  if (!date) return value;

  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}

function EmptyState({ message }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Search className="h-6 w-6" />
      </div>
      <h2 className="text-xl font-bold text-slate-900">Kos belum ditemukan</h2>
      <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">{message}</p>
      <Link
        href="/dashboard/pencari"
        className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
      >
        Reset filter
      </Link>
    </div>
  );
}

export default async function SearchResultsPage({ searchParams }) {
  const params = await searchParams;
  const query = firstParam(params.q).trim().slice(0, 100);
  const dateParam = firstParam(params.date).trim();
  const rawType = firstParam(params.type).trim().toLowerCase();
  const propertyType = rawType ? PROPERTY_TYPES[rawType] : null;
  const startDate = dateParam ? parseDate(dateParam) : null;

  if ((rawType && !propertyType) || (dateParam && !startDate)) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <EmptyState message="Filter tipe atau tanggal tidak valid. Silakan hapus filter dan coba lagi." />
        </div>
      </main>
    );
  }

  const availableRoomWhere = { status: 'AVAILABLE' };
  if (startDate) {
    availableRoomWhere.bookings = {
      none: {
        AND: [
          { startDate: { lte: startDate } },
          {
            OR: [{ endDate: null }, { endDate: { gt: startDate } }],
          },
          {
            OR: [
              { status: 'CONFIRMED' },
              { status: 'PENDING', expiresAt: { gt: new Date() } },
            ],
          },
        ],
      },
    };
  }

  const properties = await db.property.findMany({
    where: {
      verificationStatus: 'APPROVED',
      ...(propertyType ? { type: propertyType } : {}),
      ...(query
        ? {
            OR: [
              { title: { contains: query } },
              { address: { contains: query } },
              { city: { contains: query } },
            ],
          }
        : {}),
      ...(startDate ? { rooms: { some: availableRoomWhere } } : {}),
    },
    include: {
      images: {
        select: { url: true, sortOrder: true },
        orderBy: { sortOrder: 'asc' },
      },
      rooms: {
        where: availableRoomWhere,
        select: { id: true, price: true },
        orderBy: { price: 'asc' },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const hasFilters = Boolean(query || dateParam || propertyType);
  const filterSummary = [
    query ? `“${query}”` : null,
    propertyType ? PROPERTY_TYPE_LABELS[propertyType] : null,
    dateParam ? `mulai ${formatDate(dateParam)}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
            Rekomendasi Kos
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {query ? `Hasil pencarian “${query}”` : 'Temukan kos yang cocok'}
          </h1>
          <p className="mt-2 text-slate-600">
            {filterSummary ||
              'Jelajahi kos terverifikasi dan gunakan filter tanggal untuk mengecek ketersediaan.'}
          </p>
        </header>

        {properties.length === 0 ? (
          <EmptyState
            message={
              hasFilters
                ? 'Belum ada kos yang cocok dengan lokasi, tipe, dan tanggal masuk tersebut. Coba ubah pencarian atau reset filter.'
                : 'Saat ini belum ada properti kos yang terverifikasi.'
            }
          />
        ) : (
          <>
            <p className="mb-5 text-sm text-slate-600">
              Menampilkan {properties.length} kos
            </p>
            <section
              aria-label="Daftar rekomendasi kos"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
            >
              {properties.map((property) => {
                const imageUrl = property.images[0]?.url || '/images/kos1.png';
                const startingPrice = property.rooms.length
                  ? Number(property.rooms[0].price)
                  : null;

                return (
                  <article
                    key={property.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-56 bg-slate-200">
                      <Image
                        src={imageUrl}
                        alt={`Foto ${property.title}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-800 shadow">
                        {PROPERTY_TYPE_LABELS[property.type] || 'Kos'}
                      </span>
                    </div>

                    <div className="p-5">
                      <h2 className="line-clamp-1 text-lg font-bold text-slate-900">
                        {property.title}
                      </h2>
                      <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{property.address}{property.city ? `, ${property.city}` : ''}</span>
                      </p>

                      <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
                        <div>
                          <p className="text-xs text-slate-500">Harga mulai dari</p>
                          <p className="mt-1 text-lg font-extrabold text-emerald-700">
                            {startingPrice === null ? (
                              'Belum tersedia'
                            ) : (
                              <>
                                {currencyFormatter.format(startingPrice)}
                                <span className="ml-1 text-xs font-medium text-slate-500">
                                  / bulan
                                </span>
                              </>
                            )}
                          </p>
                        </div>
                        {dateParam && (
                          <span className="flex items-center gap-1 text-xs text-slate-500">
                            <CalendarDays className="h-4 w-4" />
                            {dateParam}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}
      </div>
    </main>
  );
}