import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const now = new Date();

    const expiredBookings = await db.booking.findMany({
      where: {
        status: 'PENDING',
        expiresAt: { lte: now }
      }
    });

    for (const booking of expiredBookings) {
      await db.booking.update({
        where: { id: booking.id },
        data: { status: 'EXPIRED' }
      });

      await db.room.update({
        where: { id: booking.roomId },
        data: { status: 'AVAILABLE' }
      });
    }

    return NextResponse.json({ 
      success: true,
      message: `Berhasil memproses ${expiredBookings.length} pemesanan kedaluwarsa.` 
    });
  } catch (error) {
    console.error('Gagal menjalankan Cron Job:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal memproses pemesanan kedaluwarsa.' }, 
      { status: 500 }
    );
  }
}