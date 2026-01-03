import React, { useMemo, useRef } from 'react'
import './Grid.scss'
import { Viewport } from '../Viewport/Viewport'

type GridProps = {
  rows: number
  cols: number
}

export function Grid({ rows, cols }: GridProps) {
  // Stable IDs per position
  const idMapRef = useRef<Map<string, string>>(new Map())
  const nextIdRef = useRef<number>(1)

  const cells = useMemo(() => {
    const result: Array<{ key: string, id: string }> = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const posKey = `${r}-${c}`
        let id = idMapRef.current.get(posKey)

        if (!id) {
          id = String(nextIdRef.current++)
          idMapRef.current.set(posKey, id)
        }
        result.push({ key: posKey, id })
      }
    }
    return result
  }, [rows, cols])

  return (
    <div
      className='Grid'
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`
      }}
    >
      {cells.map((cell) => (
        <div key={cell.key} className='Grid_cell' data-testid={`cell-${cell.key}`}>
          <Viewport id={cell.id} />
        </div>
      ))}
    </div>
  )
}