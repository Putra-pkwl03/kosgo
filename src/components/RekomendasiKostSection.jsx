'use client';

import { useState, useRef, useEffect } from 'react';
import KostCard from './KostCard';

const rekomendasiKost = [
  {
    id: 1,
    title: 'Kost Farizsa',
    location: 'Tamalanrea, Makassar',
    price: '2.000.000',
    remaining: 'Sisa 3 kamar',
    type: 'Kost',
    gender: 'Campur',
    views: 236,
    image: '/images/kos1.png',
  },
  {
    id: 2,
    title: 'Kost AHPSUBIZ',
    location: 'Menteng Dalam, Jakarta...',
    price: '2.350.000',
    remaining: 'Sisa 9 kamar',
    type: 'Kost',
    gender: 'Pria',
    views: 551,
    image: '/images/kos2.png',
  },
  {
    id: 3,
    title: 'Cozzy Residence Wedasari...',
    location: 'Padang, Denpasar',
    price: '4.000.000',
    remaining: 'Sisa 13 kamar',
    type: 'Kost',
    gender: 'Campur',
    views: 92,
    image: '/images/kos3.png',
  },
  {
    id: 4,
    title: 'Cozzy Residence Wedasari...',
    location: 'Padang, Denpasar',
    price: '5.000.000',
    remaining: 'Sisa 10 kamar',
    type: 'Kost',
    gender: 'Campur',
    views: 94,
    image: '/images/kos1.png',
  },
  {
    id: 5,
    title: 'Kost Eksklusif Emerald',
    location: 'Cilandak, Jakarta Selatan',
    price: '3.500.000',
    remaining: 'Sisa 2 kamar',
    type: 'Kost',
    gender: 'Wanita',
    views: 412,
    image: '/images/kos2.png',
  },
  {
    id: 6,
    title: 'Kost Modern Minimalis',
    location: 'Coblong, Bandung',
    price: '1.800.000',
    remaining: 'Sisa 5 kamar',
    type: 'Kost',
    gender: 'Campur',
    views: 310,
    image: '/images/kos3.png',
  },
  {
    id: 7,
    title: 'Kost Asri Residence',
    location: 'Lowokwaru, Malang',
    price: '1.500.000',
    remaining: 'Sisa 4 kamar',
    type: 'Kost',
    gender: 'Putri',
    views: 180,
    image: '/images/kos1.png',
  },
  {
    id: 8,
    title: 'Kost Student Park',
    location: 'Depok, Sleman',
    price: '2.200.000',
    remaining: 'Sisa 1 kamar',
    type: 'Kost',
    gender: 'Campur',
    views: 620,
    image: '/images/kos2.png',
  },
  {
    id: 9,
    title: 'Kost Green Garden',
    location: 'Mulyorejo, Surabaya',
    price: '1.900.000',
    remaining: 'Sisa 6 kamar',
    type: 'Kost',
    gender: 'Putra',
    views: 290,
    image: '/images/kos3.png',
  },
];

export default function RekomendasiKostSection() {
  const scrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0); // 0: Kiri, 1: Tengah, 2: Kanan
  const shiftCounter = useRef(0); // Menghitung berapa kali card bergeser

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 324; // Lebar 1 card (300px) + gap (24px)

    const interval = setInterval(() => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const isEnd = container.scrollLeft >= maxScroll - 15;

      // Jika hitungan geseran sudah 9 kali (3 geseran x 3 titik) ATAU sudah mentok ujung kanan
      if (shiftCounter.current >= 9 || isEnd) {
        shiftCounter.current = 0;
        setActiveDot(0);
        container.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        // Geser ke kanan sejauh 1 card
        container.scrollBy({ left: cardWidth, behavior: 'smooth' });
        shiftCounter.current += 1;

        // Hitung titik aktif berdasarkan kelipatan 3 kali geseran
        // 0, 1, 2 geseran -> Titik 0 (Kiri)
        // 3, 4, 5 geseran -> Titik 1 (Tengah)
        // 6, 7, 8 geseran -> Titik 2 (Kanan)
        const newDotIndex = Math.floor(shiftCounter.current / 3);
        setActiveDot(Math.min(newDotIndex, 2));
      }
    }, 2000); // Bergeser setiap 2 detik

    return () => clearInterval(interval);
  }, []);

  // Fungsi klik titik secara manual
  const handleDotClick = (dotIndex) => {
    const container = scrollRef.current;
    if (!container) return;

    const cardWidth = 324;
    // Set hitungan geseran ke awal siklus titik yang diklik (0, 3, atau 6)
    shiftCounter.current = dotIndex * 3;
    setActiveDot(dotIndex);

    container.scrollTo({
      left: dotIndex * 3 * cardWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Rekomendasi Kost Untukmu
          </h2>
          <div className="w-16 h-1.5 bg-emerald-500 mx-auto rounded-full" />
          <p className="text-slate-500 text-sm md:text-base font-normal pt-2">
            Temukan kost terbaik yang sesuai dengan kebutuhan dan budget kamu
          </p>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide py-4 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {rekomendasiKost.map((item) => (
            <KostCard key={item.id} item={item} />
          ))}
        </div>

        {/* Indikator 3 Titik */}
        <div className="flex justify-center items-center gap-2 mt-10">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === idx
                  ? 'w-3 h-3 bg-emerald-500 scale-110'
                  : 'w-2.5 h-2.5 bg-slate-200 hover:bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}