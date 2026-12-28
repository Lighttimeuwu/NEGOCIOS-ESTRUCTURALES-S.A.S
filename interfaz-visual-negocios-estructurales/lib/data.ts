export type Vacante = { id: string; titulo: string; pais: "México" | "España"; modalidad: "Presencial" | "Híbrido"; salario: string; min: number; max: number };
export const VACANTES: Vacante[] = [
  { id: "asesor-mx", titulo: "Asesor de cobranza, cartera México", pais: "México", modalidad: "Presencial", salario: "$1.800.000 + bonos", min: 1800000, max: 2400000 },
  { id: "asesor-es", titulo: "Asesor de cobranza, cartera España", pais: "España", modalidad: "Híbrido", salario: "$2.000.000 + bonos", min: 2000000, max: 2600000 },
  { id: "preventiva", titulo: "Asesor de cobranza preventiva", pais: "México", modalidad: "Híbrido", salario: "$1.700.000 + bonos", min: 1700000, max: 2200000 },
];
export const TESTIMONIOS = [
  { nombre: "Nombre Apellido", cargo: "Asesora, cartera México", texto: "Texto de relleno: la capacitación me dio seguridad desde la primera llamada y mi líder siempre estuvo cerca." },
  { nombre: "Nombre Apellido", cargo: "Asesor, cartera España", texto: "Texto de relleno: entré sin experiencia y hoy coordino a un grupo. Los ascensos sí se cumplen." },
  { nombre: "Nombre Apellido", cargo: "Asesor de cobranza preventiva", texto: "Texto de relleno: horarios claros, metas realistas y un equipo que se apoya." },
];
