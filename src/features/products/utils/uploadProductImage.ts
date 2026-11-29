const MAX_IMAGE_SIZE = 2 * 1024 * 1024

/**
 * Punto de integración para la subida de imágenes.
 * Hoy devuelve un data URL local para la vista previa y la demo.
 * TODO: al integrar AWS, pedir una presigned URL a la API y subir el archivo a S3,
 * devolviendo la URL pública en lugar del data URL.
 */
export async function uploadProductImage(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Selecciona un archivo de imagen (PNG, JPG o WebP).')
  }

  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error('La imagen no puede superar 2 MB.')
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      if (typeof result === 'string') resolve(result)
      else reject(new Error('No pudimos leer la imagen.'))
    }
    reader.onerror = () => reject(new Error('No pudimos leer la imagen.'))
    reader.readAsDataURL(file)
  })
}
