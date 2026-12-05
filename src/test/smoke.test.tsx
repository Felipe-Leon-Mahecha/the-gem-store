import { describe, expect, it } from 'vitest'
import Home from '../pages/Home'
import { renderWithProviders, screen } from './test-utils'

describe('Home (smoke)', () => {
  it('renderiza la portada con el producto destacado', async () => {
    renderWithProviders(<Home />)

    expect(
      await screen.findByRole('heading', { name: 'Perla de Leyendas', level: 1 }),
    ).toBeInTheDocument()
    expect(screen.getAllByText('Temporada Leyendas').length).toBeGreaterThan(0)
  })
})
