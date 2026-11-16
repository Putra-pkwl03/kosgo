import React from 'react';
import Link from 'next/link';
import PemilikHeroBanner from './PemilikHeroBanner';

export default function PemilikAuthLayout({
  children,
  bannerTitle,
  bannerDescription,
  bannerImage,
}) {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white">
      {/* SISI KIRI: Form Container */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-10 lg:p-16 min-h-screen">
        {/* Logo Header */}
        <div>
          <Link href="/" className="inline-block">
            <img
              src="/images/logo.png"
              alt="PapiKost Logo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Form Isi Halaman */}
        <div className="max-w-md w-full mx-auto my-auto py-8">
          {children}
        </div>

        {/* Kosong untuk menjaga spacing flexbox justify-between */}
        <div />
      </div>

      {/* SISI KANAN: Hero Banner */}
      <PemilikHeroBanner
        title={bannerTitle}
        description={bannerDescription}
        imageSrc={bannerImage}
      />
    </div>
  );
}