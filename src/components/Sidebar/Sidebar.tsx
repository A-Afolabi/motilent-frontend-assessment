import React from 'react'
import './Sidebar.scss'
import { clamp } from '../../utils/clamp'

type SidebarProps = {
  rows: number
  cols: number
  collapsed: boolean
  onToggle(): void
  onRowsChange(next: number): void
  onColsChange(next: number): void
}

export function Sidebar({
  rows,
  cols,
  collapsed,
  onToggle,
  onRowsChange,
  onColsChange
}: SidebarProps) {
  const handleRowsChange = (raw: string) => {
    const next = clamp(Number(raw || 1), 1, 10)
    onRowsChange(next)
  }
  const handleColsChange = (raw: string) => {
    const next = clamp(Number(raw || 1), 1, 10)
    onColsChange(next)
  }
  return (
    <aside
      className={`Sidebar ${collapsed ? 'Sidebar-collapsed' : ''}`}
      aria-label='Grid controls'
    >
      <div className='Sidebar_header'>
        <button
          type='button'
          className='Sidebar_toggle'
          onClick={onToggle}
          aria-expanded={!collapsed}
          aria-controls='sidebar-panel'
        >
          {collapsed ? 'Expand' : 'Collapse'}
        </button>
      </div>
      <div id='sidebar-panel' className='Sidebar_panel' hidden={collapsed}>
        <label className='Sidebar_field' htmlFor='rows-input'>
          <span className='Sidebar_label'>Rows</span>
          <input
            id='rows-input'
            className='Sidebar_input'
            type='number'
            min={1}
            max={10}
            value={rows}
            onChange={(e) => handleRowsChange(e.target.value)}
          />
        </label>
        <label className='Sidebar_field' htmlFor='cols-input'>
          <span className='Sidebar_label'>Columns</span>
          <input
            id='cols-input'
            className='Sidebar_input'
            type='number'
            min={1}
            max={10}
            value={cols}
            onChange={(e) => handleColsChange(e.target.value)}
          />
        </label>
        <p className='Sidebar_hint'>Range: 1-10</p>
      </div>
    </aside>
  )
}