export const DIRECCION = "Carrera 7 # 32-29, Bogotá, Colombia";
export const TELEFONO: string | null = null; // Escribe aquí el número cuando exista

const q = encodeURIComponent(DIRECCION);
export const MAPA_ENLACE = `https://www.google.com/maps/search/?api=1&query=${q}`;
export const MAPA_EMBEBIDO = `https://www.google.com/maps?q=${q}&output=embed`;
