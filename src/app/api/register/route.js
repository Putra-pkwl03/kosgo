import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Data pendaftaran tidak valid." },
        { status: 400 },
      );
    }
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body?.phone === "string"
      ? body.phone.trim()
      : typeof body?.whatsapp === "string"
        ? body.whatsapp.trim()
        : "";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Nama, email, dan kata sandi wajib diisi." },
        { status: 400 },
      );
    }

    if (
      name.length > 191 ||
      email.length > 191 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length > 191
    ) {
      return NextResponse.json(
        { error: "Nama, email, atau nomor WhatsApp tidak valid." },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Kata sandi minimal 6 karakter." },
        { status: 400 },
      );
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          ...(phone ? [{ phone }] : []),
        ],
      },
      select: { id: true },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "Email atau nomor WhatsApp sudah terdaftar." },
        { status: 409 },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const createdUser = await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        password: hashedPassword,
        role: "PENGGUNA_UMUM",
        seekerProfile: { create: {} },
      },
      select: { id: true, name: true, email: true, role: true },
    });

    return NextResponse.json(
      {
        message: "Pendaftaran akun pengguna berhasil.",
        user: createdUser,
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
