import { BoxedManual } from '@/features/shop/boxed-manual'
import { getManual } from '@/features/shop/catalog'

export default async function BoxedPage() {
  return (
    <main>
      <h1>Manual de montagem, na caixa</h1>
      <BoxedManual markdown={await getManual()} />
    </main>
  )
}
