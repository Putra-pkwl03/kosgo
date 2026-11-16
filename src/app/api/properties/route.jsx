import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { db } from '@/lib/db';
import { calculateDistance, getCoordinates } from '@/lib/geocoding';
import { validatePropertyInput } from '@/lib/property-input';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const searchLocation = searchParams.get('location');
    const maxRadius = parseFloat(searchParams.get('radius') || '10');

    let properties = await db.property.findMany({
      where: { verificationStatus: 'APPROVED' },
      include: { rooms: true },
    });

    if (searchLocation) {
      const targetCoords = await getCoordinates(searchLocation);
      if (targetCoords) {
        properties = properties
          .map((prop) => {
            const distance = calculateDistance(
              targetCoords.lat,
              targetCoords.lon,
              prop.latitude,
              prop.longitude
            );
            return { ...prop, distance: parseFloat(distance.toFixed(2)) };
          })
          .filter((prop) => prop.distance <= maxRadius)
          .sort((a, b) => a.distance - b.distance);
      }
    }

    return NextResponse.json({ success: true, data: properties });
  } catch (error) {
    console.error('Gagal mengambil data properti:', error);
    return NextResponse.json(
      { success: false, message: 'Gagal mengambil data properti' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Silakan masuk terlebih dahulu.' }, { status: 401 });
  }
  if (session.user.role !== 'PEMILIK') {
    return NextResponse.json({ error: 'Akses hanya untuk pemilik kos.' }, { status: 403 });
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
    const created = await db.property.create({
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
        ownerId: session.user.id,
        images: {
          create: property.images.map((image, index) => ({
            url: image.url,
            cloudinaryPublicId: image.publicId,
            sortOrder: index,
          })),
        },
        rooms: {
          create: property.rooms.map((room) => ({
            roomNumber: room.roomNumber,
            price: new Prisma.Decimal(room.price),
            capacity: room.capacity,
            availableCount: room.availableCount,
            facilities: room.facilities,
            status: room.availableCount > 0 ? 'AVAILABLE' : 'MAINTENANCE',
          })),
        },
      },
      select: { id: true },
    });

    revalidatePath('/dashboard/pemilik');
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error) {
    console.error('Gagal menambahkan properti kos:', error);
    return NextResponse.json(
      { error: 'Data kos gagal disimpan. Silakan coba lagi.' },
      { status: 500 }
    );
  }
}