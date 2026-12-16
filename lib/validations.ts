import { z } from "zod";
export const applicationSchema = z.object({
  nombre: z.string().trim().refine((v) => v.split(/\s+/).length >= 2, "Escribe tu nombre y apellido."),
  email: z.string().email("Ingresa un correo válido."),
  tel: z.string().regex(/^[\d\s+()-]{7,15}$/, "Ingresa un celular válido."),
  vacante: z.string().min(1, "Selecciona una vacante."),
  consent: z.preprocess((v) => v === true || v === "true" || v === "on", z.literal(true, { errorMap: () => ({ message: "Debes autorizar el tratamiento de datos." }) })),
});
export type ApplicationInput = z.infer<typeof applicationSchema>;
