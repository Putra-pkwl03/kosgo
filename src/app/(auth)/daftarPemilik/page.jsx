'use client';

import PemilikAuthLayout from '@/components/pemilik/PemilikAuthLayout';
import AdminKosRegisterForm from '@/components/pemilik/AdminKosRegisterForm';

export default function DaftarPemilikPage() {
  return (
    <PemilikAuthLayout
      bannerTitle="Halo, Pemilik & Admin Kos!"
      bannerDescription="Daftarkan properti kos Anda dan kelola ketersediaan kamar serta pesanan dengan mudah di KosGo."
      bannerImage="/images/foto3.png"
      reverseLayout={true}
      hideLogo={true}
    >
      <AdminKosRegisterForm />
    </PemilikAuthLayout>
  );
}