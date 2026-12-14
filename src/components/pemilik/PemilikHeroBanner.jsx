import Image from 'next/image';
import { MapPin, ShieldCheck, Zap } from 'lucide-react';

const BENEFITS = [
  { icon: ShieldCheck, label: 'Aman & terpercaya' },
  { icon: Zap, label: 'Proses super cepat' },
  { icon: MapPin, label: 'Pilihan kost terbaik' },
];

export default function PemilikHeroBanner({
  title = 'Halo, Pemilik Kost!',
  description = 'Kelola properti kost Anda dengan mudah dan profesional bersama KosGo.',
  imageSrc = '/images/foto3.png',
  variant = 'register',
}) {
  const isLogin = variant === 'login';

  return (
    <div className="relative isolate flex h-full min-h-[calc(100vh-3rem)] flex-col overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 px-7 py-7 text-white sm:px-10 sm:py-9 xl:px-12">
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/kos1.png"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          quality={70}
          priority
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/85 via-emerald-900/80 to-teal-800/85" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#d1fae5_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>
      <div className="pointer-events-none absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full border-[4rem] border-white/[0.06]" />
      <div className="pointer-events-none absolute -bottom-48 -left-32 h-[34rem] w-[34rem] rounded-full bg-emerald-400/15 blur-3xl" />

      <BrandMark centered={isLogin} />

      <div
        className={`relative z-10 flex flex-1 items-center ${
          isLogin
            ? 'flex-col justify-center text-center'
            : 'grid grid-cols-1 gap-2 text-center lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:text-left xl:gap-0'
        }`}
      >
        <div
          className={`max-w-xl py-4 ${
            isLogin ? 'order-last text-center' : 'text-center lg:text-left'
          }`}
        >
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-100">
            Temukan hunian yang pas
          </span>
          <h2
            className={`mt-5 text-3xl font-black leading-[1.12] tracking-tight sm:text-4xl ${
              isLogin ? 'xl:text-[2.7rem]' : 'xl:text-[2.35rem]'
            }`}
          >
            {title}
          </h2>
          <div
            className={`mt-5 h-1 w-16 rounded-full bg-emerald-300 ${
              isLogin ? 'mx-auto' : 'mx-auto lg:mx-0'
            }`}
          />
          <p
            className={`mt-5 max-w-md text-sm leading-6 text-emerald-50/90 sm:text-base ${
              isLogin ? 'mx-auto' : 'mx-auto lg:mx-0'
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`relative mx-auto flex w-full max-w-sm items-end justify-center ${
            isLogin
              ? 'order-first h-56 sm:h-64 xl:h-[22rem]'
              : 'h-48 sm:h-64 lg:h-80 lg:max-w-none xl:h-[min(52vh,28rem)]'
          }`}
        >
          <div className="absolute bottom-3 h-3/4 w-4/5 rounded-full bg-emerald-300/15 blur-3xl" />
          <Image
            src={imageSrc}
            alt="Ilustrasi KosGo"
            width={560}
            height={640}
            priority
            className={`relative z-10 h-full w-full drop-shadow-2xl ${
              isLogin ? 'object-contain' : 'object-cover'
            }`}
          />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3">
        {BENEFITS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.07] px-2 py-3 text-center backdrop-blur-sm"
          >
            <Icon className="h-5 w-5 text-emerald-300" />
            <span className="text-[10px] font-semibold leading-tight text-emerald-50 sm:text-xs">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandMark({ centered }) {
  return (
    <div className={`relative z-10 flex items-center gap-2 ${centered ? 'justify-center' : ''}`}>
      <Image
        src="/images/logo.png"
        alt=""
        width={44}
        height={44}
        priority
        className="h-10 w-10 rounded-xl bg-white object-contain p-1"
      />
      <span className="text-xl font-extrabold tracking-tight text-white">
        Kos<span className="text-emerald-300">Go</span>
      </span>
    </div>
  );
}
