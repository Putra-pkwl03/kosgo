'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function PencarianPopularSection() {
  const scrollContainerRef = useRef(null);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section dengan Tombol Navigasi */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            Pencarian Popular
          </h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 transition-colors shadow-sm"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 transition-colors shadow-sm"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Kontainer Slider Scrollable */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4 no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {/* 1. Jakarta (Full Height) */}
          <div className="w-[180px] md:w-[220px] h-[360px] flex-shrink-0">
            <Link 
              href="/search?city=jakarta" 
              className="relative w-full h-full rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos1.png"
                alt="Jakarta"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-sm md:text-base">Jakarta</span>
                <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </div>

          {/* 2. Bandung & Yogyakarta (Stacked Column) */}
          <div className="w-[180px] md:w-[220px] h-[360px] flex-shrink-0 flex flex-col gap-4">
            <Link 
              href="/search?city=bandung" 
              className="relative flex-1 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos2.png"
                alt="Bandung"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-xs md:text-sm">Bandung</span>
                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
            <Link 
              href="/search?city=yogyakarta" 
              className="relative flex-1 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos3.png"
                alt="Yogyakarta"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-xs md:text-sm">Yogyakarta</span>
                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          </div>

          {/* 3. Bali (Full Height) */}
          <div className="w-[180px] md:w-[220px] h-[360px] flex-shrink-0">
            <Link 
              href="/search?city=bali" 
              className="relative w-full h-full rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos3.png"
                alt="Bali"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-sm md:text-base">Bali</span>
                <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </div>

          {/* 4. Surabaya & Medan (Stacked Column) */}
          <div className="w-[180px] md:w-[220px] h-[360px] flex-shrink-0 flex flex-col gap-4">
            <Link 
              href="/search?city=surabaya" 
              className="relative flex-1 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos1.png"
                alt="Surabaya"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-xs md:text-sm">Surabaya</span>
                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
            <Link 
              href="/search?city=medan" 
              className="relative flex-1 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos2.png"
                alt="Medan"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-xs md:text-sm">Medan</span>
                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          </div>

          {/* 5. Semarang (Full Height) */}
          <div className="w-[180px] md:w-[220px] h-[360px] flex-shrink-0">
            <Link 
              href="/search?city=semarang" 
              className="relative w-full h-full rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos2.png"
                alt="Semarang"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-sm md:text-base">Semarang</span>
                <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          </div>

          {/* 6. Tangerang & Makassar (Stacked Column) */}
          <div className="w-[180px] md:w-[220px] h-[360px] flex-shrink-0 flex flex-col gap-4">
            <Link 
              href="/search?city=tangerang" 
              className="relative flex-1 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos3.png"
                alt="Tangerang"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-xs md:text-sm">Tangerang</span>
                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
            <Link 
              href="/search?city=makassar" 
              className="relative flex-1 rounded-2xl overflow-hidden group shadow-sm hover:shadow-md transition-all block"
            >
              <Image
                src="/images/kos1.png"
                alt="Makassar"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                <span className="font-bold text-xs md:text-sm">Makassar</span>
                <div className="w-5 h-5 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}