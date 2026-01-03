import { useEffect, useState } from "react";

type Size = { width: number, height: number }

export function useResizeObserver<T extends HTMLElement>(
  element: T | null
): Size {
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })

  useEffect(() => {
    if (!element) return
    const measure = () => {
      const rect = element.getBoundingClientRect()
      setSize({
        width: Math.round(rect.width),
        height: Math.round(rect.height)
      })
    }
    measure()
    // JSDOM / test env guard
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => measure())
    observer.observe(element)
    return () => observer.disconnect()
  }, [element])
  return size
}