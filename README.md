# THE GEM Store

Tienda web (SPA) de cosméticos de **THE GEM** con dos roles: **customer** y **admin**. Es un prototipo académico del Proyecto Integrador (Soy Henry) con **datos mock**: el pago es realista pero **simulado**, no se cobra nada y no se venden monedas del juego.

> Estado: interfaz completa (cliente + admin) funcionando con la capa mock. Falta conectar Firebase Auth, Firestore, S3 y una pasarela de pago real.

## Contexto: THE GEM

THE GEM es un videojuego de **Color Fly Studio** desarrollado en **Godot 4.7**. Su gameplay se basa en física radial y el jugador desbloquea cosméticos: **banners, marcos, trails, skins y emotes**, además de cofres, potenciadores, temporadas (**Leyendas**, **Raíces**, **Oceánica**), misiones, regalo diario y llaves Elite.

En el juego existen monedas, rubíes/gemas y llaves Elite. **Esta tienda web no vende ninguna de esas monedas**: es un prototipo académico (Soy Henry) de la tienda de cosméticos con dinero real simulado. Por eso:

- Vende **el arte real disponible del juego**: banners (normales, VIP y Temporada Leyendas) y pases (Ruby Pass free/VIP). No hay arte de trails, cofres, marcos, skins ni emotes en el repositorio del juego, así que no se inventan.
- Los **cristales son puntos de fidelidad** creados para este prototipo: se ganan comprando (10 por cada 1.00) y **no se compran ni se gastan**.
- El **pago es simulado**: no se cobra nada.
- No hay precios en monedas/gemas del juego ni `priceGems` en los tipos. El total se maneja en una única moneda real simulada.

## Stack

- **React 18** + **TypeScript 5.9** estricto (cero `any`, sin `@ts-ignore`).
- **Vite 8** + **Vitest 5** + **Testing Library**.
- **Tailwind CSS 3.4** con tokens propios.
- **React Router 7**.
- Sin librerías de estado externas: `useReducer` + Context.

## Cómo ejecutar

```bash
npm install
npm run dev
```

En Windows/PowerShell usa `npm.cmd run …` si `npm` está bloqueado por la política de scripts.

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Type-check (`tsc -b`) + build de producción |
| `npm run test` | Tests con Vitest (deterministas, sin red) |
| `npm run lint` | ESLint (Flat config) |

La tienda abre directo en `/`. No hay pantalla de bienvenida ni estados demo: cada pantalla muestra su estado real (cargando, vacío o error).

## Credenciales demo (temporales)

| Rol | Email | Contraseña |
| --- | --- | --- |
| Customer | `jugador@thegem.demo` | `gem123` |
| Admin | `admin@thegem.demo` | `admin123` |

> **TODO:** estas cuentas se eliminan al integrar Firebase Auth. El registro público crea siempre usuarios `customer`.

## Rutas

```
/                       Tienda (portada, carruseles, filtros y búsqueda)
/product/:id            Detalle de producto
/cart                   Carrito (en móvil; en escritorio también hay drawer)
/premium                Colección Premium (VIP y exclusivos)
/elite                  Club Elite: niveles según cristales
/checkout               Checkout (requiere sesión)
/orders                 Historial de órdenes (requiere sesión)
/orders/:id             Detalle de orden (requiere sesión)
/profile                Perfil y regalo diario (requiere sesión)
/login                  Inicio de sesión
/register               Registro de cliente
/admin                  Dashboard admin
/admin/products         CRUD de productos
/admin/storefront       Editor de portada
/admin/orders           Órdenes con filtro y cambio de estado
/admin/orders/:id       Detalle de orden admin
*                       404
```

Guardias separadas:

- `ProtectedRoute`: `loading` (spinner, sin redirigir) → sin sesión → `/login`; con sesión renderiza.
- `AdminRoute`: `loading` → sin sesión → `/login`; rol distinto de `admin` → `/`; admin renderiza.

Al pedir una ruta protegida sin sesión se guarda el destino y se vuelve a él tras el login.

## Funcionalidades

### Cliente

- Portada configurable desde el panel: título de temporada, producto destacado, secciones/carruseles y promociones.
- Catálogo **paginado por cursor** en lotes de 12 con “Cargar más”, spinner y fin de lista. Filtros y búsqueda se resuelven en el servicio (mapeable a Firestore `limit()`/`startAfter()`).
- Filtro por categoría sin recarga, búsqueda con debounce de 300 ms sincronizada con `?q=`, rareza, orden por precio/descuento, skeletons, estado vacío y error con **Reintentar**.
- **Premium** (`/premium`): apartado con los banners VIP y las ediciones exclusivas, también paginado.
- Detalle de producto, carrito con cantidades (bajar de 1 elimina), checkout validado y orden `pending`.
- Checkout: nombre y email, tarjeta ficticia con **Luhn**, vencimiento `MM/AA`, CVC, errores por campo, botón deshabilitado y confirmación con número de orden.
- Al confirmar: se crea la orden, se limpia el carrito y se suman cristales (10 por cada 1.00, redondeo hacia abajo).
- Historial y detalle de órdenes con estados reales.
- Login/registro con validación y botón visual “Continuar con Google” (sin OAuth real).
- Extras: **Club Elite**, **regalo diario** (25 cristales, 1/día), **oferta relámpago** con cuenta regresiva y **combos** con precio de pack.

### Admin

- Dashboard: ventas, órdenes por estado, cristales otorgados, más vendidos y últimas órdenes.
- CRUD de productos paginado: búsqueda, filtros, formulario validado, imagen con preview, ocultar/mostrar y reordenar sobre el catálogo completo.
- Editor de portada: secciones CRUD/reordenables, productos por sección, `visibleCount`, destacado y toggle de promos. Botón de descartar cambios y aviso de cambios sin guardar.
- Órdenes: filtro por estado, detalle y cambio de estado con toast.

## Cristales y Elite

- `calcCrystals(total)` = `floor(total × 10)`; el resultado se guarda en `Order.crystalsEarned` y se suma a `UserProfile.crystals`.
- Los cristales no se compran ni se gastan: solo acumulan nivel.
- Niveles Elite: Bronce (0), Plata (150), Oro (400), Diamante (900), Leyenda (1800).
- El saldo se muestra en el header y en el perfil; `/elite` muestra progreso y beneficios.

## Moneda

`src/shared/utils/currency.ts` define **una sola** constante:

```ts
export const CURRENCY = 'USD' as const
```

Cámbiala a `'COP'` (o `'MXN'`, `'EUR'`) para que `formatPrice` use el locale correspondiente con `Intl.NumberFormat`. No hay precios en gemas del juego.

## Catálogo, arte y precios demo

El catálogo son **59 productos reales** (57 banners + 2 Ruby Pass) tomados del proyecto Godot de THE GEM. El inventario completo está en [`docs/ASSETS_INVENTORY.md`](docs/ASSETS_INVENTORY.md).

- **Fuente de solo lectura:** `C:\Users\PCSAMA\Documents\PROYECTOS\Proyectos grandes\THE-GEM-Godot\`. No se modificó ningún archivo del juego ni se copiaron audio, fuentes o scripts.
- **Categorías web:** `banner` y `pass`, definidas en `src/features/products/categories.ts`. No hay arte de skins, trails, cofres, marcos, emotes ni potenciadores, así que quedan fuera.
- **Rarezas:** se usan `BASICO`, `ESPECIAL`, `EPICA`, `DEMON`, `VIP`, `LEGENDARIO` y `EXCLUSIVO`. El catálogo original del juego no tiene las dos últimas: se asignaron a Temporada Leyendas y al Ruby Pass VIP como supuesto comercial documentado.
- **Precios demo (USD simulados)** en `src/mocks/seed/pricing.ts`, no moneda del juego:

  | Rareza | Precio base |
  | --- | ---: |
  | BASICO | 1.99 |
  | ESPECIAL | 2.99 |
  | EPICA | 4.99 |
  | DEMON | 5.99 |
  | VIP | 6.99 |
  | LEGENDARIO | 8.99 |
  | EXCLUSIVO | 12.99 |

  Los pases multiplican el precio base por 1.3. Solo 5 productos tienen descuento demo. El stock es 999 por defecto y 50 en exclusivos.
- **Imágenes:** se convierten a WebP con `sharp` (solo `devDependency`) en dos anchos: `<id>.webp` (1280 px) y `<id>-card.webp` (640 px, expuesto como `thumbnailUrl`). Ruta: `public/images/products/<categoria>/`. El total se mantiene bajo 15 MB.

### Regenerar las imágenes

```bash
npm install
node scripts/import-assets.mjs
```

El script usa por defecto la ruta del proyecto Godot indicada arriba. Para otra máquina:

```bash
THE_GEM_ROOT="D:/ruta/al/juego" node scripts/import-assets.mjs
```

No se importan los GIF gigantes (suman ~72 MB): se usa su PNG estático equivalente. El manifiesto exacto de origen por producto está en `scripts/import-assets.mjs`.

## Arquitectura

```
src/
  features/        # auth, cart, products, orders, admin, elite, rewards, promos, combos
  shared/          # UI kit, hooks y utilidades reutilizables
  layouts/         # shells de cliente y admin
  pages/           # pantallas conectadas a hooks/servicios
  routes/          # AppRoutes + guardias + redirect
  mocks/           # implementaciones mock (localStorage)
  services/        # punto único mock → real
  types/           # domain.ts (fuente de verdad)
  test/            # tests y helpers
```

Decisiones relevantes:

- **Dos shells**: `<1024px` móvil y `>=1024px` escritorio. `useMediaQuery` decide cuál renderizar (solo uno). El diseño es mobile-first.
- **Contexts**: `AuthContext` (`{ status, user, role }` con `useReducer` y restauración de sesión) y `CartContext` (reducer puro `ADD_ITEM`, `REMOVE_ITEM`, `UPDATE_QTY`, `CLEAR_CART`; total derivado, sin mutaciones).
- **Servicios por feature**: componentes y hooks nunca importan `src/mocks`; solo `src/services/index.ts`. Al integrar backend se cambian las implementaciones allí.
- **Mock**: latencia simulada de 300–800 ms (`setMockLatency(0)` en tests), persistencia en `localStorage` con `try/catch` y semilla versionada (`thegem.seed-version`).
- **UI kit** tipado en `shared/components`: `Button`/`LinkButton`, `Input`/`Select`/`Textarea`, `Modal`/`Sheet`, `ConfirmDialog`, `RarityBadge`, `StatusBadge`, `ProductCard`, `PriceTag`, `QuantityStepper`, `Skeleton`, `Spinner`, `EmptyState`, `ErrorMessage`, `Toast`. Toques mínimos de 44 px y foco visible.
- **Tokens** en `tailwind.config.js`; fuentes (Rajdhani, Orbitron, Cinzel) por `<link>` en `index.html`.

### Reiniciar los datos mock

La semilla se reinstala sola si falta o cambia de versión. Para forzarla desde la consola del navegador:

```js
localStorage.removeItem('thegem.seed-version')
location.reload()
```

También existe `resetMockDb()` en `src/mocks/db.ts` para tests.

## Diseño

Los diseños de referencia están en `docs/design-previews/` (solo lectura, no se modificaron):

- [`docs/design-previews/the-gem-shop_PC.html`](docs/design-previews/the-gem-shop_PC.html) — escritorio.
- [`docs/design-previews/the-gem-shop_CELULAR.html`](docs/design-previews/the-gem-shop_CELULAR.html) — móvil.

El arte del catálogo se convirtió desde el proyecto Godot a WebP en `public/images/products/`; el ícono de la app se conserva en `public/images/icon.png`.

Suposiciones documentadas:

- El nombre del estudio (**Color Fly Studio**) proviene del brief del proyecto; los documentos del juego consultados no lo mencionan.
- Se eliminaron los 2 packs de **gemas del juego** del diseño original: la tienda no vende moneda del juego.
- Los cristales son solo fidelidad; no hay `priceGems` ni “precio pendiente”.
- Los combos se agregan al carrito como **un único ítem** con el precio cerrado del pack, para que el total coincida con la tarjeta.

## Backend pendiente (TODOs)

- **Firebase Auth**: reemplazar credenciales demo y `mockAuthService`; el registro debe crear `customer`.
- **Firestore**: usuarios, productos, órdenes, portada y regalos diarios (hoy en `localStorage`).
- **S3**: `uploadProductImage` devuelve una data URL local (máx. 2 MB) y tiene un `TODO` para subir con presigned URL.
- **Pagos**: hoy el checkout valida una tarjeta ficticia y crea la orden directamente. No hay cobro real.

### Flujo de upload previsto (presigned URLs)

1. El admin pide una URL firmada a `POST /api/presign-upload`.
2. La Vercel Function valida sesión/rol y firma la URL con AWS SDK.
3. El cliente sube el archivo directamente a S3.
4. Se guarda la key/URL del objeto en el producto.

## Tests

```bash
npm run test
```

**15 archivos / 87 tests** deterministas (latencia mock en 0, sin llamadas reales):

- Reducer del carrito y hooks `useCart` / `useAuth`.
- Guardias `ProtectedRoute` y `AdminRoute`.
- `calcCrystals`, `formatPrice`, validadores (email, registro, Luhn, vencimiento, CVC).
- Integración de compra completa del cliente (login → carrito → checkout → orden pendiente → cristales → carrito vacío).
- Integración admin (cambio de estado de una orden).
- Niveles Elite, regalo diario, combos y cuenta regresiva.
- Integridad del catálogo (ids, categorías, rarezas, imágenes, precios, stock y descuentos), paginación por cursor, filtros/búsqueda/orden y precio con descuento.
- Smoke test de la app.

## Variables de entorno

Copia `.env.example` a `.env.local` y completa los valores. **Nunca commitees `.env` ni `.env.local`.**

- `VITE_FIREBASE_*`: configuración pública de Firebase (aún no usada por la capa mock).
- `AWS_*` y `S3_BUCKET_NAME`: solo para Vercel Functions; nunca llevan prefijo `VITE_`.

## Bitácora de uso de IA

| Fecha | Prompt / pregunta | Qué aprendí | Decisión tomada |
| --- | --- | --- | --- |
| | | | |
