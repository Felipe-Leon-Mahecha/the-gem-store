import { describe, expect, it } from 'vitest'
import Home from '../pages/Home'
import { renderWithProviders, screen } from './test-utils'

describe('smoke test', () => {
  it('renderiza la página Home', () => {
    renderWithProviders(<Home />)

    expect(screen.getByRole('heading', { name: 'Home' })).toBeInTheDocument()
  })
})
