# Negocios Estructurales S.A.S.

Sitio web de selección construido con Next.js, React, TypeScript y Tailwind CSS.

## Estructura

- `app/`: páginas, estilos globales y ruta de API.
- `components/home/`: secciones de la página principal.
- `components/layout/`: navegación y elementos globales.
- `components/forms/`: formulario de postulación.
- `components/motion/`: componentes de animación.
- `lib/`: datos, validaciones y acceso a la base de datos.
- `prisma/`: esquema de la base de datos.
- `public/`: recursos públicos.
- `documentacion/` y `requisitos/`: guías y documentos del proyecto.
- `test/`: referencia visual independiente; la aplicación no importa archivos de esta carpeta.

La sección de contacto carga un mapa de Google Maps al acercarse a ella. La dirección se configura en `lib/company.ts`.

## Requisitos

- Node.js 20 LTS (mínimo 18.18 para Next.js 15) y npm.
- PostgreSQL para guardar postulaciones.
- Una cuenta de Resend y un remitente verificado para enviar correos.
- Opcional: Cloudflare Turnstile para proteger el formulario.
- La hoja de vida se envía adjunta por Resend a Talento Humano; la base de datos solo guarda el nombre del archivo. No hay almacenamiento privado de PDF en la aplicación.

## Instalación y ejecución

```bash
npm install
Copy-Item .env.example .env
npm run db:push
npm run dev
```

Configura las variables de `.env` antes de usar el formulario. Se usa `.env` porque tanto Prisma CLI como Next.js pueden leerlo desde la raíz. La página estará disponible en `http://localhost:3000`.

Para una compilación de producción:

```bash
npm run build
npm start
```

`npm run db:generate` genera el cliente de Prisma; `npm run db:push` sincroniza el esquema con PostgreSQL.
