import { redirect } from 'next/navigation';
import { Building2, CheckCircle2 } from 'lucide-react';
import { auth } from '@/lib/auth';
import OwnerOnboardingForm from '@/components/pemilik/OwnerOnboardingForm';

const OWNER_ROLES = ['ADMIN_KOS', 'PEMILIK'];

export default async function DaftarKostPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect('/login?callbackUrl=%2Fdaftar-kost');
  }

  if (OWNER_ROLES.includes(session.user.role)) {
    redirect('/dashboard/pemilik');
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-50 via-slate-50 to-white px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-slate-900/10 lg:grid-cols-[0.85fr_1.15fr]">
        <aside className="relative hidden overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-500 p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-200/20 blur-3xl" />
          <div className="relative">
            <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <Building2 className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-100">KosGo untuk pemilik</p>
            <h1 className="mt-4 text-4xl font-black leading-tight">Mulai kelola kost dengan lebih mudah.</h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-emerald-50">
              Isi informasi kost pertama Anda. Kami akan meninjau datanya sebelum ditampilkan kepada pencari.
            </p>
          </div>
          <ul className="relative space-y-4 text-sm text-emerald-50">
            <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 shrink-0" /> Kelola informasi properti dalam satu dashboard</li>
            <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 shrink-0" /> Pantau ketersediaan dan pesanan kost</li>
          </ul>
        </aside>

        <section className="p-6 sm:p-10 lg:p-12">
          <div className="mx-auto max-w-xl">
            <div className="mb-7 lg:hidden">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                <Building2 className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">KosGo untuk pemilik</p>
            </div>
            <div className="mb-7">
              <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">Daftarkan kost pertama</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Akun Anda tetap sama. Lengkapi detail properti berikut untuk mengaktifkan dashboard pemilik.
              </p>
            </div>
            <OwnerOnboardingForm />
          </div>
        </section>
      </div>
    </main>
  );
}
