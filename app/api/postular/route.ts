import { NextResponse } from "next/server";
import { Resend } from "resend";
import { VACANTES } from "@/lib/data";
import { applicationSchema } from "@/lib/validations";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });

export async function POST(req: Request) {
  const fd = await req.formData();
  const parsed = applicationSchema.safeParse(Object.fromEntries([...fd].filter(([, v]) => typeof v === "string")));
  const cv = fd.get("cv");
  if (!parsed.success)
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Revisa los datos ingresados." }, { status: 400 });
  if (!cv || typeof cv === "string" || cv.size === 0)
    return NextResponse.json({ error: "Adjunta tu hoja de vida en PDF." }, { status: 400 });
  if (cv.size > 5_000_000)
    return NextResponse.json({ error: "El PDF supera el límite de 5 MB." }, { status: 400 });
  if (!(await cv.slice(0, 1024).text()).includes("%PDF-"))
    return NextResponse.json({ error: "El archivo adjunto no parece ser un PDF válido." }, { status: 400 });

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
  if (!process.env.RESEND_API_KEY || !process.env.MAIL_FROM || !process.env.HR_EMAIL)
    return NextResponse.json({ error: "El envío de correos no está configurado." }, { status: 503 });

  // TODO: subir `cv` a Cloudflare R2 / S3 y guardar su URL en lugar del nombre.
  const { db } = await import("@/lib/db");
  await db.application.create({ data: { nombre: d.nombre, email: d.email, tel: d.tel, vacante: d.vacante, cvName: cv.name } });
  const resend = new Resend(process.env.RESEND_API_KEY);
  const from = process.env.MAIL_FROM;
  const hrEmail = process.env.HR_EMAIL;
  const vacante = VACANTES.find((item) => item.id === d.vacante)?.titulo ?? d.vacante;
  const safeName = escapeHtml(d.nombre);
  const safeVacante = escapeHtml(vacante);
  const [hrResult] = await Promise.allSettled([
    resend.emails.send({
      from,
      to: hrEmail,
      subject: `Nueva postulación: ${d.nombre}`,
      text: `${d.nombre}\n${d.email}\n${d.tel}\nVacante: ${vacante}`,
      attachments: [{ filename: cv.name, content: Buffer.from(await cv.arrayBuffer()) }],
    }),
  ]);
  if (hrResult.status === "rejected" || hrResult.value.error) {
    console.error("No se pudo enviar la postulación a talento humano.");
    return NextResponse.json(
      { error: "La postulación quedó registrada, pero no se pudo entregar tu hoja de vida. Comunícate con el equipo de selección.", applicationSaved: true, cvDelivered: false },
      { status: 503 },
    );
  }

  const [confirmationResult] = await Promise.allSettled([
    resend.emails.send({
      from,
      to: d.email,
      subject: "Confirmación de recepción de tu postulación | Negocios Estructurales S.A.S.",
      text: `Hola ${d.nombre},\n\nConfirmamos que recibimos tu postulación para la vacante "${vacante}". Nuestro equipo revisará tu información y se pondrá en contacto contigo si tu perfil se ajusta al proceso.\n\nGracias por tu interés en Negocios Estructurales S.A.S.\nEquipo de Selección`,
      html: `<div style="margin:0;background:#f3f5f7;padding:32px 16px;font-family:Arial,sans-serif;color:#172033"><div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden"><div style="background:#17324d;padding:24px 32px;color:#fff"><strong style="font-size:18px">NEGOCIOS ESTRUCTURALES S.A.S.</strong></div><div style="padding:32px"><p>Hola ${safeName},</p><p>Confirmamos que recibimos tu postulación para la vacante <strong>${safeVacante}</strong>.</p><p>Nuestro equipo revisará tu información y se pondrá en contacto contigo si tu perfil se ajusta al proceso.</p><p>Gracias por tu interés en formar parte de nuestro equipo.</p><p style="margin-top:32px">Atentamente,<br><strong>Equipo de Selección</strong><br>Negocios Estructurales S.A.S.</p></div></div></div>`,
    }),
  ]);
  const confirmationFailed = confirmationResult.status === "rejected" || Boolean(confirmationResult.value.error);

  if (confirmationFailed) {
    console.error("No se pudo enviar el correo de confirmación al postulante.");
    return NextResponse.json(
      { error: "La postulación quedó registrada, pero no se pudo enviar el correo de confirmación.", applicationSaved: true },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
