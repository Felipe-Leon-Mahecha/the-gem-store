# Inventario de arte — THE GEM (fuente: proyecto Godot)

> **Fuente de solo lectura:** `C:\Users\PCSAMA\Documents\PROYECTOS\Proyectos grandes\THE-GEM-Godot\`
> Fecha del inventario: 2026-12-05. No se modificó ningún archivo del juego.
> Este documento decide qué arte real se puede vender en la tienda web y qué tipos deben quedar fuera hasta que exista su arte.

## 1. Resumen ejecutivo

- **Sí hay arte utilizable para:** banners (normal, VIP y Temporada Leyendas) y los dos **Ruby Pass** de Leyendas (free y VIP).
- **No hay arte utilizable para:** skins, trails, cofres, marcos, emotes, potenciadores ni íconos de producto dedicados. Las rutas que mencionan los docs (`assets/ui/store/...`, `Skins/`, `Marcos/`, `Trails/`) **no existen en este repo**.
- El catálogo real (`banners.catalog.js`) tiene **77 entradas**, pero solo **66** se pueden resolver con un archivo existente (algunas usan `.jpg` en vez de `.png` o un PNG estático en vez del GIF).
- Los **8 GIF** suman **71.72 MB** y son el 71 % del peso de `assets/`. **No se importan**: se usa su PNG estático equivalente.
- Presupuesto de la tienda: `public/images` ≤ 15 MB. El arte seleccionado se convierte a WebP en `public/images/products/<categoria>/<id>.webp`.

## 2. Totales por formato (solo `assets/`)

| Formato | Archivos | Peso |
| --- | ---: | ---: |
| PNG | 61 | 25.31 MB |
| JPG | 71 | 3.50 MB |
| GIF | 8 | 71.72 MB |
| **Total** | **140** | **100.53 MB** |

> Los 140 archivos son imágenes dentro de `assets/`. Si se cuentan los 4 PNG/SVG de la raíz, el ícono de Android y `.godot/trail_preview.png`, el repo suma 146 imágenes.

## 3. Inventario por tipo

### 3.1 Banners — **sí hay arte**

Carpeta base: `assets/Imagenes/Banners/`.

| Carpeta | Archivos | Formatos | Peso | Catálogo de nombre/rareza |
| --- | ---: | --- | ---: | --- |
| `tienda_normal/` (nivel superior) | 46 | 30 PNG, 10 JPG, 6 GIF | 78.73 MB | Sí (`banners.catalog.js`) |
| `tienda_normal/ARREGLAR/` | 52 | 51 JPG, 1 PNG | 2.64 MB | **No** (material suelto, muchas fotos de stock ajenas al juego) |
| `tienda_vip/` | 19 | 10 JPG, 7 PNG, 2 GIF | 8.01 MB | Sí (parcial; varias entradas del catálogo apuntan a archivos que no existen) |
| `banners_temporada/` | 7 | 7 PNG | 4.93 MB | Sí (5 banners de Leyendas + 2 Ruby Pass) |
| `banners_nuevos/` | 5 | 5 PNG | 1.93 MB | Sí (`nuevo_placeholder_01..05`) |
| `banners_nuevos/PROXIMOS/` | 7 | 7 PNG | 2.01 MB | **No** (arte futuro sin nombre/rareza en el catálogo) |
| **Total banners** | **136** | 61 PNG, 61 JPG, 8 GIF | **98.25 MB** | — |

Dimensiones típicas:

- Mayoría de banners: **736×414** o **1024×576** (16:9, ratio 1.78).
- Varios: 626×313 / 626×360 / 735×419 (16:9 aproximado).
- Temporada Leyendas: 1023×454 a 1024×682 (ratio 1.5–2.25).
- Excepciones cuadradas: `Plush_Pro!!` (150×150, PNG/GIF).
- `Dark_Ondas_PrAz` (500×281) y `Speed_Color_*_Animado` (320×240 / 376×212).

### 3.2 Pases — **sí hay arte (banner-style)**

| Archivo | Tamaño | Uso |
| --- | --- | --- |
| `banners_temporada/banner_rubypass_free_leyendas.png` | 1024×681 · 849 KB | Ruby Pass free de Leyendas |
| `banners_temporada/banner_rubypass_vip_leyendas.png` | 1023×574 · 610 KB | Ruby Pass VIP de Leyendas |

No tienen entrada propia en `banners.catalog.js`; se documentan como pases porque el arte y el nombre del archivo lo indican y los docs del juego describen el Ruby Pass con carril free y premium.

### 3.3 Skins — **sin arte**

- No existe `assets/ui/store/` ni carpetas `Skins/`.
- `LISTA_ARTE_FALTANTE.md` confirma que faltan vistas laterales de skins VIP y que el juego usa placeholders.
- `HANDOFF_THE_GEM_MASTER.md` menciona `skin_registry.gd`, pero **ese script no está en este repo**.
- **Decisión:** no se inventan skins ni se usan banners como si fueran skins.

### 3.4 Trails — **sin arte**

- `scripts/trails/rescatados-de-usb/` solo contiene 6 scripts `.gd`; no hay PNG/JPG de trails.
- `.godot/trail_preview.png` (1280 px, 20.5 KB) es una previsualización generada por el motor, no arte de tienda.
- **Decisión:** no se crean productos de trail.

### 3.5 Cofres — **sin arte**

- `HANDOFF_THE_GEM_MASTER.md` menciona 6 cofres y `chest_system.gd`, pero no hay script ni imágenes en este repo.
- **Decisión:** no se crean productos de cofre.

### 3.6 Marcos — **sin arte**

- `frame_registry.gd` se menciona en los docs, pero no existe en el repo ni hay carpeta `Marcos/`.
- **Decisión:** no se crean productos de marco.

### 3.7 Powerups / potenciadores — **sin arte**

- Se mencionan 22 potenciadores en `HANDOFF_THE_GEM_MASTER.md`, sin imágenes ni script en este repo.
- **Decisión:** fuera del catálogo.

### 3.8 Íconos — **solo íconos de aplicación, no de producto**

| Archivo | Uso | ¿Sirve como producto? |
| --- | --- | --- |
| `assets/icon.png` (1024×1024, 874 KB) | Ícono de la app / Godot | No |
| `icon.png` raíz (1024×1024, 887 KB) | Ícono de la app | No |
| `icon.svg` raíz (1 KB) | Vector del ícono | No |
| `android/.../icon.png` (1024×1024, 887 KB) | Ícono Android | No |

### 3.9 Emotes — **sin arte**

- Se mencionan 46 emotes en `HANDOFF_THE_GEM_MASTER.md`, pero no hay imágenes ni registro en este repo.
- **Decisión:** fuera del catálogo.

### 3.10 Otros — no son arte de tienda

| Archivo | Tamaño | Nota |
| --- | --- | --- |
| `assets/Imagenes/Fondo Tienda.png` | 650 px · 108 KB | Fondo de la tienda del juego |
| `assets/Imagenes/Level Select diseno.png` | 1024 px · 801 KB | Diseño de selección de nivel |
| `assets/Imagenes/Panel blanco FONDO.png` | 1024 px · 556 KB | Fondo de panel |
| `CAPTURA_LEADERBOARD.png` | 1280 px · 73 KB | Captura para docs |
| `analisis_digital_blocks.png` | 3000 px · 841 KB | Análisis técnico, no arte de tienda |

No se usan como productos.

## 4. Catálogo real de banners

`assets/Imagenes/Banners/banners.catalog.js` (versión 1, generado 2026-07-08):

| Categoría del catálogo | Entradas | Resolubles con archivo existente |
| --- | ---: | ---: |
| `tienda_normal` | 40 | 40 |
| `tienda_vip` | 27 | 16 |
| `banners_temporada` | 5 | 5 |
| `banners_nuevos` | 5 | 5 |
| **Total** | **77** | **66** |

Rarezas del catálogo (66 resolubles):

| Rareza | Cantidad |
| --- | ---: |
| `DEFAULT` | 1 (`Banner_Deafult`, no se vende) |
| `BASICO` | 24 |
| `ESPECIAL` | 14 |
| `EPICA` | 4 |
| `DEMON` | 5 |
| `VIP` | 18 |
| **Total** | **66** |

> El catálogo del juego **no usa** `LEGENDARIO` ni `EXCLUSIVO`. Para la tienda web se reasignan esas dos rarezas a los ítems de Temporada Leyendas y al Ruby Pass VIP, y se documenta como supuesto comercial.

### 4.1 Entradas del catálogo sin archivo resoluble (31)

- 10 `normal_placeholder_*`: el catálogo espera `.png`; el archivo real es `.jpg` (se puede resolver por extensión).
- 10 `vip_placeholder_*`: el catálogo espera `.png`; el archivo real es `.jpg` (se puede resolver por extensión).
- `Zombies_Edition.png`: no existe.
- `VIP_Placeholder_PNG_1..5`: no existen.
- `VIP_Placeholder_GIF_2..5`: no existen.
- `Plush_Pro.gif`: no existe; sí existe `Plush_Pro!!.png/.gif` a 150×150, demasiado pequeño para una tarjeta.

## 5. Imágenes demasiado pesadas

| Archivo | Peso | Decisión |
| --- | ---: | --- |
| `tienda_normal/Dark_Lineas_Cian.gif` | 37.79 MB | No importar; usar `Dark_Lineas_Cian.png` (99 KB) |
| `tienda_normal/Dark_Lineas_Or_Bck.gif` | 14.92 MB | No importar; usar `.png` (72 KB) |
| `tienda_normal/Dark_Aurora_Blue.gif` | 11.17 MB | No importar; usar `.png` (34 KB) |
| `tienda_normal/Dark_Ondas_PrAz.gif` | 4.82 MB | No importar; usar `.png` (106 KB) |
| `tienda_vip/VIP_Placeholder_GIF_1.gif` | 3.32 MB | No importar; usar `.png` (139 KB) |
| `tienda_normal/Speed_Color_Yellow_Animado.gif` | 0.83 MB | No importar; usar `.png` (48 KB) |
| `tienda_vip/Plush_Pro!!.gif` | 0.53 MB | No usar (150×150) |
| `tienda_normal/Speed_Color_Red_Animado.gif` | 0.08 MB | No importar; usar `.png` (17 KB) |

PNG individuales que conviene reescalar/convertir (no bloquean, pero superan 500 KB): `banner_leyendas_racha_ganadora.png` (1.01 MB), `banner_leyendas_perla.png` (973 KB), `Vacaciones_en_la playa_VIP.png` (891 KB), `assets/icon.png` (874 KB), `banner_rubypass_free_leyendas.png` (849 KB), `Dracula_Edition.png` (770 KB), `El_Dragon_Chino_VIP.png` (747 KB), `Vacaciones_en_la playa.png` (606 KB), `Speed_Color_Black.png` (617 KB), etc.

## 6. Curación propuesta (59 productos)

- **57 banners** + **2 pases**.
- Categorías web: `banner` y `pass` (las únicas con arte real).
- Rarezas usadas: `BASICO`, `ESPECIAL`, `EPICA`, `DEMON`, `VIP`, `LEGENDARIO` (Leyendas) y `EXCLUSIVO` (Exclusivo de Leyendas + Ruby Pass VIP).
- Se descartan: `Banner_Deafult` (gratis/no vendible), `Plush_Pro` (150×150), los 5 PNG/GIF VIP inexistentes, `Zombies_Edition` y todo `ARREGLAR`/`PROXIMOS` (sin nombre/rareza).
- Para los 4 banners animados se usa su **PNG estático** equivalente. No se pierde el ítem: solo la animación.

## 7. Reglas de importación

1. `sharp` como `devDependency`; script reproducible `scripts/import-assets.mjs`.
2. Salida WebP con transparencia cuando haga falta, calidad ~80.
3. Dos anchos por producto:
   - **640 px** para tarjetas/carruseles (`<id>-card.webp`).
   - **1280 px** para detalle/destacado (`<id>.webp`).
4. Ruta final: `public/images/products/<categoria>/<archivo>.webp`.
5. Nunca copiar los originales a `public/` ni commitearlos.
6. Verificar el total de `public/images` ≤ 15 MB antes de cerrar la fase.
