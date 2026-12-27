'use client'

import { Manual } from './manual'
import { TextZoom } from './text-zoom'

export function BoxedManual({ markdown }: { markdown: string }) {
  return (
    <TextZoom>
      <Manual markdown={markdown} />
    </TextZoom>
  )
}
