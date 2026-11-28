# The Gem Store

E-commerce (SPA) de gemas y artículos digitales con dos roles: **customer** y **admin**.

> Estado actual: **esqueleto**. No hay funcionalidades implementadas todavía.

## Descripción

<!-- TODO: describir el producto, público objetivo y alcance del MVP. -->

## Decisiones arquitectónicas

<!-- TODO: documentar decisiones (por qué features, por qué Vite/React, manejo de estado, etc.). -->

- **Arquitectura por features**: cada dominio (`auth`, `products`, `cart`, `orders`, `admin`) vive en `src/features/` con sus propios `components/`, `hooks/`, `services/` y `context/` cuando aplica.
- **Código compartido** en `src/shared/` (componentes, hooks y utilidades reutilizables).
- **Tipos de dominio** centralizados en `src/types/domain.ts`.
- **Rutas** centralizadas en `src/routes/AppRoutes.tsx`.
- **Backend serverless** con Vercel Functions en `api/` (credenciales de AWS solo en el servidor).

## Instalación

```bash
npm install
npm run dev
```

Scripts disponibles:

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Type-check + build de producción |
| `npm run test` | Tests con Vitest |
| `npm run lint` | Lint con ESLint |

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores (nunca commitees `.env`).

<!-- TODO: explicar cada variable y dónde obtenerla. -->

## URL de producción

<!-- TODO: agregar la URL cuando se despliegue en Vercel. -->

## Flujo de upload con presigned URLs

<!-- TODO: documentar el flujo: admin solicita URL firmada -> sube a S3 -> guarda la key en el producto. -->

1. El admin pide una URL firmada a `POST /api/presign-upload`.
2. La Vercel Function valida sesión/rol y firma la URL con AWS SDK.
3. El cliente sube el archivo directamente a S3.
4. Se guarda la key/URL del objeto en el producto.

## Bitácora de uso de IA

| Fecha | Prompt / pregunta | Qué aprendí | Decisión tomada |
| --- | --- | --- | --- |
| | | | |
| | | | |
