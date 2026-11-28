import type { VercelRequest, VercelResponse } from '@vercel/node'

/**
 * Vercel Function: genera una presigned URL para subir imágenes a S3.
 *
 * TODO:
 *  - Validar la sesión del usuario y que su rol sea 'admin'.
 *  - Validar el payload (contentType, extensión, tamaño máximo).
 *  - Firmar la URL con @aws-sdk/s3-request-presigner (PutObjectCommand).
 *  - Devolver { uploadUrl, key } al cliente.
 *
 * No se implementa todavía: este archivo es solo el placeholder del endpoint.
 */
export default function handler(_req: VercelRequest, res: VercelResponse): void {
  res.status(501).json({ error: 'Not implemented' })
}
