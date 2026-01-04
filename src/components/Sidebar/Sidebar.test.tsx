import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Sidebar } from './Sidebar'

function SidebarHarness() {
  const [rows, setRows] = React.useState(3)
  const [cols, setCols] = React.useState(3)
  const [collapsed, setCollapsed] = React.useState(false)

  return (
    <Sidebar
      rows={rows}
      cols={cols}
      collapsed={collapsed}
      onToggle={() => setCollapsed((v) => !v)}
      onRowsChange={setRows}
      onColsChange={setCols}
    />
  )
}

describe('Sidebar', () => {
  test('clamps Rows and Columns inputs to 1-10', () => {
    render(<SidebarHarness />)

    const rowsInput = screen.getByLabelText(/rows/i) as HTMLInputElement
    const colsInput = screen.getByLabelText(/columns/i) as HTMLInputElement

    fireEvent.change(rowsInput, { target: { value: '0' } })
    expect(rowsInput.value).toBe('1')
    fireEvent.change(colsInput, { target: { value: '11' } })
    expect(colsInput.value).toBe('10')
    fireEvent.change(rowsInput, { target: { value: '7' } })
    expect(rowsInput.value).toBe('7')
  })
  test('collapse/expand toggles the sidebar panel visibility', async () => {
    render(<SidebarHarness />)

    const toggle = screen.getByRole('button', { name: /collapse|expand/i })
    const panel = document.getElementById('sidebar-panel')
    expect(panel).toBeTruthy()

    // Start Expanded
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(panel?.hasAttribute('hidden')).toBe(false)

    fireEvent.click(toggle)

    // Collapse
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(panel?.hasAttribute('hidden')).toBe(true)

    fireEvent.click(toggle)

    // Expand
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(panel?.hasAttribute('hidden')).toBe(false)
  })
})