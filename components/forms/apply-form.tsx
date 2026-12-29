"use client";
import { useRef, useState } from "react";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { applicationSchema } from "@/lib/validations";
import { VACANTES } from "@/lib/data";

function isFileList(value: unknown): value is FileList {
  return typeof value === "object" && value !== null &&
    "length" in value && typeof value.length === "number" &&
    "item" in value && typeof value.item === "function";
}

const schema = applicationSchema.extend({
  cv: z.custom<FileList>(
    (files) => isFileList(files) && files.length === 1 && files[0].size > 0 && files[0].size <= 5_000_000,
    "Selecciona un archivo PDF válido de hasta 5 MB.",
  ),
});
type Values = z.input<typeof schema>;
const input = "w-full rounded-lg border-[1.5px] border-slate-200 bg-white px-3 py-2.5 aria-[invalid=true]:border-red-700";

export function ApplyForm() {
  const [state, setState] = useState<"idle" | "ok" | "error" | "email-error" | "delivery-error">("idle");
  const [errorMessage, setErrorMessage] = useState("No pudimos enviar tu postulación. Revisa los datos e inténtalo de nuevo.");
  const formRef = useRef<HTMLFormElement>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({ resolver: zodResolver(schema) });
  const site = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const Field = ({ id, label, children, ...r }: { id: keyof Values; label: string; children?: React.ReactNode }) => (
    <div className="grid gap-1"><label htmlFor={id} className="text-sm font-semibold">{label}</label>{children}
      <p role="alert" className="min-h-4 text-sm text-red-700">{errors[id]?.message as string}</p></div>
  );

  return (
    <form ref={formRef} onSubmit={handleSubmit(async (values) => {
      const form = formRef.current;
      if (!form) {
        setErrorMessage("No se pudo preparar el formulario. Recarga la página e inténtalo de nuevo.");
        setState("error");
        return;
      }

      const formData = new FormData(form);
      formData.set("cv", values.cv[0], values.cv[0].name);
      try {
        const res = await fetch("/api/postular", { method: "POST", body: formData });
        if (res.status === 502) { setState("email-error"); reset(); }
        else if (res.ok) { setState("ok"); reset(); }
        else {
          const body: unknown = await res.json().catch(() => null);
          if (body && typeof body === "object" && "applicationSaved" in body && body.applicationSaved === true &&
            "cvDelivered" in body && body.cvDelivered === false) {
            setState("delivery-error");
            reset();
            return;
          }
          const message = body && typeof body === "object" && "error" in body && typeof body.error === "string"
            ? body.error
            : `No pudimos enviar tu postulación (error ${res.status}).`;
          setErrorMessage(message);
          setState("error");
        }
      } catch {
        setErrorMessage("No pudimos conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.");
        setState("error");
      }
    })} noValidate className="grid gap-2 rounded-2xl bg-paper p-6 md:p-8">
      <Field id="nombre" label="Nombre completo"><input id="nombre" className={input} autoComplete="name" aria-invalid={!!errors.nombre} {...register("nombre")} /></Field>
      <Field id="email" label="Correo electrónico"><input id="email" type="email" className={input} autoComplete="email" aria-invalid={!!errors.email} {...register("email")} /></Field>
      <Field id="tel" label="Celular"><input id="tel" type="tel" className={input} autoComplete="tel" aria-invalid={!!errors.tel} {...register("tel")} /></Field>
      <Field id="vacante" label="Vacante de interés"><select id="vacante" className={input} aria-invalid={!!errors.vacante} {...register("vacante")}><option value="">Selecciona una</option>{VACANTES.map((v) => <option key={v.id} value={v.id}>{v.titulo}</option>)}</select></Field>
      <Field id="cv" label="Hoja de vida (PDF, máx. 5 MB)"><input id="cv" type="file" accept=".pdf" className={input} aria-invalid={!!errors.cv} {...register("cv")} /></Field>
      <div className="grid gap-1"><label className="flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1 size-5" {...register("consent")} />Autorizo a Negocios Estructurales S.A.S. a tratar mis datos personales para este proceso de selección, conforme a la Ley 1581 de 2012.</label>
        <p role="alert" className="min-h-4 text-sm text-red-700">{errors.consent?.message as string}</p></div>
      {site && (<><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" /><div className="cf-turnstile" data-sitekey={site} /></>)}
      <button disabled={isSubmitting} className="btn justify-self-start disabled:opacity-60">{isSubmitting ? "Enviando…" : "Enviar postulación"}</button>
      {state === "ok" && <p role="status" className="rounded-lg bg-green-100 p-3 text-green-900">¡Gracias! Recibimos tu postulación. Revisa tu correo.</p>}
      {state === "email-error" && <p role="alert" className="rounded-lg bg-amber-100 p-3 text-amber-900">Tu postulación quedó registrada, pero no pudimos enviar el correo de confirmación. Si necesitas confirmar la recepción, comunícate con nuestro equipo de selección.</p>}
      {state === "delivery-error" && <p role="alert" className="rounded-lg bg-amber-100 p-3 text-amber-900">Tu postulación quedó registrada, pero no pudimos entregar tu hoja de vida. Comunícate con el equipo de selección.</p>}
      {state === "error" && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">{errorMessage}</p>}
    </form>
  );
}
