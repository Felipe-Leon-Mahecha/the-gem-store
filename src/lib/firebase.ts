// Configuración de Firebase leída desde variables de entorno de Vite.
// TODO: inicializar Firebase (initializeApp) cuando el proyecto se conecte.
// Por ahora NO se inicializa nada ni se usan credenciales reales.

const env = import.meta.env

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
} as const

export type FirebaseConfig = typeof firebaseConfig

/** Devuelve true solo si todas las variables VITE_FIREBASE_* tienen valor. */
export function isFirebaseConfigured(): boolean {
  return Object.values(firebaseConfig).every((value) => value.trim().length > 0)
}
