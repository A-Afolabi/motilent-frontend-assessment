import React from 'react'
import { render, screen } from '@testing-library/react'
import { Grid } from './Grid'

describe('Grid', () => {
  test('renders rows x cols viewports', () => {
    render(<Grid rows={2} cols={3} />)
    const viewports = screen.getAllByTestId('viewport')
    expect(viewports).toHaveLength(6)
  })

  test('keeps stable identifiers for existing positions when grid expands', () => {
    const { rerender } = render(<Grid rows={2} cols={2} />)
    const cell00 = screen.getByTestId('cell-0-0')
    const idBefore = cell00.querySelector('.Viewport_id')?.textContent

    rerender(<Grid rows={3} cols={3} />)

    const cell00After = screen.getByTestId('cell-0-0')
    const idAfter = cell00After.querySelector('.Viewport_id')?.textContent

    expect(idBefore).toBeTruthy()
    expect(idAfter).toBe(idBefore)
  })
})