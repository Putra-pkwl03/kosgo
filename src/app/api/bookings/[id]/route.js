import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import prisma from '@/lib/prisma';

const OWNER_ROLES = ['ADMIN_KOS', 'PEMILIK'];

export async function PATCH(req, { params }) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Silakan login terlebih dahulu.' },
        { status: 401 }
      );
    }

    if (!OWNER_ROLES.includes(session.user.role)) {
      return NextResponse.json(
        { error: 'Hanya Admin Kos yang dapat menyetujui pemesanan.' },
        { status: 403 }
      );
    }

    const { id } = await params;
    const bookingId = String(id || '').trim();
    if (!bookingId) {
      return NextResponse.json(
        { error: 'ID pemesanan tidak valid.' },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const rawStatus = String(body?.status || 'CONFIRMED').toUpperCase();
    const nextStatus =
      rawStatus === 'DITERIMA' || rawStatus === 'APPROVED' || rawStatus === 'CONFIRMED'
        ? 'CONFIRMED'
        : rawStatus === 'REJECTED' || rawStatus === 'DITOLAK'
          ? 'REJECTED'
          : null;

    if (!nextStatus) {
      return NextResponse.json(
        { error: 'Status pemesanan tidak valid.' },
        { status: 400 }
      );
    }

    const existing = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        property: {
          select: {
            id: true,
            ownerId: true,
          },
        },
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: 'Data pemesanan tidak ditemukan.' },
        { status: 404 }
      );
    }

    if (existing.property?.ownerId !== session.user.id) {
      return NextResponse.json(
        { error: 'Anda tidak berhak memproses pemesanan properti ini.' },
        { status: 403 }
      );
    }

    const updated = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: nextStatus },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
        property: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        id: updated.id,
        status: updated.status,
        booking: updated,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('PATCH /api/bookings/[id] error:', error);
    return NextResponse.json(
      { error: 'Gagal memperbarui status pemesanan.', detail: error?.message },
      { status: 500 }
    );
  }
}