'use client'

import { use, useState } from 'react'
import type { Review } from './catalog'

export function Reviews({ reviewsPromise }: { reviewsPromise: Promise<Review[]> }) {
  const reviews = use(reviewsPromise)
  const [onlyComplaints, setOnlyComplaints] = useState(false)
  const visible = onlyComplaints ? reviews.filter(({ stars }) => stars <= 3) : reviews

  return (
    <>
      <label>
        <input
          type="checkbox"
          checked={onlyComplaints}
          onChange={(event) => setOnlyComplaints(event.target.checked)}
        />
        Só as reclamações
      </label>
      <ul>
        {visible.map(({ id, author, stars, text }) => (
          <li key={id}>
            <strong>{author}</strong>, nota {stars}: {text}
          </li>
        ))}
      </ul>
    </>
  )
}
