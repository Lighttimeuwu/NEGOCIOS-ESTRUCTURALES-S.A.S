"use client";
import { useState } from "react";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { applicationSchema } from "@/lib/validations";
import { VACANTES } from "@/lib/data";

const schema = applicationSchema.extend({
  cv: z.custom<FileList>((f) => f instanceof FileList && f.length === 1 && f[0].type === "application/pdf" && f[0].size <= 5_000_000, "Adjunta tu hoja de vida en PDF (máx. 5 MB)."),
});
type Values = z.input<typeof schema>;
const input = "w-full rounded-lg border-[1.5px] border-slate-200 bg-white px-3 py-2.5 aria-[invalid=true]:border-red-700";

export function ApplyForm() {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });
  const site = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const Field = ({ id, label, children, ...r }: { id: keyof Values; label: string; children?: React.ReactNode }) => (
    <div className="grid gap-1"><label htmlFor={id} className="text-sm font-semibold">{label}</label>{children}
      <p role="alert" className="min-h-4 text-sm text-red-700">{errors[id]?.message as string}</p></div>
  );

  return (
    <form onSubmit={handleSubmit(async (_, e) => {
      const res = await fetch("/api/postular", { method: "POST", body: new FormData(e!.target as HTMLFormElement) });
      if (res.ok) { setState("ok"); reset(); } else setState("error");
    })} noValidate className="grid gap-2 rounded-2xl bg-paper p-6 md:p-8">
      <Field id="nombre" label="Nombre completo"><input id="nombre" className={input} autoComplete="name" aria-invalid={!!errors.nombre} {...register("nombre")} /></Field>
      <Field id="email" label="Correo electrónico"><input id="email" type="email" className={input} autoComplete="email" aria-invalid={!!errors.email} {...register("email")} /></Field>
      <Field id="tel" label="Celular"><input id="tel" type="tel" className={input} autoComplete="tel" aria-invalid={!!errors.tel} {...register("tel")} /></Field>
      <Field id="vacante" label="Vacante de interés"><select id="vacante" className={input} aria-invalid={!!errors.vacante} {...register("vacante")}><option value="">Selecciona una</option>{VACANTES.map((v) => <option key={v.id} value={v.id}>{v.titulo}</option>)}</select></Field>
      <Field id="cv" label="Hoja de vida (PDF, máx. 5 MB)"><input id="cv" type="file" accept=".pdf" className={input} aria-invalid={!!errors.cv} {...register("cv")} /></Field>
      <div className="grid gap-1"><label className="flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1 size-5" {...register("consent")} />Autorizo el tratamiento de mis datos personales para el proceso de selección, conforme a la política de privacidad.</label>
        <p role="alert" className="min-h-4 text-sm text-red-700">{errors.consent?.message as string}</p></div>
      {site && (<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" /><div className="cf-turnstile" data-sitekey={site} /></>)}
      <button disabled={isSubmitting} className="btn justify-self-start disabled:opacity-60">{isSubmitting ? "Enviando…" : "Enviar postulación"}</button>
      {state === "ok" && <p role="status" className="rounded-lg bg-green-100 p-3 text-green-900">Recibimos tu postulación. Revisa tu correo en las próximas horas.</p>}
      {state === "error" && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">No pudimos enviar tu postulación. Revisa los datos e inténtalo de nuevo.</p>}
    </form>
  );
}
