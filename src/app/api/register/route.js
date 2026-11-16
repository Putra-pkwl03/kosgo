import { NextResponse } from 'next/server';
import { db } from '@/lib/db'; // Sesuaikan lokasi impor Prisma Client Anda
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, password, role } = body;

    // 1. Validasi Input Wajib
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Nama, email, dan kata sandi wajib diisi.' },
        { status: 400 }
      );
    }

    // 2. Cek Apakah Email Sudah Terdaftar
    const existingUser = await db.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email sudah terdaftar. Gunakan email lain.' },
        { status: 400 }
      );
    }

    // 3. Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Simpan User Baru ke Database
    const newUser = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || 'PEMILIK', // Nilai default jika role dikirim dari form
      },
    });

    // 5. Kembalikan Response JSON Berhasil
    return NextResponse.json(
      {
        message: 'Pendaftaran akun berhasil!',
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    // Cetak error detail ke terminal Next.js / VS Code
    console.error('SERVER_REGISTER_ERROR:', error);

    // Kembalikan JSON error agar frontend tidak menerima HTML
    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan internal pada server.' },
      { status: 500 }
    );
  }
}