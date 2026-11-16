import { Prisma } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { getCoordinates } from '@/lib/geocoding';
import { validatePropertyInput } from '@/lib/property-input';

async function getOwnerSession() {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: NextResponse.json({ error: 'Silakan masuk terlebih dahulu.' }, { status: 401 }) };
  }
  if (session.user.role !== 'PEMILIK') {
    return { error: NextResponse.json({ error: 'Akses hanya untuk pemilik kos.' }, { status: 403 }) };
  }
  return { userId: session.user.id };
}

export async function PATCH(request, { params }) {
  const owner = await getOwnerSession();
  if (owner.error) return owner.error;

  const { id } = await params;
  const currentProperty = await db.property.findFirst({
    where: { id, ownerId: owner.userId },
    select: { id: true, rooms: { select: { id: true } } },
  });
  if (!currentProperty) {
    return NextResponse.json({ error: 'Data kos tidak ditemukan.' }, { status: 404 });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json({ error: 'Format data tidak valid.' }, { status: 400 });
  }

  const validation = validatePropertyInput(input);
  if (validation.error) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const property = validation.data;
  const existingRoomIds = new Set(currentProperty.rooms.map((room) => room.id));
  const submittedRoomIds = property.rooms
    .map((room) => room.id)
    .filter(Boolean);

  if (submittedRoomIds.some((roomId) => !existingRoomIds.has(roomId))) {
    return NextResponse.json({ error: 'Tipe kamar tidak valid untuk kos ini.' }, { status: 400 });
  }
  if (new Set(submittedRoomIds).size !== submittedRoomIds.length) {
    return NextResponse.json({ error: 'Tipe kamar duplikat.' }, { status: 400 });
  }

  const removedRoomIds = [...existingRoomIds].filter(
    (roomId) => !submittedRoomIds.includes(roomId)
  );
  if (removedRoomIds.length > 0) {
    const bookingCount = await db.booking.count({
      where: { roomId: { in: removedRoomIds } },
    });
    if (bookingCount > 0) {
      return NextResponse.json(
        { error: 'Tipe kamar yang memiliki riwayat booking tidak dapat dihapus.' },
        { status: 409 }
      );
    }
  }

  const coordinates = await getCoordinates(`${property.address}, ${property.city}`);
  if (
    !coordinates ||
    !Number.isFinite(coordinates.lat) ||
    !Number.isFinite(coordinates.lon) ||
    Math.abs(coordinates.lat) > 90 ||
    Math.abs(coordinates.lon) > 180
  ) {
    return NextResponse.json(
      { error: 'Alamat tidak dapat ditemukan. Periksa alamat dan kota.' },
      { status: 422 }
    );
  }

  try {
    await db.$transaction(async (transaction) => {
      await transaction.property.update({
        where: { id },
        data: {
          title: property.title,
          type: property.type,
          address: property.address,
          city: property.city,
          description: property.description,
          facilities: property.facilities.join(', '),
          contactName: property.contactName,
          contactPhone: property.contactPhone,
          latitude: coordinates.lat,
          longitude: coordinates.lon,
        },
      });

      await transaction.propertyImage.deleteMany({ where: { propertyId: id } });
      await transaction.propertyImage.createMany({
        data: property.images.map((image, index) => ({
          propertyId: id,
          url: image.url,
          cloudinaryPublicId: image.publicId,
          sortOrder: index,
        })),
      });

      if (removedRoomIds.length > 0) {
        await transaction.room.deleteMany({
          where: { propertyId: id, id: { in: removedRoomIds } },
        });
      }

      for (const room of property.rooms) {
        const roomData = {
          roomNumber: room.roomNumber,
          price: new Prisma.Decimal(room.price),
          capacity: room.capacity,
          availableCount: room.availableCount,
          facilities: room.facilities,
          status: room.availableCount > 0 ? 'AVAILABLE' : 'MAINTENANCE',
        };

        if (room.id) {
          await transaction.room.update({ where: { id: room.id }, data: roomData });
        } else {
          await transaction.room.create({
            data: { ...roomData, propertyId: id },
          });
        }
      }
    });

    revalidatePath('/dashboard/pemilik');
    revalidatePath('/api/properties');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Gagal memperbarui properti kos:', error);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
      return NextResponse.json(
        { error: 'Tipe kamar yang memiliki riwayat booking tidak dapat dihapus.' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: 'Data kos gagal diperbarui. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}

export async function DELETE(_request, { params }) {
  const owner = await getOwnerSession();
  if (owner.error) return owner.error;

  const { id } = await params;
  const property = await db.property.findFirst({
    where: { id, ownerId: owner.userId },
    select: { id: true, rooms: { select: { id: true } } },
  });
  if (!property) {
    return NextResponse.json({ error: 'Data kos tidak ditemukan.' }, { status: 404 });
  }

  const roomIds = property.rooms.map((room) => room.id);
  if (roomIds.length > 0) {
    const bookingCount = await db.booking.count({
      where: { roomId: { in: roomIds } },
    });
    if (bookingCount > 0) {
      return NextResponse.json(
        { error: 'Kos yang memiliki riwayat booking tidak dapat dihapus.' },
        { status: 409 }
      );
    }
  }

  try {
    await db.property.delete({ where: { id } });
    revalidatePath('/dashboard/pemilik');
    revalidatePath('/api/properties');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Gagal menghapus properti kos:', error);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2003') {
      return NextResponse.json(
        { error: 'Kos yang memiliki riwayat booking tidak dapat dihapus.' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: 'Data kos gagal dihapus. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}
