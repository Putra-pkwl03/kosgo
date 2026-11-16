import React from 'react';

export default function PemilikHeroBanner({
  title = 'Halo, Pemilik Kost!',
  description = 'Kelola properti kost Anda dengan mudah dan profesional bersama PapiKost',
  imageSrc = '/images/foto3.png',
}) {
  return (
    <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-600 text-white flex-col items-center justify-center p-12 relative overflow-hidden">
      {/* Dekorasi Lingkaran Latar Belakang */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/10 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-md text-center space-y-6 relative z-10">
        {/* Ilustrasi Maskot */}
        <div className="w-48 h-48 mx-auto relative flex items-center justify-center">
          <img
            src={imageSrc}
            alt="Karakter PapiKost"
            className="w-full h-full object-contain drop-shadow-2xl"
          />
        </div>

        {/* Teks Sambutan */}
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight">{title}</h2>
          <div className="w-12 h-1 bg-yellow-300 mx-auto rounded-full" />
          <p className="text-emerald-50 text-sm font-medium leading-relaxed opacity-95">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}