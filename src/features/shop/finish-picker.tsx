'use client'

import { useState } from 'react'
import type { Finish } from './catalog'
import { formatPrice } from './format'

export function FinishPicker({ finishes }: { finishes: Finish[] }) {
  const [selected, setSelected] = useState(finishes[0])

  return (
    <fieldset>
      <legend>Acabamento</legend>
      {finishes.map((finish) => (
        <label key={finish.id}>
          <input
            type="radio"
            name="finish"
            checked={finish.id === selected.id}
            onChange={() => setSelected(finish)}
          />
          <span className="swatch" style={{ background: finish.color }} />
          {finish.label}
        </label>
      ))}
      <output>{formatPrice(selected.price)}</output>
    </fieldset>
  )
}
