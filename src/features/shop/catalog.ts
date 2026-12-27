import 'server-only'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'

export type Finish = { id: string; label: string; color: string; price: number }
export type Review = { id: number; author: string; stars: number; text: string }

// Prices in cents
const bookcase = {
  name: 'Estante Fronteira',
  description: 'Cinco prateleiras, duas laterais e um fundo que só entra de um jeito.',
  supplierCost: 21_990,
  finishes: [
    { id: 'pine', label: 'Pinus', color: '#d9b98a', price: 48_900 },
    { id: 'walnut', label: 'Nogueira', color: '#6b4a35', price: 62_900 },
    { id: 'black', label: 'Preto', color: '#2b2927', price: 54_900 },
  ] satisfies Finish[],
}

const reviews: Review[] = [
  { id: 1, author: 'Marta', stars: 5, text: 'Montei sozinha em uma tarde.' },
  { id: 2, author: 'Otávio', stars: 2, text: 'Sobrou um parafuso. Não durmo desde então.' },
  { id: 3, author: 'Célia', stars: 4, text: 'Bonita e firme, depois de parafusada na parede.' },
]

export function getBookcase() {
  return bookcase
}

export async function getManual() {
  'use cache'
  return readFile(join(process.cwd(), 'content/assembly-manual.md'), 'utf8')
}

// Never cached, and slow on purpose
export async function getReviews() {
  await sleep(1500)
  return reviews
}
