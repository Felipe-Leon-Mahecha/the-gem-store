/**
 * Importa el arte real de THE GEM (Godot) y lo convierte a WebP.
 *
 * Fuente de solo lectura (no se copia al repo):
 *   C:\Users\PCSAMA\Documents\PROYECTOS\Proyectos grandes\THE-GEM-Godot
 *
 * Uso:
 *   node scripts/import-assets.mjs
 *   THE_GEM_ROOT="D:/ruta/al/juego" node scripts/import-assets.mjs
 *
 * Salida:
 *   public/images/products/<categoria>/<id>.webp       (1280 px, detalle/destacado)
 *   public/images/products/<categoria>/<id>-card.webp  (640 px, tarjetas)
 *
 * Los GIF animados NO se importan: se usa su PNG estático equivalente para no
 * cargar 71 MB de animaciones. Cada producto declara su archivo fuente exacto.
 */
import { existsSync } from 'node:fs'
import { mkdir, rm, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const GAME_ROOT =
  process.env.THE_GEM_ROOT ??
  'C:/Users/PCSAMA/Documents/PROYECTOS/Proyectos grandes/THE-GEM-Godot'
const BANNERS = path.join(GAME_ROOT, 'assets', 'Imagenes', 'Banners')
const OUTPUT = path.resolve('public', 'images', 'products')

const FULL_WIDTH = 1280
const CARD_WIDTH = 640
const FULL_QUALITY = 82
const CARD_QUALITY = 78

/** @type {Array<{id:string, category:'banner'|'pass', source:string}>} */
const PRODUCTS = [
  // ---------- BASICO (17) ----------
  { id: 'speed-color-green', category: 'banner', source: 'tienda_normal/Speed_Color_Green.png' },
  { id: 'speed-color-gold', category: 'banner', source: 'tienda_normal/Speed_Color_Gold.png' },
  { id: 'speed-color-gray', category: 'banner', source: 'tienda_normal/Speed_Color_Gray.png' },
  { id: 'speed-color-blue', category: 'banner', source: 'tienda_normal/Speed_Color_Blue.png' },
  { id: 'speed-color-oranje', category: 'banner', source: 'tienda_normal/Speed_Color_Oranje.png' },
  { id: 'speed-color-red', category: 'banner', source: 'tienda_normal/Speed_Color_Red.png' },
  { id: 'speed-color-rgb', category: 'banner', source: 'tienda_normal/Speed_Color_Rgb.png' },
  { id: 'speed-color-black', category: 'banner', source: 'tienda_normal/Speed_Color_Black.png' },
  { id: 'normal-placeholder-01', category: 'banner', source: 'tienda_normal/banner_normal_placeholder_01.jpg' },
  { id: 'normal-placeholder-02', category: 'banner', source: 'tienda_normal/banner_normal_placeholder_02.jpg' },
  { id: 'normal-placeholder-03', category: 'banner', source: 'tienda_normal/banner_normal_placeholder_03.jpg' },
  { id: 'normal-placeholder-04', category: 'banner', source: 'tienda_normal/banner_normal_placeholder_04.jpg' },
  { id: 'normal-placeholder-05', category: 'banner', source: 'tienda_normal/banner_normal_placeholder_05.jpg' },
  { id: 'normal-placeholder-06', category: 'banner', source: 'tienda_normal/banner_normal_placeholder_06.jpg' },
  { id: 'nuevo-placeholder-01', category: 'banner', source: 'banners_nuevos/banner_nuevo_placeholder_01.png' },
  { id: 'nuevo-placeholder-02', category: 'banner', source: 'banners_nuevos/banner_nuevo_placeholder_02.png' },
  { id: 'nuevo-placeholder-03', category: 'banner', source: 'banners_nuevos/banner_nuevo_placeholder_03.png' },

  // ---------- ESPECIAL (11) ----------
  { id: 'speed-color-red-animado', category: 'banner', source: 'tienda_normal/Speed_Color_Red_Animado.png' },
  { id: 'abstracto-fuego-rojo', category: 'banner', source: 'tienda_normal/Abstracto_Fuego_Rojo.png' },
  { id: 'abstracto-lineas-yellow', category: 'banner', source: 'tienda_normal/Abstracto_Lineas_Yellow.png' },
  { id: 'abstracto-rayos-az-rd', category: 'banner', source: 'tienda_normal/Abstracto_Rayos_Az_Rd.png' },
  { id: 'abstracto-rayos-morados', category: 'banner', source: 'tienda_normal/Abstracto_Rayos_Morados.png' },
  { id: 'abstracto-rayos-rojos', category: 'banner', source: 'tienda_normal/Abstracto_Rayos_Rojos.png' },
  { id: 'dark-lineas-blue', category: 'banner', source: 'tienda_normal/Dark_Lineas_Blue.png' },
  { id: 'dark-lineas-cian', category: 'banner', source: 'tienda_normal/Dark_Lineas_Cian.png' },
  { id: 'dark-ondas-blue', category: 'banner', source: 'tienda_normal/Dark_Ondas_Blue.png' },
  { id: 'neon-grid-motion', category: 'banner', source: 'tienda_normal/Neon_Grid_Motion.png' },
  { id: 'ondas-blue', category: 'banner', source: 'tienda_normal/Ondas_Blue.png' },

  // ---------- EPICA (4) ----------
  { id: 'dark-lineas-or-bck', category: 'banner', source: 'tienda_normal/Dark_Lineas_Or_Bck.png' },
  { id: 'dark-aurora-blue', category: 'banner', source: 'tienda_normal/Dark_Aurora_Blue.png' },
  { id: 'dark-ondas-praz', category: 'banner', source: 'tienda_normal/Dark_Ondas_PrAz.png' },
  { id: 'speed-color-yellow-animado', category: 'banner', source: 'tienda_normal/Speed_Color_Yellow_Animado.png' },

  // ---------- DEMON (5) ----------
  { id: 'el-dragon-chino', category: 'banner', source: 'tienda_normal/El_Dragon_Chino.png' },
  { id: 'un-poco-de-nieve', category: 'banner', source: 'tienda_normal/Un_poco_de_nieve.png' },
  { id: 'vacaciones-en-la-playa', category: 'banner', source: 'tienda_normal/Vacaciones_en_la playa.png' },
  { id: 'banner-leyendas-campeones', category: 'banner', source: 'banners_temporada/banner_leyendas_campeones.png' },
  { id: 'banner-leyendas-racha-ganadora', category: 'banner', source: 'banners_temporada/banner_leyendas_racha_ganadora.png' },

  // ---------- VIP (17) ----------
  { id: 'dracula-edition', category: 'banner', source: 'tienda_vip/Dracula_Edition.png' },
  { id: 'jack-o-lantern', category: 'banner', source: 'tienda_vip/Jack_o_lantern_monster.png' },
  { id: 'el-dragon-chino-vip', category: 'banner', source: 'tienda_vip/El_Dragon_Chino_VIP.png' },
  { id: 'un-poco-de-hielo-vip', category: 'banner', source: 'tienda_vip/Un_poco_de_hielo_VIP.png' },
  { id: 'la-playa-relajante-vip', category: 'banner', source: 'tienda_vip/Vacaciones_en_la playa_VIP.png' },
  { id: 'vip-placeholder-01', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_01.jpg' },
  { id: 'vip-placeholder-02', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_02.jpg' },
  { id: 'vip-placeholder-03', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_03.jpg' },
  { id: 'vip-placeholder-04', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_04.jpg' },
  { id: 'vip-placeholder-05', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_05.jpg' },
  { id: 'vip-placeholder-06', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_06.jpg' },
  { id: 'vip-placeholder-07', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_07.jpg' },
  { id: 'vip-placeholder-08', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_08.jpg' },
  { id: 'vip-placeholder-09', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_09.jpg' },
  { id: 'vip-placeholder-10', category: 'banner', source: 'tienda_vip/banner_vip_placeholder_10.jpg' },
  { id: 'nuevo-placeholder-04', category: 'banner', source: 'banners_nuevos/banner_nuevo_placeholder_04.png' },
  { id: 'nuevo-placeholder-05', category: 'banner', source: 'banners_nuevos/banner_nuevo_placeholder_05.png' },

  // ---------- LEGENDARIO (2) ----------
  { id: 'banner-leyendas-perla', category: 'banner', source: 'banners_temporada/banner_leyendas_perla.png' },
  { id: 'banner-leyendas-rosaceo', category: 'banner', source: 'banners_temporada/banner_leyendas_rosaceo.png' },

  // ---------- EXCLUSIVO (1) ----------
  { id: 'banner-leyendas-exclusivo', category: 'banner', source: 'banners_temporada/banner_leyendas_exclusivo.png' },

  // ---------- PASES (2) ----------
  { id: 'ruby-pass-free-leyendas', category: 'pass', source: 'banners_temporada/banner_rubypass_free_leyendas.png' },
  { id: 'ruby-pass-vip-leyendas', category: 'pass', source: 'banners_temporada/banner_rubypass_vip_leyendas.png' },
]

function sourcePath(relative) {
  return path.join(BANNERS, relative)
}

async function convert(source, destination, width, quality) {
  await sharp(source)
    .rotate()
    .resize({ width, withoutEnlargement: true, fit: 'inside' })
    .webp({ quality, effort: 4 })
    .toFile(destination)
}

async function main() {
  const missing = PRODUCTS.filter((product) => !existsSync(sourcePath(product.source)))
  if (missing.length > 0) {
    const list = missing.map((item) => `  - ${item.id}: ${item.source}`).join('\n')
    throw new Error(`Faltan ${missing.length} archivos fuente:\n${list}`)
  }

  await rm(OUTPUT, { recursive: true, force: true })
  await mkdir(path.join(OUTPUT, 'banner'), { recursive: true })
  await mkdir(path.join(OUTPUT, 'pass'), { recursive: true })

  let totalBytes = 0
  const byCategory = new Map()

  for (const product of PRODUCTS) {
    const source = sourcePath(product.source)
    const directory = path.join(OUTPUT, product.category)
    const fullPath = path.join(directory, `${product.id}.webp`)
    const cardPath = path.join(directory, `${product.id}-card.webp`)

    await convert(source, fullPath, FULL_WIDTH, FULL_QUALITY)
    await convert(source, cardPath, CARD_WIDTH, CARD_QUALITY)

    const [fullStat, cardStat] = await Promise.all([stat(fullPath), stat(cardPath)])
    totalBytes += fullStat.size + cardStat.size
    byCategory.set(product.category, (byCategory.get(product.category) ?? 0) + 1)
  }

  const totalMb = totalBytes / 1024 / 1024
  console.log(`Importados ${PRODUCTS.length} productos (${[...byCategory].map(([key, value]) => `${key}: ${value}`).join(', ')}).`)
  console.log(`public/images/products: ${totalMb.toFixed(2)} MB`)
  console.log('Origen de cada archivo: ver PRODUCTS en scripts/import-assets.mjs')
  if (totalMb > 15) {
    throw new Error('El presupuesto de 15 MB para public/images se excedió.')
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
