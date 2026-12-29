export const DIRECCION = "Carrera 7 # 32-29, Bogotá, Colombia";
export const TELEFONO: string | null = null;
export const CORREO: string | null = null;

const direccionCodificada = encodeURIComponent(DIRECCION);
export const MAPA_ENLACE = `https://www.google.com/maps/search/?api=1&query=${direccionCodificada}`;
export const MAPA_EMBEBIDO = `https://www.google.com/maps?q=${direccionCodificada}&output=embed`;
