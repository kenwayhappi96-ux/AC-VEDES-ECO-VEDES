import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession, validateCsrfRequest } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase-server";

const MAX_BYTES = 2 * 1024 * 1024; // 2 Mo

function detectImageType(buf: Buffer): { mime: string; ext: string } | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { mime: "image/jpeg", ext: "jpg" };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return { mime: "image/png", ext: "png" };
  }
  // WebP: RIFF....WEBP
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return { mime: "image/webp", ext: "webp" };
  }
  return null;
}

export async function POST(req: Request) {
  const noStore = { "Cache-Control": "no-store" };
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401, headers: noStore });
  }
  if (!(await validateCsrfRequest(req))) {
    return NextResponse.json({ error: "Jeton CSRF invalide." }, { status: 403, headers: noStore });
  }

  const sb = getSupabaseAdmin();
  if (!sb) {
    return NextResponse.json(
      { error: "Stockage Supabase non configuré." },
      { status: 503, headers: noStore }
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400, headers: noStore });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Aucun fichier reçu." }, { status: 400, headers: noStore });
  }
  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "L'image doit peser moins de 2 Mo." },
      { status: 400, headers: noStore }
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const detected = detectImageType(buffer);
  if (!detected) {
    return NextResponse.json(
      { error: "Format non valide. Seuls les fichiers JPG, PNG et WebP sont acceptés." },
      { status: 400, headers: noStore }
    );
  }

  // Unique unpredictable filename (never trust user filename)
  // TODO(security): Integrate malware scanning API before public storage if untrusted third-party uploads are enabled in the future.
  const storagePath = `uploads/${Date.now()}-${crypto.randomUUID()}.${detected.ext}`;

  const { error: uploadErr } = await sb.storage
    .from("media")
    .upload(storagePath, buffer, {
      contentType: detected.mime,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadErr) {
    return NextResponse.json(
      { error: "Échec de l'envoi de l'image vers le stockage Supabase." },
      { status: 500, headers: noStore }
    );
  }

  const { data: publicData } = sb.storage.from("media").getPublicUrl(storagePath);
  return NextResponse.json(
    { url: publicData.publicUrl },
    { status: 201, headers: noStore }
  );
}
