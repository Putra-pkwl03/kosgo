# KosGo

KosGo adalah aplikasi pencarian dan pengelolaan kost berbasis Next.js App Router, Prisma, dan MySQL.

## Struktur sumber

- `src/app/` berisi halaman, layout, dan route handler API yang mengikuti struktur route Next.js.
- `src/components/` berisi komponen UI yang dikelompokkan berdasarkan domain seperti `auth/`, `landing/`, `pemilik/`, `pencari/`, dan `map/`.
- `src/lib/` berisi integrasi bersama seperti autentikasi dan Prisma.
- `src/data/` berisi data statis untuk UI.
- `prisma/` berisi skema data dan migrasi.

## Alur akun

- Registrasi di `/register` selalu membuat akun Pencari Kost (`PENGGUNA_UMUM`).
- Setelah login, pengguna tiba di beranda. Menu akun menyediakan `Daftarkan Kost`.
- Pengguna yang belum mendaftarkan kost mengisi `/daftar-kost`; server menyimpan profil pemilik dan kost pertama dalam satu transaksi, lalu memperbarui role akun menjadi `ADMIN_KOS`.
- Kost baru menunggu verifikasi dan pemilik diarahkan ke dashboard pengelolaan.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The home page is implemented in `src/app/page.jsx`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
