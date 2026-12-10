'use client';

import { useMemo } from 'react';
import { Users, ShieldCheck, Sparkles, Compass } from 'lucide-react';
import KostInfoCard from '@/components/KostInfoCard';

const FALLBACK_IMAGE = '/images/kos1.png';

const CATEGORY_META = [
  {
    key: 'PUTRA',
    type: 'PUTRA',
    badgeLabel: 'REKOMENDASI PUTRA',
    title: 'Kos Putra',
    subtitle:
      'Direkomendasikan untuk mahasiswa dan pekerja putra yang mencari lingkungan tenang, fokus belajar/kerja, serta akses mudah ke kampus maupun pusat aktivitas.',
    highlight: 'Suasana kondusif, parkir luas, dan aturan tamu tertib.',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    Icon: Users,
    defaultPrice: 850000,
  },
  {
    key: 'PUTRI',
    type: 'PUTRI',
    badgeLabel: 'REKOMENDASI PUTRI',
    title: 'Kos Putri',
    subtitle:
      'Direkomendasikan untuk mahasiswi dan karyawati dengan prioritas keamanan lingkungan, pencahayaan baik, serta akses keluar-masuk yang terpantau.',
    highlight: 'Lebih aman, nyaman, dan ramah penghuni putri.',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    Icon: ShieldCheck,
    defaultPrice: 750000,
  },
  {
    key: 'CAMPUR',
    type: 'CAMPUR',
    badgeLabel: 'REKOMENDASI CAMPUR',
    title: 'Kos Campur',
    subtitle:
      'Pilihan fleksibel dengan area bersama yang luas, cocok untuk komunitas mahasiswa maupun profesional muda yang mengutamakan kepraktisan lokasi.',
    highlight: 'Area bersama nyaman dengan aturan penghuni yang jelas.',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Icon: Sparkles,
    defaultPrice: 950000,
  },
  {
    key: 'BEBAS_UMUM',
    type: 'BEBAS_UMUM',
    badgeLabel: 'REKOMENDASI BEBAS & UMUM',
    title: 'Kos Bebas & Umum',
    subtitle:
      'Cocok bagi penghuni dengan jam aktivitas dinamis atau kebutuhan hunian umum yang lebih fleksibel sesuai kesepakatan aturan kos.',
    highlight: 'Fleksibel untuk berbagai aktivitas & jadwal harian.',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    Icon: Compass,
    defaultPrice: 900000,
  },
];

export default function RekomendasiKategoriSection({ properties = [], onOpenGallery }) {
  const categoryCards = useMemo(() => {
    return CATEGORY_META.map((cat) => {
      let matched = [];

      if (cat.type === 'BEBAS_UMUM') {
        const specific = properties.filter((p) => {
          const text = `${p.title || ''} ${p.description || ''} ${p.type || ''}`.toLowerCase();
          return text.includes('bebas') || text.includes('umum');
        });
        matched = specific.length > 0 ? specific : properties;
      } else {
        matched = properties.filter((p) => p.type === cat.type);
      }

      const totalAvailable = matched.reduce(
        (sum, item) => sum + Number(item.availableRooms || 0),
        0
      );

      const prices = matched
        .map((item) => Number(item.price || 0))
        .filter((price) => price > 0);
      const minPrice = prices.length > 0 ? Math.min(...prices) : cat.defaultPrice;

      const photos = matched
        .flatMap((item) =>
          Array.isArray(item.images) ? item.images.map((img) => img?.url) : []
        )
        .filter((url) => typeof url === 'string' && url.trim().length > 0);

      const location = matched[0]
        ? `${matched[0].address}, ${matched[0].city}`
        : 'Area Strategis Kampus & Kota';

      return {
        ...cat,
        totalAvailable,
        minPrice,
        photos: photos.length > 0 ? photos : [FALLBACK_IMAGE],
        location,
      };
    });
  }, [properties]);

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#00a79d]">
          Rekomendasi Hunian Kos
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Rekomendasi Kos Putra, Putri, Campur &amp; Bebas Umum
        </h2>
        <p className="text-sm text-slate-600">
          Panduan singkat karakteristik tiap tipe hunian sekaligus pantauan stok kamar dan harga langsung dari database.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {categoryCards.map((card) => (
          <KostInfoCard
            key={card.key}
            variant="recommendation"
            badgeLabel={card.badgeLabel}
            badgeClass={card.badgeClass}
            BadgeIcon={card.Icon}
            title={card.title}
            subtitle={card.subtitle}
            highlight={card.highlight}
            location={card.location}
            price={card.minPrice}
            fallbackPrice={card.defaultPrice}
            availableRooms={card.totalAvailable}
            photos={card.photos}
            ctaHref="/login"
            ctaLabel="Pesan"
            onOpenGallery={onOpenGallery}
          />
        ))}
      </div>
    </div>
  );
}