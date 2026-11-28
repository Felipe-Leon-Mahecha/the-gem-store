import { useIsDesktop } from '../shared/hooks/useMediaQuery'
import { AdminDesktopLayout } from './AdminDesktopLayout'
import { AdminMobileLayout } from './AdminMobileLayout'

/** Panel admin con navegación propia, distinta de la tienda. */
export default function AdminLayout() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <AdminDesktopLayout /> : <AdminMobileLayout />
}
