import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_ROLES = ["PEMILIK", "ADMIN_KOS"];

export async function POST(request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json(
      { error: "Silakan masuk terlebih dahulu." },
      { status: 401 },
    );
  }
  if (!ALLOWED_ROLES.includes(session.user.role)) {
    return NextResponse.json(
      { error: "Akses hanya untuk pemilik kos." },
      { status: 403 },
    );
  }
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  if (!cloudName || !apiKey || !apiSecret) {
    console.error("Konfigurasi Cloudinary belum lengkap.");
    return NextResponse.json(
      { error: "Fitur unggah foto belum dikonfigurasi." },
      { status: 503 },
    );
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (
    Number.isFinite(contentLength) &&
    contentLength > MAX_FILE_SIZE + 64 * 1024
  ) {
    return NextResponse.json(
      { error: "Ukuran foto maksimal 5 MB." },
      { status: 413 },
    );
  }

  let file;
  try {
    const formData = await request.formData();
    file = formData.get("file");
  } catch {
    return NextResponse.json(
      { error: "Data file tidak valid." },
      { status: 400 },
    );
  }

  if (
    !file ||
    typeof file === "string" ||
    typeof file.arrayBuffer !== "function"
  ) {
    return NextResponse.json(
      { error: "Pilih file foto terlebih dahulu." },
      { status: 400 },
    );
  }
  if (!ALLOWED_TYPES.has(file.type.toLowerCase())) {
    return NextResponse.json(
      { error: "Format foto harus JPG, PNG, atau WebP." },
      { status: 400 },
    );
  }
  if (file.size < 1 || file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Ukuran foto maksimal 5 MB." },
      { status: 400 },
    );
  }

  const timestamp = Math.floor(Date.now() / 1000).toString();
  const folder = "kosgo/properties";
  const signature = createHash("sha1")
    .update(`folder=${folder}&timestamp=${timestamp}${apiSecret}`)
    .digest("hex");
  const uploadData = new FormData();
  uploadData.set(
    "file",
    new Blob([await file.arrayBuffer()], { type: file.type }),
    file.name,
  );
  uploadData.set("api_key", apiKey);
  uploadData.set("timestamp", timestamp);
  uploadData.set("folder", folder);
  uploadData.set("signature", signature);

  let result;
  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
      { method: "POST", body: uploadData },
    );
    result = await response.json();
    if (!response.ok) {
      console.error(
        "Cloudinary menolak unggahan foto:",
        result?.error?.message || response.status,
      );
      return NextResponse.json(
        { error: "Cloudinary gagal menyimpan foto. Silakan coba lagi." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Tidak dapat menghubungi Cloudinary:", error);
    return NextResponse.json(
      { error: "Layanan unggah foto tidak dapat dihubungi." },
      { status: 502 },
    );
  }

  if (
    typeof result.secure_url !== "string" ||
    typeof result.public_id !== "string" ||
    !result.public_id
  ) {
    console.error(
      "Respons unggah Cloudinary tidak memuat identitas foto yang valid.",
    );
    return NextResponse.json(
      { error: "Respons unggah foto tidak valid." },
      { status: 502 },
    );
  }

  return NextResponse.json({
    image: { url: result.secure_url, publicId: result.public_id },
  });
}
