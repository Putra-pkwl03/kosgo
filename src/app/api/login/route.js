import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

const OWNER_ROLES = ["ADMIN_KOS", "PEMILIK"];

export async function POST(request) {
  try {
    const body = await request.json();
    const rawIdentifier = (body?.identifier || body?.email || "").toString().trim();
    const password = body?.password?.toString() || "";

    if (!rawIdentifier || !password) {
      return NextResponse.json(
        { error: "Email atau nomor telepon dan kata sandi wajib diisi." },
        { status: 400 },
      );
    }

    const normalizedEmail = rawIdentifier.toLowerCase();

    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: normalizedEmail },
          { phone: rawIdentifier },
        ],
      },
      include: {
        ownerProfile: {
          select: {
            verificationStatus: true,
            businessName: true,
          },
        },
        seekerProfile: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!user || !user.password) {
      return NextResponse.json(
        { error: "Email / nomor telepon atau kata sandi salah." },
        { status: 401 },
      );
    }

    if (user.isBlocked) {
      return NextResponse.json(
        { error: "Akun Anda telah diblokir. Hubungi pengelola sistem." },
        { status: 403 },
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "Email / nomor telepon atau kata sandi salah." },
        { status: 401 },
      );
    }

    const isOwner = OWNER_ROLES.includes(user.role);

    const verificationStatus = isOwner
      ? user.ownerProfile?.verificationStatus || "PENDING"
      : "APPROVED";

    const redirectTo = isOwner ? "/dashboard/pemilik" : "/dashboard/pencari";

    return NextResponse.json(
      {
        message: "Login berhasil.",
        redirectTo,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          verificationStatus,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error login user:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan pada server saat memproses login." },
      { status: 500 },
    );
  }
}