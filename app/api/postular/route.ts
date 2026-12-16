import { NextResponse } from "next/server";
import { Resend } from "resend";
import { applicationSchema } from "@/lib/validations";

export async function POST(req: Request) {
  const fd = await req.formData();
  const parsed = applicationSchema.safeParse(Object.fromEntries([...fd].filter(([, v]) => typeof v === "string")));
  const cv = fd.get("cv");
  if (!parsed.success || !(cv instanceof File) || cv.type !== "application/pdf" || cv.size > 5_000_000)
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });

  if (process.env.TURNSTILE_SECRET_KEY) {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: String(fd.get("cf-turnstile-response") ?? "") }),
    });
    if (!(await r.json()).success) return NextResponse.json({ error: "Verificación fallida." }, { status: 403 });
  }

  const d = parsed.data;
  if (!process.env.DATABASE_URL)
    return NextResponse.json({ error: "La base de datos no está configurada." }, { status: 503 });

  // TODO: subir `cv` a Cloudflare R2 / S3 y guardar su URL en lugar del nombre.
  const { db } = await import("@/lib/db");
  await db.application.create({ data: { nombre: d.nombre, email: d.email, tel: d.tel, vacante: d.vacante, cvName: cv.name } });
  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const from = process.env.MAIL_FROM!;
    await Promise.all([
      resend.emails.send({ from, to: process.env.HR_EMAIL!, subject: `Nueva postulación: ${d.nombre}`, text: `${d.nombre}\n${d.email}\n${d.tel}\nVacante: ${d.vacante}` }),
      resend.emails.send({ from, to: d.email, subject: "Recibimos tu postulación", text: `Hola ${d.nombre}, recibimos tu postulación. Te contactaremos pronto.` }),
    ]);
  }
  return NextResponse.json({ ok: true });
}
