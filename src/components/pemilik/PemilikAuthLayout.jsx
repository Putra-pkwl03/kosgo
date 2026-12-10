import React from 'react';
import Link from 'next/link';
import PemilikHeroBanner from './PemilikHeroBanner';

export default function PemilikAuthLayout({
  children,
  bannerTitle,
  bannerDescription,
  bannerImage,
  hideLogo = false,
  reverseLayout = false,
}) {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white overflow-x-hidden">
      {/* Kolom Form Login: Kanan di desktop jika reverseLayout={true}, penuh di mobile */}
      <div
        className={`w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-10 lg:p-12 min-h-screen ${
          reverseLayout ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {!hideLogo ? (
          <div className="w-full flex justify-start">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo.png"
                alt="KosGo Logo"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>
          </div>
        ) : (
          <div />
        )}

        {/* Form login pas di tengah */}
        <div className="w-full flex-1 flex items-center justify-center py-6">
          <div className="w-full max-w-md mx-auto">{children}</div>
        </div>

        <div />
      </div>

      {/* Kolom Banner Hijau: Hilang di mobile/tablet (< lg), tampil di kiri desktop jika reverseLayout={true} */}
      <div
        className={`hidden lg:flex lg:w-1/2 min-h-screen items-center justify-center ${
          reverseLayout ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="w-full h-full flex items-center justify-center [&>*]:w-full [&>*]:h-full [&>*]:flex [&>*]:items-center [&>*]:justify-center">
          <PemilikHeroBanner
            title={bannerTitle}
            description={bannerDescription}
            imageSrc={bannerImage}
          />
        </div>
      </div>
    </div>
  );
}