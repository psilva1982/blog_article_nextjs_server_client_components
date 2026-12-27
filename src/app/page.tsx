import { Suspense } from 'react'
import { getBookcase, getManual, getReviews } from '@/features/shop/catalog'
import { FinishPicker } from '@/features/shop/finish-picker'
import { Manual } from '@/features/shop/manual'
import { Reviews } from '@/features/shop/reviews'
import { TextZoom } from '@/features/shop/text-zoom'

export default async function BookcasePage() {
  const bookcase = getBookcase()
  const markdown = await getManual()

  return (
    <main>
      <h1>{bookcase.name}</h1>
      <p>{bookcase.description}</p>
      <FinishPicker finishes={bookcase.finishes} />

      <section>
        <h2>Manual de montagem</h2>
        <TextZoom>
          <Manual markdown={markdown} />
        </TextZoom>
      </section>

      <section>
        <h2>Avaliações</h2>
        <Suspense fallback={<p>Procurando quem já montou…</p>}>
          <Reviews reviewsPromise={getReviews()} />
        </Suspense>
      </section>
    </main>
  )
}
