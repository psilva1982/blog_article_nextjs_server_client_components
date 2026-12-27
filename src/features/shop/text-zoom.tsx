'use client'

import { useState, type ReactNode } from 'react'

export function TextZoom({ children }: { children: ReactNode }) {
  const [zoom, setZoom] = useState(100)

  return (
    <div>
      <div className="toolbar">
        <button onClick={() => setZoom(zoom - 10)} disabled={zoom <= 80}>
          Diminuir letra
        </button>
        <button onClick={() => setZoom(zoom + 10)} disabled={zoom >= 160}>
          Aumentar letra
        </button>
      </div>
      <div style={{ fontSize: `${zoom}%` }}>{children}</div>
    </div>
  )
}
