import { describe, expect, it } from 'vitest'
import userEvent from '@testing-library/user-event'
import { AppRoutes } from '../routes/AppRoutes'
import { adminUser } from './fixtures'
import { renderWithProviders, screen, waitFor } from './test-utils'

describe('flujo de administración', () => {
  it('cambia el estado de una orden y lo refleja en la lista', async () => {
    const user = userEvent.setup()
    renderWithProviders(<AppRoutes />, { route: '/admin/orders', user: adminUser })

    expect(
      await screen.findByRole('heading', { name: 'Órdenes' }),
    ).toBeInTheDocument()

    const select = await screen.findByLabelText(
      'Cambiar estado de la orden #1044',
    )
    expect(select).toHaveValue('pending')

    await user.selectOptions(select, 'completed')

    expect(
      await screen.findByText('Orden #1044 → Completada.'),
    ).toBeInTheDocument()

    await waitFor(() => {
      expect(
        screen.getByLabelText('Cambiar estado de la orden #1044'),
      ).toHaveValue('completed')
    })
  })
})
