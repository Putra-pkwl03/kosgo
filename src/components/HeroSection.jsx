'use client';

import { useState, useEffect } from 'react';
import HeroSearchFilter from '@/components/HeroSearchFilter';

const bannerImages = [
  '/images/kos1.png',
  '/images/kos2.png',
  '/images/kos3.png',
];

const extendedImages = [...bannerImages, bannerImages[0]];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    bannerImages.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => prevIndex + 1);
    }, 7000);

    return () => clearInterval(timer);
  }, []);

  const handleTransitionEnd = () => {
    if (currentImageIndex === bannerImages.length) {
      setIsTransitioning(false);
      setCurrentImageIndex(0);
    }
  };

  useEffect(() => {
    if (!isTransitioning && currentImageIndex === 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  }, [isTransitioning, currentImageIndex]);

  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center bg-gray-900 shadow-lg rounded-b-[2.5rem] md:rounded-b-[4rem]">
      {/* Wrapper khusus gambar banner agar gambar tetap terpotong rapi, sementara popup kalender bisa keluar ke bawah */}
      <div className="absolute inset-0 overflow-hidden rounded-b-[2.5rem] md:rounded-b-[4rem] pointer-events-none">
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`absolute inset-0 flex ${
            isTransitioning ? 'transition-transform duration-1000 ease-in-out' : ''
          }`}
          style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
        >
          {extendedImages.map((src, index) => (
            <div key={`${src}-${index}`} className="relative min-w-full h-full flex-shrink-0 bg-gray-900">
              <img
                src={src}
                alt={`Kos Background ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 w-full max-w-5xl px-6 text-center text-white space-y-6 mt-16">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight drop-shadow-lg">
            Temukan Kost Impianmu
          </h1>
          <p className="text-base md:text-xl font-light text-slate-100 drop-shadow-md">
            Ribuan pilihan kost berkualitas dengan harga terjangkau di seluruh Indonesia
          </p>
        </div>

        <HeroSearchFilter />

        <div className="flex justify-center gap-2 pt-4">
          {bannerImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setIsTransitioning(true);
                setCurrentImageIndex(idx);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                (currentImageIndex % bannerImages.length) === idx
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}