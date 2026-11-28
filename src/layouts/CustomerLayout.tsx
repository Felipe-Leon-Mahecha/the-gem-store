import { useIsDesktop } from '../shared/hooks/useMediaQuery'
import { CustomerDesktopLayout } from './CustomerDesktopLayout'
import { CustomerMobileLayout } from './CustomerMobileLayout'

/** Renderiza solo la shell que corresponde al breakpoint (>=1024px escritorio). */
export default function CustomerLayout() {
  const isDesktop = useIsDesktop()
  return isDesktop ? <CustomerDesktopLayout /> : <CustomerMobileLayout />
}
