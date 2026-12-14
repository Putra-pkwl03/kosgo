'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import HeroSection from '@/components/landing/HeroSection';
// import RekomendasiKostSection from '@/components/DaftarKostSection';
import UnitSelectionSection from '@/components/landing/UnitSelectionSection';
import FacilitiesSection from '@/components/landing/FacilitiesSection';
import LocationAccessSection from '@/components/landing/LocationAccessSection';
import RulesSystemSection from '@/components/landing/RulesSystemSection';
import BookingFlowContact from '@/components/landing/BookingFlowContact';
import PopularLinks from '@/components/landing/PopularLinks';
import LandingFooter from '@/components/landing/LandingFooter';

function HomeContent() {
  const searchParams = useSearchParams();
  const [checkingSession, setCheckingSession] = useState(true);
  const [properties, setProperties] = useState([]);

  const queryText = (searchParams.get('q') || '').trim().toLowerCase();
  const queryType = (searchParams.get('type') || '').trim().toUpperCase();
  const queryDate = searchParams.get('date') || '';
  const rawMinPrice = searchParams.get('minPrice');
  const rawMaxPrice = searchParams.get('maxPrice');
  const minPrice =
    rawMinPrice !== null &&
    rawMinPrice !== '' &&
    Number.isFinite(Number(rawMinPrice)) &&
    Number(rawMinPrice) >= 0
      ? Number(rawMinPrice)
      : null;
  const maxPrice =
    rawMaxPrice !== null &&
    rawMaxPrice !== '' &&
    Number.isFinite(Number(rawMaxPrice)) &&
    Number(rawMaxPrice) >= 0
      ? Number(rawMaxPrice)
      : null;
  const availableOnly = searchParams.get('availableOnly') === 'true';

  const isSearching = Boolean(
    queryText || queryType || queryDate || minPrice !== null || maxPrice !== null || availableOnly
  );

  useEffect(() => {
    let active = true;

    async function initPage() {
      try {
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
  }, []);

  const filteredProperties = properties.filter((item) => {
    if (queryType && queryType !== 'ALL' && item.type !== queryType) {
      return false;
    }
    const price = Number(item.price || 0);
    if (minPrice !== null && price < minPrice) return false;
    if (maxPrice !== null && price > maxPrice) return false;
    if (availableOnly && Number(item.availableRooms || 0) <= 0) return false;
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

      <UnitSelectionSection
        properties={filteredProperties}
        entryDate={queryDate}
        isFilteredSearch={isSearching}
      />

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