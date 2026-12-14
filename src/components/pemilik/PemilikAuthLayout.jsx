import Link from 'next/link';
import Image from 'next/image';
import PemilikHeroBanner from './PemilikHeroBanner';

export default function PemilikAuthLayout({
  children,
  bannerTitle,
  bannerDescription,
  bannerImage,
  bannerVariant = 'register',
  hideLogo = false,
  reverseLayout = false,
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-emerald-50/70 p-0 sm:p-4 lg:p-6">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-teal-100/70 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1600px] overflow-hidden bg-white shadow-2xl shadow-emerald-950/10 sm:rounded-[2rem] lg:min-h-[calc(100vh-3rem)]">
        <section
          className={`relative z-10 flex min-h-screen w-full flex-col bg-white lg:min-h-[calc(100vh-3rem)] lg:w-1/2 ${
            reverseLayout ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          {!hideLogo && (
            <div className="px-6 pt-6 sm:px-10 sm:pt-8 lg:px-12">
              <Link href="/" className="inline-flex items-center gap-2">
                <Image
                  src="/images/logo.png"
                  alt="KosGo"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                  priority
                />
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  Kos<span className="text-emerald-600">Go</span>
                </span>
              </Link>
            </div>
          )}

          <div className="relative flex flex-1 px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
            <div className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-bl-full bg-emerald-50/80" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 rounded-tr-full bg-teal-50/80" />
            <div className="relative z-10 my-auto w-full max-w-[460px]">{children}</div>
          </div>
        </section>

        <aside
          className={`hidden min-h-[calc(100vh-3rem)] w-1/2 lg:block ${
            reverseLayout ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <PemilikHeroBanner
            title={bannerTitle}
            description={bannerDescription}
            imageSrc={bannerImage}
            variant={bannerVariant}
          />
        </aside>
      </div>
    </main>
  );
}
