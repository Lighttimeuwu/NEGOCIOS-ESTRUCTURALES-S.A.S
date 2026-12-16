# Negocios Estructurales S.A.S.

Sitio web de selección construido con Next.js, React, TypeScript y Tailwind CSS. La aplicación Next.js vive en la raíz del repositorio; las carpetas `static/` y `templates/` conservan la versión HTML anterior.

## Requisitos

- Node.js 20 LTS (mínimo 18.18 para Next.js 15) y npm.
- PostgreSQL para guardar postulaciones.
- Una cuenta de Resend y un remitente verificado para enviar correos.
- Opcional: Cloudflare Turnstile para proteger el formulario.
- Pendiente para producción: almacenamiento privado de los archivos PDF. Actualmente el endpoint valida el PDF y guarda su nombre, pero no conserva el archivo.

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
