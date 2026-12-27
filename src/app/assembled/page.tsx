import { getManual } from '@/features/shop/catalog'
import { Manual } from '@/features/shop/manual'
import { TextZoom } from '@/features/shop/text-zoom'

export default async function AssembledPage() {
  return (
    <main>
      <h1>Manual de montagem, já montado</h1>
      <TextZoom>
        <Manual markdown={await getManual()} />
      </TextZoom>
    </main>
  )
}
