'use client';

import HeroSection from '@/components/HeroSection';
import RekomendasiKostSection from '@/components/RekomendasiKostSection';
import PanduanBookingSection from '@/components/PanduanBookingSection';
import PencarianPopularSection from '@/components/PencarianPopularSection';
import TipsMencariKostSection from '@/components/TipsMencariKostSection';
import FaqSection from '@/components/FaqSection';
import PromoBanner from '@/components/PromoBanner';
import PopularLinks from '@/components/PopularLinks';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800">
      <HeroSection />

      <RekomendasiKostSection />

      <PanduanBookingSection />

      <PencarianPopularSection />

      <TipsMencariKostSection />

      <FaqSection />

      <div className="max-w-6xl mx-auto px-6 w-full">
        <PromoBanner />
      </div>

      <PopularLinks />

      <footer className="mt-auto py-4 bg-emerald-600 text-white text-xs text-center border-t border-emerald-700/50">
        <p>&copy; {new Date().getFullYear()} PapiKost. Seluruh Hak Cipta Dilindungi.</p>
      </footer>
    </div>
  );
}