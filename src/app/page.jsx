'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import HeroSection from '@/components/HeroSection';
// import RekomendasiKostSection from '@/components/DaftarKostSection';
import UnitSelectionSection from '@/components/UnitSelectionSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import LocationAccessSection from '@/components/LocationAccessSection';
import RulesSystemSection from '@/components/RulesSystemSection';
import BookingFlowContact from '@/components/BookingFlowContact';
import PopularLinks from '@/components/PopularLinks';
import LandingFooter from '@/components/LandingFooter';

const OWNER_ROLES = ['PEMILIK', 'ADMIN_KOS'];

function HomeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [checkingSession, setCheckingSession] = useState(true);
  const [properties, setProperties] = useState([]);

  const queryText = (searchParams.get('q') || '').trim().toLowerCase();
  const queryType = (searchParams.get('type') || '').trim().toUpperCase();
  const queryDate = searchParams.get('date') || '';

  const isSearching = Boolean(queryText || queryType || queryDate);

  useEffect(() => {
    let active = true;

    async function initPage() {
      try {
        const sessionRes = await fetch('/api/auth/session', { cache: 'no-store' });
        const sessionData = sessionRes.ok ? await sessionRes.json() : null;

        if (active && sessionData?.user?.id) {
          const target = OWNER_ROLES.includes(sessionData.user.role)
            ? '/dashboard/pemilik'
            : '/dashboard/pengguna';
          router.replace(target);
          return;
        }

        const propRes = await fetch('/api/properties', { cache: 'no-store' });
        const propData = propRes.ok ? await propRes.json() : {};
        const list = Array.isArray(propData)
          ? propData
          : propData.properties || propData.data || [];

        if (active) {
          setProperties(list);
        }
      } catch (err) {
        console.error('Gagal memuat data landing page:', err);
      } finally {
        if (active) {
          setCheckingSession(false);
        }
      }
    }

    initPage();
    return () => {
      active = false;
    };
  }, [router]);

  const filteredProperties = properties.filter((item) => {
    if (queryType && queryType !== 'ALL' && item.type !== queryType) {
      return false;
    }
    if (queryText) {
      const hay = `${item.title || ''} ${item.city || ''} ${item.address || ''} ${item.type || ''}`.toLowerCase();
      if (!hay.includes(queryText)) return false;
    }
    return true;
  });

  if (checkingSession) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">
        Memuat halaman...
      </div>
    );
  }

  const primaryPhone =
    properties.find((p) => p.owner?.phone)?.owner?.phone || '6281234567890';

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800">
      <HeroSection />

      {/* <RekomendasiKostSection /> */}

      <UnitSelectionSection properties={filteredProperties} />

      {/* Jika sedang mencari, bagian informasi tambahan disembunyikan */}
      {!isSearching && (
        <>
          <FacilitiesSection />
          <LocationAccessSection />
          <RulesSystemSection />
          <BookingFlowContact whatsappNumber={primaryPhone} />
          <PopularLinks />
        </>
      )}

      <LandingFooter />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">
          Memuat halaman...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}