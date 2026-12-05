import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import { AppRoutes } from '../routes/AppRoutes'
import { renderWithProviders, screen } from './test-utils'

describe('flujo de compra del cliente', () => {
  it('inicia sesión, compra, crea la orden pendiente, vacía el carrito y suma cristales', async () => {
    const user = userEvent.setup()
    renderWithProviders(<AppRoutes />, { route: '/' })

    // La tienda abre directo, sin login.
    await screen.findByRole('heading', { name: 'Perla de Leyendas', level: 1 })

    // Perfil sin sesión -> login.
    await user.click(screen.getByRole('link', { name: 'Perfil' }))
    await screen.findByRole('heading', { name: 'Iniciar sesión' })

    await user.type(screen.getByLabelText('Email'), 'jugador@thegem.demo')
    await user.type(screen.getByLabelText('Contraseña'), 'gem123')
    await user.click(screen.getByRole('button', { name: 'Entrar' }))

    // Vuelve a la tienda autenticado.
    await screen.findByRole('heading', { name: 'Perla de Leyendas', level: 1 })
    expect(screen.getByTitle('Cristales')).toHaveTextContent('250')

    // Agrega el primer producto de un carrusel (Perla de Leyendas, $7.64 con 15% off).
    const addButtons = await screen.findAllByRole('button', { name: /al carrito$/ })
    await user.click(addButtons[0])

    // Carrito -> checkout.
    await user.click(screen.getByRole('link', { name: 'Carrito' }))
    expect(await screen.findByRole('heading', { name: 'Tu carrito' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Proceder con el pago' }))

    expect(await screen.findByRole('heading', { name: 'Checkout' })).toBeInTheDocument()
    await user.type(screen.getByLabelText('Número de tarjeta'), '4242424242424242')
    await user.type(screen.getByLabelText('Vencimiento'), '1230')
    await user.type(screen.getByLabelText('CVC'), '123')
    await user.click(screen.getByRole('button', { name: /^Pagar/ }))

    // Confirmación y orden pendiente.
    expect(
      await screen.findByRole('heading', { name: '¡Compra confirmada!' }),
    ).toBeInTheDocument()
    expect(screen.getByText('#1048')).toBeInTheDocument()

    // 250 cristales previos + 76 de la compra ($7.64).
    expect(screen.getByTitle('Cristales')).toHaveTextContent('326')

    await user.click(screen.getByRole('link', { name: 'Ver mi orden' }))
    expect(
      await screen.findByRole('heading', { name: /Orden #1048/ }),
    ).toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toBeInTheDocument()

    // El carrito quedó vacío.
    await user.click(screen.getByRole('link', { name: 'Carrito' }))
    expect(await screen.findByText('Tu carrito está vacío')).toBeInTheDocument()
  })
})
