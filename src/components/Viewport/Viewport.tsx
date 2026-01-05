import React, { useMemo, useState } from 'react'
import './Viewport.scss'
import { useResizeObserver } from '../../hooks/useResizeObserver'

type ViewportProps = {
  id: string
}

export function Viewport({ id }: ViewportProps) {
  const [el, setEl] = useState<HTMLDivElement | null>(null)
  const { width, height } = useResizeObserver(el)

  const sizeLabel = useMemo(() => {
    if (width === 0 && height === 0) return '- x -'
    return `${width} × ${height}`
  }, [width, height])

  return (
    <div ref={setEl} className='Viewport' data-testid='viewport'>
      <span className='Viewport_id'>#{id}</span>
      <div className='Viewport_size'>{sizeLabel}</div>
    </div>
  )
}