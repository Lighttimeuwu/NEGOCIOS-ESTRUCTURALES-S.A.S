export type Vacante = {
  id: string;
  titulo: string;
  pais: "México" | "España";
  modalidad: "Presencial" | "Híbrido";
  descripcion: string;
  // Los campos en null no se muestran en el sitio. El salario de tiempo completo no puede ser menor al mínimo legal.
  salario: { texto: string; min: number; max: number } | null;
  horario: string | null;
  requisitos: string | null;
};

export const VACANTES: Vacante[] = [
  { id: "asesor-mx", titulo: "Asesor de cobranza, cartera México", pais: "México", modalidad: "Presencial",
    descripcion: "Acuerdas pagos con clientes en México y haces seguimiento a cada acuerdo.",
    salario: null, horario: null, requisitos: null },
  { id: "asesor-es", titulo: "Asesor de cobranza, cartera España", pais: "España", modalidad: "Híbrido",
    descripcion: "Acuerdas pagos con clientes en España y haces seguimiento a cada acuerdo.",
    salario: { texto: "$2.000.000 + bonos", min: 2000000, max: 2600000 }, horario: null, requisitos: null },
  { id: "preventiva", titulo: "Asesor de cobranza preventiva", pais: "México", modalidad: "Híbrido",
    descripcion: "Recuerdas a clientes en México sus fechas de pago antes del vencimiento y resuelves dudas.",
    salario: null, horario: null, requisitos: null },
];

// Agregue solo testimonios reales y autorizados. Con la lista vacía la sección no aparece.
export const TESTIMONIOS: { nombre: string; cargo: string; texto: string }[] = [];
