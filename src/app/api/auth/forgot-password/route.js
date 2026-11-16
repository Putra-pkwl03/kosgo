import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sendResetPasswordEmail } from '@/lib/email';
import crypto from 'crypto';

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email wajib diisi' }, { status: 400 });
    }

    // 1. Cek ketersediaan user
    const user = await db.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { message: 'Jika email terdaftar, tautan pemulihan akan dikirim.' },
        { status: 200 }
      );
    }

    // 2. Generate Token unik & waktu kedaluwarsa (1 jam)
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 3600000); // 1 jam

    // 3. Simpan token ke database
    await db.passwordResetToken.deleteMany({ where: { email } });
    await db.passwordResetToken.create({
      data: { email, token, expiresAt },
    });

    // 4. Kirim email reset
    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;
    await sendResetPasswordEmail(email, resetUrl);

    return NextResponse.json(
      { message: 'Tautan reset kata sandi berhasil dikirim.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('FORGOT_PASSWORD_ERROR:', error);
    return NextResponse.json(
      { error: 'Gagal memproses permintaan' },
      { status: 500 }
    );
  }
}