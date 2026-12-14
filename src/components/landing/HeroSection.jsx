'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import HeroSearchFilter from '@/components/landing/HeroSearchFilter';

const BANNER_IMAGES = [
  '/images/kos1.png',
  '/images/kos2.png',
  '/images/kos3.png',
];

export default function HeroSection() {
  const [availableSlides, setAvailableSlides] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const visibleImageIndex = availableSlides.includes(currentImageIndex)
    ? currentImageIndex
    : availableSlides[0] ?? -1;

  useEffect(() => {
    if (availableSlides.length < 2) return undefined;

    const timer = setInterval(() => {
      setCurrentImageIndex((current) => {
        const currentPosition = availableSlides.indexOf(current);
        const nextPosition =
          currentPosition < 0 ? 0 : (currentPosition + 1) % availableSlides.length;
        return availableSlides[nextPosition];
      });
    }, 7000);

    return () => clearInterval(timer);
  }, [availableSlides]);

  return (
    <section className="relative flex h-[82vh] min-h-[580px] items-center justify-center overflow-hidden rounded-b-[2rem] bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 shadow-lg sm:rounded-b-[3rem] md:h-[85vh] md:min-h-[620px]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800" />
        {BANNER_IMAGES.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
              visibleImageIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={src}
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              quality={75}
              priority={index === 0}
              loading={index === 0 ? undefined : 'eager'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              className="h-full w-full object-cover"
              onLoad={() => {
                setAvailableSlides((slides) =>
                  slides.includes(index) ? slides : [...slides, index].sort((a, b) => a - b)
                );
              }}
              onError={() => {
                setAvailableSlides((slides) => slides.filter((slide) => slide !== index));
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/75 via-emerald-950/45 to-slate-950/35" />
          </div>
        ))}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,transparent_0%,rgba(2,44,34,0.2)_75%)]" />
      </div>

      <div className="relative z-20 mt-12 w-full max-w-6xl space-y-6 px-4 text-center text-white sm:mt-14 sm:px-6 md:space-y-7">
        <div className="mx-auto max-w-3xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-200 sm:text-sm">
            Temukan hunian yang pas untukmu
          </p>
          <h1 className="text-3xl font-black leading-tight tracking-tight drop-shadow-lg sm:text-4xl md:text-5xl">
            Temukan Kost Impianmu
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-6 text-emerald-50 drop-shadow-md sm:text-base md:text-lg">
            Ribuan pilihan kost nyaman dengan harga terjangkau di dekat kampus dan tempat kerja.
          </p>
        </div>

        <HeroSearchFilter />

        <div className="flex justify-center gap-2 pt-1" aria-label="Pilih gambar latar">
          {BANNER_IMAGES.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                if (availableSlides.includes(index)) setCurrentImageIndex(index);
              }}
              disabled={!availableSlides.includes(index)}
              aria-label={`Tampilkan gambar ${index + 1}`}
              aria-pressed={visibleImageIndex === index}
              className={`h-2.5 rounded-full transition-all duration-300 disabled:cursor-wait ${
                visibleImageIndex === index
                  ? 'w-8 bg-white'
                  : 'w-2.5 bg-white/55 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
