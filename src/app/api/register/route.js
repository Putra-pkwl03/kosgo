import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

const VALID_PROPERTY_TYPES = ["PUTRA", "PUTRI", "CAMPUR", "APARTEMEN"];

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      whatsapp,
      phone,
      password,
      role,
      propertyDraft,
      verificationDocs,
    } = body;

    const rawPhone = (whatsapp || phone || "").trim();

    if (!name?.trim() || !email?.trim() || !rawPhone || !password) {
      return NextResponse.json(
        { error: "Nama, email, nomor WhatsApp, dan kata sandi wajib diisi." },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Kata sandi minimal 6 karakter." },
        { status: 400 },
      );
    }

    // Normalisasi role dari frontend ('PEMILIK'/'ADMIN_KOS' vs 'PENCARI'/'PENGGUNA_UMUM')
    const isAdminKos = role === "ADMIN_KOS" || role === "PEMILIK";
    const normalizedRole = isAdminKos ? "ADMIN_KOS" : "PENGGUNA_UMUM";

    // Validasi khusus jika mendaftar sebagai Admin Kos
    if (isAdminKos) {
      if (!propertyDraft?.kosName?.trim() || !propertyDraft?.address?.trim()) {
        return NextResponse.json(
          {
            error:
              "Nama kos dan alamat lengkap wajib diisi untuk pendaftaran Admin Kos.",
          },
          { status: 400 },
        );
      }

      const hasKtp = Boolean(verificationDocs?.ktpPhotoUrl?.trim());
      const hasFrontPhoto = Boolean(
        verificationDocs?.frontBuildingPhotoUrl?.trim(),
      );
      if (!hasKtp && !hasFrontPhoto) {
        return NextResponse.json(
          {
            error:
              "Wajib menyertakan minimal Foto KTP atau Foto Tampak Depan Bangunan Kos.",
          },
          { status: 400 },
        );
      }
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Cek apakah email atau nomor telepon sudah terdaftar di tabel User
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email: normalizedEmail }, { phone: rawPhone }],
      },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email atau nomor WhatsApp sudah terdaftar." },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Jika Admin Kos: simpan ke User + OwnerProfile + Property awal sekaligus
    if (isAdminKos) {
      const safeType = VALID_PROPERTY_TYPES.includes(propertyDraft.kosType)
        ? propertyDraft.kosType
        : "CAMPUR";

      const createdAdmin = await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            name: name.trim(),
            email: normalizedEmail,
            phone: rawPhone,
            password: hashedPassword,
            role: normalizedRole,
            ownerProfile: {
              create: {
                businessName: propertyDraft.kosName.trim(),
                identityNumber:
                  verificationDocs?.identityNumber?.trim() || null,
                ktpPhotoUrl: verificationDocs?.ktpPhotoUrl?.trim() || null,
                frontBuildingPhotoUrl:
                  verificationDocs?.frontBuildingPhotoUrl?.trim() || null,
                verificationStatus: "PENDING",
              },
            },
          },
        });

        await tx.property.create({
          data: {
            title: propertyDraft.kosName.trim(),
            description:
              propertyDraft.description?.trim() ||
              `Properti kos ${propertyDraft.kosName.trim()} (${safeType})`,
            address: propertyDraft.address.trim(),
            city: propertyDraft.city?.trim() || "Sleman",
            mapsLink: propertyDraft.mapsLink?.trim() || null,
            type: safeType,
            price: Number(propertyDraft.price) || 0,
            availableRooms: Number(propertyDraft.availableRooms) || 0,
            verificationStatus: "PENDING",
            isVerified: false,
            ownerId: user.id,
          },
        });

        return user;
      });

      return NextResponse.json(
        {
          message:
            "Pendaftaran Admin Kos berhasil dan sedang menunggu verifikasi.",
          user: {
            id: createdAdmin.id,
            name: createdAdmin.name,
            email: createdAdmin.email,
            role: createdAdmin.role,
          },
        },
        { status: 201 },
      );
    }

    // Jika Pengguna Umum: simpan ke tabel User + SeekerProfile
    const createdUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: normalizedEmail,
        phone: rawPhone,
        password: hashedPassword,
        role: normalizedRole,
        seekerProfile: {
          create: {},
        },
      },
    });

    return NextResponse.json(
      {
        message: "Pendaftaran akun pengguna berhasil.",
        user: {
          id: createdUser.id,
          name: createdUser.name,
          email: createdUser.email,
          role: createdUser.role,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error pendaftaran user:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server saat memproses pendaftaran." },
      { status: 500 },
    );
  }
}
